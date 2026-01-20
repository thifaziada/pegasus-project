<template>
    <input class="base-datepicker" type="date">
</template>

<script setup>

</script>

<style scoped>
.base-datepicker {
    width: 203px;
    height: 24px;
    border: solid #95a5a6 1px;
    border-radius: 4px;
}
@media screen and (max-width: 440px) {
    .base-datepicker {
        width: 163px;
    }
}
</style>