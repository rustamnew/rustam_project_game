<template>
  <q-layout>
    <!-- Хедер -->
    <Header />

    <router-view />

    <!-- Футер -->
    <Footer />
  </q-layout>
</template>

<script setup>
import Header from 'components/HeaderComponent.vue'
import Footer from 'components/FooterComponent.vue'
// import { ref } from 'vue'
</script>
