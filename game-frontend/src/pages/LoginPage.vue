<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const email = ref('')
const password = ref('')
const loading = ref(false)
const router = useRouter()
const authStore = useAuthStore()

async function onSubmit() {
  loading.value = true
  const success = await authStore.login(email.value, password.value)
  loading.value = false
  if (success) {
    router.push('/')
  } else {
    // uiStore.showNotification('Неверный логин или пароль', 'error')
  }
}
</script>

<template>
    <div class="login">
        <div class="login-card">
            <div class="login-title">
                <h1 class="">🤠 Войти</h1>
            </div>

            <form class="login-form" @submit.prevent="onSubmit">
                <div class="mb-4">
                    <label class="block text-gray-700 mb-2">Почта или телефон</label>
                    <input
                        v-model="email"
                        type="text"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        required
                    />
                </div>

                <div class="mb-6">
                    <label class="block text-gray-700 mb-2">Пароль</label>
                    <input
                        v-model="password"
                        type="password"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        required
                    />
                </div>

                <button
                    type="submit"
                    :disabled="loading"
                    class="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                >
                {{ loading ? 'Входим...' : 'Войти' }}
                </button>
            </form>

            <div class="login-additional">
                <p class="text-gray-600">
                    Нет аккаунта? <router-link to="/register" class="text-orange-600 hover:underline">Зарегистрироваться</router-link>
                </p>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    .login {
        display: flex;
        justify-content: center;
        align-items: center;
        
        &-card {
            display: inline-flex;
            flex-direction: column;

            background-color: #ffffff;
            border-radius: 8px;
        }
    }
</style>