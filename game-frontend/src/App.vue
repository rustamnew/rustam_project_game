<!-- <template>
  <router-view />
</template>

<script setup>
//
</script> -->

<script setup>
import { watch /*, computed */ } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Скролл наверх при смене route
watch(
    () => route.path,
    () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    },
)
</script>

<template>
    <div id="app" class="">
        <!-- Основной контент -->
        <router-view class="page-content" />
    </div>
</template>

<style lang="scss">
/* Глобальные стили */
html,
body {
    font-size: 16px;
}
html,
body,
#app,
button,
input,
textarea {
    font-family:
        'Roboto',
        system-ui,
        -apple-system,
        'Segoe UI',
        Roboto,
        'Helvetica Neue',
        Arial,
        'Noto Sans',
        sans-serif;
}
body {
    color: #141414;
}
#app {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    min-height: 100vh;
}
a {
    text-decoration: none;
    color: inherit;
}
a:hover {
    text-decoration: underline;
}
button {
    color: inherit;
}

h1,
h2,
h3,
h4,
h5 {
    margin: 0;
}
/* Анимация появления уведомлений */
/*.v-enter-active,
.v-leave-active {
  transition: opacity 0.3s ease;
}
.v-enter-from,
.v-leave-to {
  opacity: 0;
}*/

ul,
li {
    list-style: none;
    padding: 0;
}

button,
input[type='submit'],
input[type='reset'],
input[type='button'] {
    appearance: none;
    border: none;
    outline: none;
    background: none;
    cursor: pointer;
}

button:focus-visible {
    outline-color: rgb(16, 16, 16);
    outline-offset: 1px;
    outline-style: auto;
    outline-width: 1px;
}

.btn {
    padding: 10px 20px;
    border-radius: 5px;
    font-size: 1rem;
    font-weight: 600;

    &.small {
        padding: 8px 16px;
        font-size: 0.85rem;
    }
    &.btn-primary {
        background-color: #007bff;
        color: #fff;
        text-transform: uppercase;
        transition:
            background-color 0.3s ease,
            transform 0.2s ease;
        box-shadow: 0 4px 6px rgba(0, 123, 255, 0.2);
    }

    &.btn-primary:hover {
        background-color: #0056b3;
        transform: translateY(-2px);
    }

    &.btn-primary:active {
        transform: translateY(0);
        box-shadow: 0 2px 4px rgba(0, 123, 255, 0.2);
    }

    &.btn-secondary {
        background-color: transparent;
        color: #6c757d;
        border: 2px solid #6c757d;

        transition:
            color 0.3s ease,
            background-color 0.3s ease;
    }

    &.btn-secondary:hover {
        color: #fff;
        background-color: #6c757d;
    }
}

.input {
    &.input-field {
        width: 100%;
        padding: 12px;
        margin: 8px 0;
        display: inline-block;
        border: 1px solid #ccc;
        border-radius: 4px;
        box-sizing: border-box;
        font-size: 1rem;
        transition:
            border-color 0.3s ease,
            box-shadow 0.3s ease;
    }

    &.input-field:focus {
        border-color: #007bff;
        box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
        outline: none;
    }
}

.page-content {
    display: flex;
    flex-direction: column;

    flex: 1;
}
.page-title {
}
.page-block {
    display: flex;
    flex-direction: column;
    // padding: 10px;
}
.page-block-title {
    font-size: 2rem;
    margin-bottom: 1.5rem;
}
</style>

<style scoped lang="scss">
#app {
    // min-height: 100vh;
    display: flex;
    flex-direction: column;

    background-color: #fff2dd;
}
</style>
