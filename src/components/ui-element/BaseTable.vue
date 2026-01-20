<template>
    <table class="base-table">
        <thead>
            <tr>
                <th v-for="header in headers" :key="header">{{ header }}</th>
            </tr>
        </thead>
        <tbody>
            <slot></slot>
        </tbody>  
    </table>
</template>

<script setup>
defineProps(['headers'])
</script>

<style scoped>
.base-table {
    width: 100%;
    border-collapse: collapse;
}
.base-table thead th {
    text-align: left;
    padding: 10px;
    color: #16a085;
}
.base-table tbody :deep(td) {
    padding: 10px;
    border-bottom: #16a085 solid 1px;
}
.base-table tbody :deep(td:first-child) {
    border-bottom: none;
}
/* 43 */
@media screen and (max-width: 1024px) {
    .base-table, .base-table tbody, .base-table th, .base-table :deep(td) {
        display: block;
    }
}
/* 46 */
@media screen and (max-width: 1024px) {
    .base-table :deep(tr) {
        display: block;
        margin-top: 30px;
    }
}
/* 50 */
@media screen and (max-width: 1024px) {
    .base-table thead {
        display: none;
    }
}
/* 53 */
@media screen and (max-width: 1024px) {
    .trains .base-table :deep(td) {
        display: flex;
        justify-content: space-between;
        column-gap: 20px;
    }
}

/* 64 */
@media screen and (max-width: 1024px) {
    .trains .base-table :deep(td::before) {
        color: #16a085;
        font-weight: bold;
    }
}
/* 68 */
@media screen and (max-width: 1024px) {
    .trains .base-table :deep(td:nth-child(2)::before) {
        content: 'Code';
    }
}
/* 71 */
@media screen and (max-width: 1024px) {
    .trains .base-table :deep(td:nth-child(3)::before) {
        content: 'Name';
    }
}
/* 74 */
@media screen and (max-width: 1024px) {
    .trains .base-table :deep(td:nth-child(4)::before) {
        content: 'Max Passengers';
    }
}
/* 77 */
@media screen and (max-width: 1024px) {
    .trains .base-table :deep(td:nth-child(5)::before) {
        content: 'Description';
    }
}
</style>