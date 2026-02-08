<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const countdown = ref(3)

onMounted(() => {
    const timer = setInterval(() => {
        countdown.value--
        if (countdown.value < 0) clearInterval(timer)
    }, 1000)
    onUnmounted(() => clearInterval(timer))
})
</script>

<template>
    <div class="duel-block">
        <h1 class="text-6xl font-bold mb-8 animate-pulse">
            {{ countdown > 0 ? countdown : 'Стреляй!' }}
        </h1>
        <div
            class="w-24 h-24 border-8 border-yellow-400 rounded-full mx-auto mb-8 animate-spin-slow"
        ></div>
        <p class="text-xl">Приготовься...</p>
    </div>
</template>

<style scoped>
@keyframes spin-slow {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}
.animate-spin-slow {
    animation: spin-slow 4s linear infinite;
}
</style>
