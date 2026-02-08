// src/stores/auth.js
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'
// import { initSocket } from '../socket/socket.js'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token'))
  const user = ref(null)

  const isAuthenticated = computed(() => !!token.value)

  async function login(login, password) {
    try {
      const res = await axios.post('/api/auth/login', { login, password })
      setSession(res.data.token, res.data.user)
      return true
    } catch {
      return false
    }
  }

  async function register(login, password, name) {
    try {
      const res = await axios.post('/api/auth/register', { login, password, name })
      setSession(res.data.token, res.data.user)
      return true
    } catch {
      return false
    }
  }

  async function fetchProfile() {
    if (!token.value) return null
    try {
      const res = await axios.get('/api/profile/me', {
        headers: { Authorization: `Bearer ${token.value}` }
      })
      user.value = {
        id: res.data.id,
        login: res.data.login,
        name: res.data.name
      }
      return res.data
    } catch {
      logout()
      return null
    }
  }

    function setSession(newToken, newUser) {
        token.value = newToken
        user.value = newUser
        localStorage.setItem('token', newToken)
        // initSocket(newToken) // ✅ переподключаем с токеном
    }

    function logout() {
        token.value = null
        user.value = null
        localStorage.removeItem('token')
        // initSocket(null) // ✅ переподключаем как аноним
    }

  return {
    token,
    user,
    isAuthenticated,
    login,
    register,
    fetchProfile,
    logout
  }
})