import { v4 as uuidv4 } from "uuid";
import { Duel, DuelState, Player } from "../types";

export class DuelModel implements Duel {
    id: string;
    players: Player[] = [];
    state: DuelState = DuelState.WAITING;
    createdAt: Date = new Date();
    countdownStart?: Date;
    signalTime?: number; // server-side timestamp (Date.now())
    result?: {
        players: Array<{
            id: string;
            reaction: number | null;
        }>;
        winner: string;
    };

    constructor() {
        this.id = uuidv4();
    }

    getPlayer(playerId: string): Player | undefined {
        return this.players.find((p) => p.id === playerId);
    }

    addPlayer(socketId: string): Player {
        const player: Player = {
            id: uuidv4(),
            socketId,
            joinedAt: new Date(),
            latency: 100, // placeholder
        };
        this.players.push(player);
        if (this.players.length === 2) {
            this.state = DuelState.COUNTDOWN;
        }
        return player;
    }

    isFull(): boolean {
        return this.players.length >= 2;
    }

    cleanup(): void {
        this.state = DuelState.FINISHED;
    }

    setResult(result: typeof this.result): void {
        this.result = result;
    }

    getResult() {
        return this.result;
    }
}
