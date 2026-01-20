<template>
    <select class="base-dropbox">
        <option :value="defaultValue">{{placeholder}}</option>
        <option v-for="option in options" 
            :key="option.value" 
            :value="option.value">
            {{option.text}}
        </option>
    </select>
</template>

<script setup>
const props = defineProps({
    placeholder:{required:false}, 
    options:{required:true}, 
    defaultValue:{default:''}
});
</script>

<style scoped>
.base-dropbox {
    width: 206px;
    height: 26px;
    border: solid #95a5a6 1px;
    border-radius: 4px;
}
@media screen and (max-width: 440px) {
    .base-dropbox {
        width: 166px;
    }
}
</style>