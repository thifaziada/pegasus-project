<template>
    <div class="base-row">
        <slot></slot>
    </div>
</template>

<script setup>

</script>

<style scoped>
.base-row {
    margin-bottom: 10px;
    display: flex;
    align-items: flex-start;
}
.base-row:last-child {
    margin-bottom: 0;
}
:deep(.label) {
    color: #16a085;
    font-weight: bold;
    min-width: 110px;
    padding-right: 15px;
}
:deep(.value){
    padding: 0 15px;
    min-width: 150px;
}
</style>