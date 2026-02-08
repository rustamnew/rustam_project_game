import { io } from 'socket.io-client'
import { Notify } from 'quasar'
import { ref } from 'vue'

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
let socket = null

// Рeактивная переменная, которую можно импортировать в компонентах
export const isConnected = ref(false)

// ✅ Единая функция инициализации — вызывается при старте и при смене авторизации
export function initSocket(token = null) {
  // Отключаем старый сокет, если есть
  if (socket?.connected) {
    socket.disconnect()
  }

  // пока не подключены
  isConnected.value = false

  // Создаём новый
  socket = io(SOCKET_URL, {
    auth: token ? { token } : undefined,
    transports: ['websocket'],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000
  })

  socket.on('connect', () => {
    console.log(`✅ Socket connected (id: ${socket.id}, auth: ${token ? 'yes' : 'no'})`)
    
    Notify.create({
        message: 'Socket connect success',
        color: 'green',
    })

    isConnected.value = true
  })

  socket.on('connect_error', (err) => {
    console.error('Socket connect error:', err.message || err)
    Notify.create({
        message: 'Socket connect error',
        color: 'red',
    })
  })

  socket.on('disconnect', (reason) => {
    console.log('🔌 Socket disconnected:', reason)
    isConnected.value = false
    if (reason === 'io server disconnect') {
      // Сервер разорвал соединение — не пытаемся переподключиться автоматически
      socket.connect()
    }
  })

  return socket
}

// ✅ Публичный доступ к сокету
export function getSocket() {
  return socket
}

// ✅ Инициализация при загрузке модуля:
//    - если есть токен в localStorage — подключаемся как пользователь
//    - иначе — как аноним
// const savedToken = localStorage.getItem('token')
// initSocket(savedToken)