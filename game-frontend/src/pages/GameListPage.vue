<script setup>
// import { ref } from 'vue';
/*import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router'*/
import GameList from 'components/GameList.vue'
/*import CowboyDuel from './Game/CowboyDuel/DuelMain.vue';

import { initSocket } from '../socket/socket.js'
import { useAuthStore } from 'stores/auth.js'

const route = useRoute()
const authStore = useAuthStore()
const gameName = computed(() => route.params.game_name || null)*/

/*onMounted(() => {
    initSocket(authStore.token);
});*/
</script>

<template>
    <div class="game">
        <GameList :list-style="'square'" />
    </div>
</template>

<style></style>
