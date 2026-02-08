<script setup>
import GameList from 'components/GameList.vue';

// import { ref } from 'vue';


</script>

<template>
    <q-page class="flex flex-center">
    <img
      alt="Quasar logo"
      src="~assets/quasar-logo-vertical.svg"
      style="width: 200px; height: 200px"
    />
  </q-page>
    <div class="home">
        <h1 class="home__title">Главная</h1>

        <div class="page-block">
            <h3 class="page-block-title">Список игр</h3>

            <div class="page-block-content">
                <GameList />
                
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    .home {
        padding: 2rem;

        &__title {
            font-size: 4rem;
            margin: 0 0 2rem;
        }
    }
</style>