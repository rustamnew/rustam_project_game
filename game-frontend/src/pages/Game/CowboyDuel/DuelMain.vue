<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useDuelStore } from 'stores/duel.js'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { isConnected } from '../../../socket/socket.js'

import DuelCountdown from './DuelCountdown.vue'
import DuelResult from './DuelResult.vue'

// import {listtest} from '@/api/sometestname.js'
// import { initSocketListeners } from '@/socket/duel.socket.js'

const route = useRoute()
const duelStore = useDuelStore()
const quasar = useQuasar()
const showPing = ref(false)

onMounted(async () => {
    // Инициализируем слушатели сокета (ждёт подключения socket)
    await duelStore.initSocketListeners()
    // duelStore.startPing()

    duelStore.reset()

    const game_id = route.params.game_id

    console.log('game_id', game_id)
    if (game_id) {
        duelStore.joinDuel(game_id)
    }
})

onUnmounted(() => {
    duelStore.reset()
    duelStore.stopPing()
})

function createDuel() {
    duelStore.createDuel()
}

function copyInvite() {
    if (duelStore.inviteUrl) {
        navigator.clipboard.writeText(duelStore.inviteUrl)
        quasar.notify({
            message: 'Ссылка скопирована!',
            color: 'green',
        })
    }
}

function startPing() {
    showPing.value = true
    duelStore.startPing()
}

function stopPing() {
    showPing.value = false
    duelStore.stopPing()
}

/*function requestSome() {
    console.log('button clicked');
    listtest().then(res => {
        console.log(res)
    })
}*/
</script>

<template>
    <div class="duel">
        <!-- Отображение пинга -->
        <div class="duel-connection">
            <div
                class="duel-connection-indicator"
                :class="{ online: isConnected, offline: !isConnected }"
                :title="isConnected ? 'Подключено' : 'Отключено'"
            ></div>

            <div class="duel-connection-controls">
                <button v-if="!showPing" @click="startPing" class="btn btn-primary small">
                    Показать пинг
                </button>

                <button v-if="showPing" @click="stopPing" class="btn btn-secondary small">
                    Скрыть пинг
                </button>
            </div>

            <div class="duel-connection-ping" v-if="showPing">
                Пинг: <span>{{ duelStore.ping ?? '-' }}ms</span>
            </div>
        </div>

        <div class="duel-content">
            <div v-if="duelStore.state === 'idle'" class="duel-block">
                <p class="duel-text">Готов выстрелить первым?</p>

                <button @click="createDuel" class="btn btn-primary">🤠 Создать дуэль</button>

                <p class="duel-text">Вы получите ссылку — отправьте её другу</p>
            </div>

            <div v-else-if="duelStore.state === 'waiting'" class="duel-block">
                <h2 class="text-xl font-bold mb-4">Ожидание соперника...</h2>

                <p class="text-gray-600 mb-4">Скопируйте и отправьте ссылку:</p>

                <div class="duel-invite">
                    <input class="input input-field" :value="duelStore.inviteUrl" readonly />
                    <button class="btn btn-primary" @click="copyInvite">📋</button>
                </div>

                <!-- <div class="animate-pulse text-orange-500">⏳ Ожидание подключения...</div> -->
            </div>

            <!-- <div v-else-if="duelStore.state === 'waiting'" class="duel-block">
                <h1 class="text-3xl mb-4">🤠 Дуэль</h1>
                <p class="text-xl">Ожидание второго ковбоя...</p>
            </div> -->

            <DuelCountdown v-else-if="duelStore.state === 'countdown'" />

            <div v-else-if="duelStore.state === 'active'" class="">
                <h1 class="text-4xl mb-4">ГОТОВЬСЯ!</h1>
                <p class="text-xl mb-8">
                    Нажми <kbd class="bg-gray-800 px-3 py-1 rounded">Пробел</kbd>, как только
                    увидишь сигнал!
                </p>
                <div class="text-6xl animate-pulse text-red-500">⚠️</div>
            </div>

            <DuelResult
                v-else-if="duelStore.state === 'finished'"
                :result="duelStore.result"
                :current-player-id="duelStore.currentPlayerId"
            />

            <!-- {{ duelStore.result }}
            {{ duelStore.currentPlayerId }} -->
        </div>
    </div>
</template>

<style lang="scss" scoped>
.duel {
    &-connection {
        position: absolute;
        top: 16px;
        right: 16px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;

        &-indicator {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            box-shadow: 0 0 6px rgba(0, 0, 0, 0.25);

            &.online {
                background: #22c55e; /* green */
            }

            &.offline {
                background: #ef4444; /* red */
            }
        }
        &-ping {
            background: rgba(0, 0, 0, 0.7);
            color: white;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.875rem;
            font-family: 'Courier New', Courier, monospace;
        }

        &-controls {
            display: flex;
            gap: 4px;
        }
    }

    &-content {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    &-invite {
        width: 100%;
        display: flex;
        gap: 8px;
        margin-bottom: 16px;

        .input-field {
            margin: 0;
        }
    }

    &:deep(.duel-block) {
        background: rgba(255, 255, 255, 0.8);
        padding: 2rem;
        border-radius: 1rem;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
    }

    &:deep(.duel-text) {
        margin: 0;
    }
}
</style>
