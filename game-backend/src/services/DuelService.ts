import { DuelModel } from '../models/Duel';
import { Duel, DuelId, DuelState, Player } from '../types';

export class DuelService {
    private duels = new Map<DuelId, DuelModel>();
    private readonly TTL_MINUTES = 30;

    createDuel(): DuelModel {
        const duel = new DuelModel();
        this.duels.set(duel.id, duel);
        this.scheduleCleanup(duel.id);
        return duel;
    }

    getDuel(id: DuelId): DuelModel | undefined {
        return this.duels.get(id);
    }

    removeDuel(id: DuelId): Boolean | undefined {
        return this.duels.delete(id);
    }

    joinDuel(duelId: DuelId, socketId: string): { duel: DuelModel; player: Player } | null {
        const duel = this.duels.get(duelId);
        if (!duel || duel.isFull() || duel.state === DuelState.FINISHED) return null;

        const player = duel.addPlayer(socketId);

        return { duel, player };
    }

    private scheduleCleanup(duelId: DuelId): void {
        setTimeout(() => {
            const duel = this.duels.get(duelId);
            if (duel && duel.state !== DuelState.FINISHED) {
                duel.cleanup();
                this.duels.delete(duelId);
                console.log(`🧹 Duel ${duelId} cleaned up (TTL expired)`);
            }
        }, this.TTL_MINUTES * 60 * 1000);
    }
}