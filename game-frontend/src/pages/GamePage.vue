<script setup>
// import { ref } from 'vue';
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import CowboyDuel from './Game/CowboyDuel/DuelMain.vue'

import { initSocket } from '../socket/socket.js'
import { useAuthStore } from 'stores/auth.js'

const route = useRoute()
const authStore = useAuthStore()
const gameName = computed(() => route.params.game_name || null)

onMounted(() => {
    initSocket(authStore.token)
})
</script>

<template>
    <div class="game">
        <CowboyDuel v-if="gameName === 'cowboy_duel'" />

        <span v-else> game not found </span>
    </div>
</template>

<style></style>
