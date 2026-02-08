<script setup>
// import { onMounted } from 'vue'
import { defineProps, ref } from 'vue'
import { useRouter } from 'vue-router'

defineProps({
    listStyle: {
        type: String,
        default: 'card', // 'card' или 'square'
    },
})

const router = useRouter()
const gameList = ref([
    {
        id: 1,
        type: 'game',
        name: 'cowboy_duel',
        image: '/image/previews/gunman.jpg',
        title: 'Ковбой тест',
        description: 'Описание (тест тест)',
    },
])

function openGame(game) {
    router.push(`/game/${game.name}`)
}
</script>

<template>
    <div class="list">
        <template v-for="(game, index) in gameList" :key="index">
            <div class="item" :class="listStyle === 'card' ? 'card' : 'square'">
                <div class="item-image">
                    <img :src="game.image" alt="preview" />
                </div>

                <div class="item-content">
                    <div class="item-title">
                        {{ game.title }}
                    </div>

                    <div class="item-subtitle">
                        {{ game.description }}
                    </div>

                    <div class="item-controls">
                        <button @click="openGame(game)" class="btn btn-primary small">
                            Перейти
                        </button>
                    </div>
                </div>
            </div>
        </template>
    </div>
</template>

<style lang="scss" scoped>
.list {
    display: flex;
}
.item {
    &.card {
        display: inline-flex;
        flex-direction: column;
        border-radius: 6px;
        background-color: #ffffff;
        padding: 0.5rem;
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.5);
    }

    &.square {
        height: 15rem;
        width: 15rem;

        display: inline-flex;
        flex-direction: column;
        background-color: #ffffff;
        // padding: 0.5rem;
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.5);

        position: relative;

        .item-content {
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;

            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            background-color: rgba($color: #ffffff, $alpha: 0.9);

            opacity: 0;

            &:hover {
                opacity: 1;
            }
        }
        .item-image {
            width: 100%;
            height: 100%;

            img {
                width: 100%;
                height: 100%;

                object-fit: cover;
                object-position: center center;
            }
        }
    }

    &-title {
        // font-size: 1.25rem;
        font-weight: 500;
    }
    &-subtitle {
        margin-top: 0.5rem;

        font-size: 0.85rem;
        color: #808080;
    }
    &-controls {
        margin-top: 1rem;

        display: flex;
        justify-content: center;
    }
}
</style>
