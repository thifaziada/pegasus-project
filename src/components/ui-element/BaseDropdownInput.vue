<template>
    <select class="base-dropdown-input" :id="id" :value="(modelValue === undefined) ? 'null' : modelValue" @input="$emit('update:modelValue', $event.target.value)">
        <option value="null">{{placeholder}}</option>
        <option v-for="option in options" 
            :key="option.value" 
            :value="option.value">
            {{option.text}}
        </option>
    </select>
    <div v-if="validation" class="validation-message">
        <span>{{validation}}</span>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: {required: false},
    id: {required: true},
    validation: {required: false},
    placeholder:{required:false},
    options:{required:true},
});
</script>

<style scoped>
.base-dropdown-input {
    width: 206px;
    height: 26px;
    border: solid #95a5a6 1px;
    border-radius: 4px;
}
.validation-message {
    display: block;
    background-color: #e74c3c;
    color: white;
    margin: 5px 0;
    padding: 6px;
    border-radius: 4px;
    font-size: 12px;
}
@media screen and (max-width: 440px) {
    .base-dropbox {
        width: 166px;
    }
}
</style>