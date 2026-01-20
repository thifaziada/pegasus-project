<template>
    <h1 class="title">
        {{title}}
        <slot></slot>
    </h1>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const title = computed(() => route.meta.title);
</script>

<style scoped>
.title {
    color: #006266;
    text-align: center;
    display: block;
    margin: 30px 0;
}
:deep(.header){
    color: #EE5A24;
}
</style>