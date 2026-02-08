// src/sockets/duel.sockets.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg"; // Пример для PostgreSQL
import { Server, Socket } from "socket.io";
import { DuelService } from "../services/DuelService";
import { DuelState, Player } from "../types";
// import { PrismaClient } from '@prisma/client';
import { PrismaClient } from "../generated/prisma/client";

const duelService = new DuelService();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({
    adapter: adapter,
});

export function registerDuelSockets(io: Server) {
    io.on("connection", (socket: Socket) => {
        console.log(`🔌 Client connected: ${socket.id}`);
        console.log(`🔌 IP: ${socket.handshake.address}`);

        socket.on("duel:create", () => {
            console.log("duel:create");
            const duel = duelService.createDuel();

            // ✅ Автоматически добавляем создателя в дуэль
            const player = duel.addPlayer(socket.id);
            socket.join(duel.id);
            socket.data.player = player;
            socket.data.duelId = duel.id;

            // Привязываем реального пользователя, если залогинен
            if (socket.data.user) {
                player.id = socket.data.user.id;
                player.name = socket.data.user.name;
            }

            socket.emit("duel:created", {
                duelId: duel.id,
                gameType: "cowboy_duel",
                players: duel.players,
                // inviteUrl: `/duel/${duel.id}`
            });
            console.log(`✅ Duel ${duel.id} created with player ${player.id}`);

            socket.emit("duel:joined", { playerId: player.id });
        });

        socket.on("duel:join", (duelId: string) => {
            const result = duelService.joinDuel(duelId, socket.id);
            if (!result) {
                socket.emit("duel:error", {
                    message: "Duel not found, full, or expired",
                });
                return;
            }

            console.log(socket.id);
            console.log(result);
            console.log(result.duel.players);
            const { duel } = result;

            // ✅ Исправлено: player уже возвращается из joinDuel (не вызываем addPlayer дважды!)
            const player = result.player;

            // Привязываем реального пользователя, если залогинен
            if (socket.data.user) {
                player.id = socket.data.user.id; // заменяем временный UUID на userId
                player.name = socket.data.user.name;
            }

            socket.join(duel.id);
            socket.data.player = player;
            socket.data.duelId = duel.id;

            // ✅ Оповещаем игрока о его ID
            socket.emit("duel:joined", { playerId: player.id });

            // Оповещаем всех в комнате дуэли про обновленный список игроков и переход в COUNTDOWN
            io.to(duel.id).emit("duel:updated", {
                state: duel.state,
                players: duel.players,
            });

            if (duel.state === DuelState.COUNTDOWN) {
                setTimeout(() => {
                    duel.countdownStart = new Date();
                    io.to(duel.id).emit("duel:countdown:start", {
                        duration: 3,
                    });

                    setTimeout(() => {
                        const signalTime = Date.now();
                        duel.signalTime = signalTime;
                        duel.state = DuelState.ACTIVE;
                        io.to(duel.id).emit("duel:signal", { signalTime });
                    }, 3000);
                }, 1000);
            }
        });

        // Игрок "выстрелил"
        socket.on("gun:draw", () => {
            const duelId = socket.data.duelId;
            const duel = duelService.getDuel(duelId); // ✅ используем getDuel (публичный метод)
            const player = socket.data.player as Player;

            if (
                !duel ||
                duel.state !== DuelState.ACTIVE ||
                duel.signalTime === undefined
            )
                return;

            const drawTime = Date.now();
            const reactionTime = drawTime - duel.signalTime;

            // Анти-чит
            /*if (reactionTime < 100) {
                duel.state = DuelState.FINISHED;
                duel.setResult({
                    players: duel.players.map(p => ({ id: p.id, reaction: null })),
                    winner: 'cheat'
                });
                io.to(duel.id).emit('duel:result', { winner: 'cheat', reason: 'reaction too fast' });

                // Сохраняем читерскую дуэль (опционально — можно пропустить)
                saveDuelToDB(duel, duelId, 'cheat').catch(console.error);
                return;
            }*/

            const [p1, p2] = duel.players;
            const playerIndex = p1.id === player.id ? 0 : 1;

            // Сохраняем реакцию в объект дуэли
            if (!duel.result) {
                duel.setResult({
                    players: duel.players.map((p) => ({
                        id: p.id,
                        reaction: null,
                    })),
                    winner: "draw",
                });
            }
            if (!duel.result) {
                return;
            }
            // Обновляем реакцию для текущего игрока
            const playerResult = duel.result.players.find(
                (p) => p.id === player.id,
            );
            if (playerResult) {
                playerResult.reaction = reactionTime;
            }

            // Проверяем, оба ли игроки выстрелили
            const bothShot = duel.result.players.every(
                (p) => p.reaction !== null,
            );

            if (bothShot) {
                // ✅ Оба выстрелили — сразу определяем победителя
                const reactions = duel.result.players.map(
                    (p) => p.reaction || 9999,
                );
                const p1Final = reactions[0];
                const p2Final = reactions[1];

                let winner: string;
                if (p1Final < p2Final) winner = p1.id;
                else if (p2Final < p1Final) winner = p2.id;
                else winner = "draw";

                duel.state = DuelState.FINISHED;
                duel.result.winner = winner;
                io.to(duel.id).emit("duel:result", duel.getResult());

                // ✅ Сохраняем дуэль
                saveDuelToDB(duel, duelId, winner)
                    .then(() => console.log(`💾 Duel ${duelId} saved to DB`))
                    .catch((err) =>
                        console.error(`❌ Failed to save duel ${duelId}:`, err),
                    );
            } else {
                // ✅ Один выстрелил — ждём 2 сек на случай второго
                setTimeout(() => {
                    if (duel.state !== DuelState.FINISHED && duel.result) {
                        const reactions = duel.result.players.map(
                            (p) => p.reaction ?? 9999,
                        );
                        const p1Final = reactions[0];
                        const p2Final = reactions[1];

                        let winner: string;
                        if (p1Final < p2Final) winner = p1.id;
                        else if (p2Final < p1Final) winner = p2.id;
                        else winner = "draw";

                        duel.state = DuelState.FINISHED;
                        duel.result.winner = winner;
                        io.to(duel.id).emit("duel:result", duel.getResult());

                        // ✅ Сохраняем дуэль
                        saveDuelToDB(duel, duelId, winner)
                            .then(() =>
                                console.log(`💾 Duel ${duelId} saved to DB`),
                            )
                            .catch((err) =>
                                console.error(
                                    `❌ Failed to save duel ${duelId}:`,
                                    err,
                                ),
                            );
                    }
                }, 2000);
            }
        });

        socket.on("disconnect", () => {
            console.log(`🚪 Client disconnected: ${socket.id}`);
            const duelId = socket.data.duelId;
            if (duelId) {
                const duel = duelService.getDuel(duelId);
                if (duel && duel.state !== DuelState.FINISHED) {
                    duel.cleanup();
                    duelService.removeDuel(duelId); // ✅ убедитесь, что этот метод есть в DuelService
                    io.to(duelId).emit("duel:aborted", {
                        reason: "opponent disconnected",
                    });
                }
            }
        });

        // Простая обработка ping/pong для измерения задержки
        socket.on("ping", (time) => {
            // ДЛЯ ТЕСТА: искусственная задержка
            const min = 1;
            const max = 2000; // 2 секунды
            const randomDelay =
                Math.floor(Math.random() * (max - min + 1)) + min;

            setTimeout(() => {
                socket.emit("pong", {
                    time_start: time,
                    time_server: Date.now(),
                });
            }, randomDelay);

            // socket.emit('pong', { time_start: time, time_server: Date.now() });
        });
    });
}

async function saveDuelToDB(duel: any, duelId: string, winner: string) {
    const [p1, p2] = duel.players;

    // Защита от анонимов без ID (временно присваиваем stub)
    const p1Id = p1.id || "anonymous_1";
    const p2Id = p2?.id || "anonymous_2";

    try {
        // 1. Сохраняем дуэль с информацией об игроках
        const savedDuel = await prisma.duel.create({
            data: {
                player1Id: p1Id,
                player2Id: p2Id,
                winnerId:
                    winner === "cheat" || winner === "draw" ? null : winner,
                p1Reaction: duel.result?.players?.[0]?.reaction ?? null,
                p2Reaction: duel.result?.players?.[1]?.reaction ?? null,
                finishedAt: new Date(),
                players: duel.players, // Сохраняем полный список игроков с их данными
            },
        });

        // 2. Обновляем статистику — только для реальных пользователей (не anonymous)
        if (winner !== "cheat" && winner !== "draw") {
            if (winner !== "anonymous_1" && winner !== "anonymous_2") {
                await prisma.user.update({
                    where: { id: winner },
                    data: { winsCount: { increment: 1 } },
                });
            }
        }

        console.log(
            `✅ Duel ${savedDuel.id} saved: ${p1Id} vs ${p2Id} → winner: ${winner}`,
        );
    } catch (error) {
        console.error("🔥 DB save error:", error);
        // Можно отправить в Sentry / логи, но не падать — игра важнее БД
    }
}
