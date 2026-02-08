<template>
    <q-layout>
        <div class="back">
            <!-- <q-btn color="white" text-color="black" icon="arrow_back" @click="$router.push(`/game/${game.name}`)" /> -->
            <q-btn color="white" text-color="black" icon="arrow_back" @click="$router.back()" />
        </div>

        <router-view />
    </q-layout>
</template>

<script setup></script>

<style>
.back {
    position: fixed;
    top: 1rem;
    left: 1rem;
    z-index: 1000;

    opacity: 0.7;

    &:hover {
        opacity: 1;
    }
}
</style>
