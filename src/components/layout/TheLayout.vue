<template>
    <the-navigation-header></the-navigation-header>
    <the-header></the-header>
    <main class="main-content">
        <router-view></router-view>
    </main>
</template>

<script setup>
import TheNavigationHeader from './TheNavigationHeader.vue';
import TheHeader from './TheHeader.vue';
</script>

<style scoped>
.main-content {
    width: 65%;
    margin: 20px auto;
}

:deep(.base-card){
    margin-top: 15px;
}

:deep(.trains > .base-card:last-child) {
    margin-bottom: 50px;
}
@media screen and (max-width: 1300px) {
    .main-content {
        width: 90%;
        margin: 10px auto;
    }
}
@media screen and (max-width: 1024px) {
    .main-content {
        width: 100%;
    }
}
</style>