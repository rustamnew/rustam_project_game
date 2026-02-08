<script setup>
import { computed } from 'vue'

const props = defineProps({
    result: Object,
    currentPlayerId: String,
})

// const isWon = computed(() => props.result && props.result.winner === props.currentPlayerId);

const currentPlayer = computed(() => {
    if (!props.result) return null

    return props.result.players.find((player) => player.id === props.currentPlayerId) || null
})
const opponentPlayer = computed(() => {
    if (!props.result) return null

    return props.result.players.find((player) => player.id !== props.currentPlayerId) || null
})

function getWinnerText(winner) {
    console.log('getWinnerText', winner)
    if (winner === props.currentPlayerId) return '🏆 Победа!'

    if (winner === 'draw') return '🤝 Ничья'

    return 'Поражение!'
}
</script>

<template>
    <!-- {{ currentPlayerId }}
    <br />
    {{ result }}
    <br /> -->

    <div class="duel-block max-w-md">
        <h1 class="text-4xl font-bold mb-4">{{ getWinnerText(result.winner) }}</h1>

        <div v-if="result.winner !== 'cheat'" class="space-y-4 mb-8">
            <div>
                <span>Твоя реакция:</span>
                <span class="ml-2 font-mono text-green-400"
                    >{{ currentPlayer?.reaction ?? 0 }} мс</span
                >
            </div>
            <div>
                <span>Соперник:</span>
                <span class="ml-2 font-mono"> {{ opponentPlayer?.reaction ?? 0 }} мс </span>
            </div>
        </div>

        <div v-else>❗ Обман обнаружен!</div>

        <button @click="$router.push('/')" class="btn btn-primary">В меню</button>
    </div>
</template>
