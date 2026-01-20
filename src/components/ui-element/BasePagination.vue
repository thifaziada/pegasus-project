<template>
    <div class="base-pagination">
        <div class="info">Page {{page}} of {{totalPages}}</div>
        <div class="button-container">
            <button v-if="page > 1" type="button" @click="firstPage()">
                <i class="fas fa-angle-double-left"></i>
                <span>First</span>
            </button>
            <button v-if="page - 1 >= 1" type="button" @click="selectPage(page - 1)">
                {{page - 1}}
            </button>
            <button class="selected" type="button" @click="selectPage(page)">
                {{page}}
            </button>
            <button v-if="page + 1 <= totalPages" type="button" @click="selectPage(page + 1)">
                {{page + 1}}
            </button>
            <button v-if="page < totalPages" type="button" @click="lastPage()">
                <span>Last</span>
                <i class="fas fa-angle-double-right"></i>
            </button>
        </div>
    </div>
</template>

<script setup>
const props = defineProps(['page', 'totalPages', 'selectPage', 'firstPage', 'lastPage']);
</script>

<style scoped>
.base-pagination {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.base-pagination > .info {
    color: #006266;
    font-weight: bold;
}
.base-pagination > .button-container > button {
    display: inline-flex;
    background-color: #006266;
    color: white;
    text-decoration: none;
    height: 32px;
    align-items: center;
    padding: 0 12px;
    border-radius: 6px;
    cursor: pointer;
    box-sizing: border-box;
    border: solid 1px #006266;
    margin-right: 5px;
}
.base-pagination button:last-child {
    margin-right: 0;
}
.base-pagination > .button-container > button > i:first-child {
    margin-right: 10px;
}
.base-pagination > .button-container > button > i:last-child {
    margin-left: 10px;
}
.base-pagination > .button-container > button:hover,
.base-pagination > .button-container > a:hover,
.base-pagination > .button-container > .selected {
    color: #006266;
    background-color: white;
}
</style>