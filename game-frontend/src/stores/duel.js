// src/stores/duel.js
import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getSocket } from '../socket/socket.js'

export const useDuelStore = defineStore('duel', () => {
    const duelId = ref(null)
    const inviteUrl = ref('')
    const state = ref('idle') // idle | waiting | countdown | active | finished
    const players = ref([])
    const currentPlayerId = ref(null)
    const result = ref(null)
    const signalTime = ref(null)
    const myReaction = ref(null)
    const ping = ref(null)

    const PING_INTERVAL_MS = 5000

    let socket = null
    let pingInterval = null
    let pingLoading = false
    let pongListenerRegistered = false

    // Функция ожидания подключения socket
    function waitForSocketConnection() {
        return new Promise((resolve) => {
            socket = getSocket()
            if (!socket) {
                console.warn('Socket не инициализирован')
                resolve()
                return
            }
            
            if (socket.connected) {
                console.log('Socket уже подключен')
                resolve()
            } else {
                console.log('Ожидаем подключения socket...')
                socket.once('connect', () => {
                    console.log('Socket подключен!')
                    resolve()
                })
            }
        })
    }

    async function initSocketListeners() {
        // Ждём подключения socket перед регистрацией слушателей
        await waitForSocketConnection()
        
        socket = getSocket()
        if (!socket) {
            console.warn('Socket всё ещё не инициализирован')
            return
        }
        console.log('Инициализируем слушатели сокета')
        socket.on('duel:created', (data) => {
            console.log('Duel created:', data)
            duelId.value = data.duelId
            players.value = data.players // Сохраняем список игроков
            inviteUrl.value = `${window.location.origin}/game/${data.gameType}/${data.duelId}`

            state.value = 'waiting'
        })
        socket.on('duel:joined', (data) => {
            console.log('Duel joined:', data)
            currentPlayerId.value = data.playerId // Сохраняем ID текущего игрока
        })

        socket.on('duel:state', (data) => {
            players.value = data.players
        })

        socket.on('duel:updated', (data) => {
            players.value = data.players
            state.value = data.state
        })

        socket.on('duel:countdown:start', () => {
            state.value = 'countdown'
        })

        socket.on('duel:signal', (data) => {
            signalTime.value = data.signalTime
            state.value = 'active'
            window.addEventListener('keydown', handleSpacePress)
        })

        socket.on('duel:result', (data) => {
            result.value = data
            state.value = 'finished'
            window.removeEventListener('keydown', handleSpacePress)
        })

        socket.on('duel:error', () => {
            state.value = 'idle'
        })

        socket.on('duel:aborted', () => {
            state.value = 'idle'
        })
    }

    function startPing() {
        socket = getSocket()
        if (!socket) {
            console.warn('Socket не инициализирован')
            return
        }

        console.log('Запускаем пинг')
        
        // Регистрируем обработчик pong только один раз
        if (!pongListenerRegistered) {
            socket.on('pong', (data) => {
                ping.value = Date.now() - data.time_start
                pingLoading = false
            })
            pongListenerRegistered = true
        }

        // Отправляем пинг каждые PING_INTERVAL_MS миллисекунд
        if (pingInterval) clearInterval(pingInterval)
        sendPing() // Отправляем первый пинг сразу
        pingInterval = setInterval(sendPing, PING_INTERVAL_MS)
    }

    function stopPing() {
        console.log('Останавливаем пинг')
        if (pingInterval) {
            clearInterval(pingInterval)
            pingInterval = null
        }
        pingLoading = false
        ping.value = null
    }

    function sendPing() {
        socket = getSocket()
        if (!pingLoading) {
            pingLoading = true
            socket?.emit('ping', Date.now())
        }
    }

    function createDuel() {
        socket = getSocket()
        socket?.emit('duel:create')
    }

    function joinDuel(id) {
        socket = getSocket()
        console.log('joinDuel JS')
        duelId.value = id
        socket?.emit('duel:join', id)
        state.value = 'waiting'
    }

    function handleSpacePress(e) {
        if (e.code === 'Space' && state.value === 'active' && signalTime.value) {
            e.preventDefault()
            const drawTime = Date.now()
            myReaction.value = drawTime - signalTime.value
            socket?.emit('gun:draw')
        }
    }

    function reset() {
        duelId.value = null
        inviteUrl.value = ''
        state.value = 'idle'
        players.value = []
        result.value = null
        signalTime.value = null
        myReaction.value = null
        ping.value = null
    }

  return {
    duelId,
    inviteUrl,
    state,
    players,
    result,
    myReaction,
    ping,
    currentPlayerId,
    createDuel,
    joinDuel,
    reset,
    initSocketListeners,
    startPing,
    stopPing
  }
})