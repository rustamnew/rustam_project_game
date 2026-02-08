<script setup>
import { useRouter/*, useRoute */} from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const router = useRouter()
const authStore = useAuthStore()
</script>

<template>
    <header class="header">
        <!-- Лого -->
        <div class="header__logo">
            <a href="/" class="logo-link" tabindex="0">
                <span class="logo-text">ABATOUR</span>
            </a>
        </div>

        <!-- Навигация -->
        <nav class="header__nav">
            <ul class="header__nav-list" role="menubar">
                <li class="header__nav-item" role="none">
                    <!-- <router-link to="/" class="header__nav-link">Главная</router-link> -->
                    <a href="/">Главная</a>
                </li>
                
                <li class="header__nav-item" role="none">
                    <!-- <router-link to="/game" class="header__nav-link">Игра</router-link> -->
                    <a href="/game">Игра</a>
                </li>

                <li class="header__nav-item" role="none">
                    <!-- <router-link to="/about" class="header__nav-link">О проекте</router-link> -->
                    <a href="/about">О проекте</a>
                </li>
            </ul>
        </nav>

        <!-- Управление пользователем -->
        <div class="header__user" >

            <template v-if="authStore.isAuthenticated">
                <span v-if="authStore.user" class="mr-4">Привет, {{ authStore.user.name }}!</span>

                <button 
                    class="btn btn-primary small"
                    @click="authStore.logout(); router.push('/')"
                    tabindex="0"
                >
                    Выйти
                </button>
            </template>
                
            <template v-else>
                <button 
                    class="btn btn-primary small"
                    @click="router.push('/login')"
                    tabindex="0"
                >
                    Вход
                </button>

                <button 
                    class="btn btn-primary small"
                    @click="handleRegister"
                    tabindex="0"
                >
                    Регистрация
                </button>
            </template>
            
        </div>
    </header>
</template>

<style scoped lang="scss">
.header {
    flex-shrink: 0;
    
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 10px 20px;

    background-color: #008000;
    color: #ffffff;

    &__logo {
        .logo-link {
            text-decoration: none;
        }
        .logo-text {
            font-size: 2rem;
            font-weight: 600;
        }
    }
    &__nav {
        &-list {
            display: flex;
            gap: 16px;
            align-items: center;
        }
    }
    &__user {
        display: flex;
        gap: 6px;
    }
}
</style>