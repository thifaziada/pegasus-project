<template>
    <input class="base-textbox" 
        :id="id" 
        type="text" 
        :value="modelValue" 
        @input="validateInput"
        @blur="correctingFormat"
    >
    <div v-if="validation" class="validation-message">
        <span>{{validation}}</span>
    </div>
    <div v-if="decimalValidation" class="decimal-validation-message">
        <i class="fas fa-exclamation-circle"></i>
        <span>{{decimalValidation}}</span>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps(['modelValue','id', 'validation']);
const emit = defineEmits(['update:modelValue']);
const decimalValidation = ref(null);

const correctingFormat = event => {
    let convertedValue = Number(event.target.value).toFixed(2);
    event.target.value = convertedValue;
}

const validateInput = event => {
    let convertedValue = Number(event.target.value).toFixed(2);
    if(isNaN(convertedValue)){
        decimalValidation.value = 'Please insert decimal value';
        event.target.value = Number(0).toFixed(2);
    } else {
        decimalValidation.value = null;
    }
    emit('update:modelValue', event.target.value);
}
</script>

<style scoped>
.base-textbox {
    width: 200px;
    height: 22px;
    border: solid #95a5a6 1px;
    border-radius: 4px;
}
.validation-message, .decimal-validation-message{
    display: block;
    background-color: #e74c3c;
    color: white;
    margin: 5px 0;
    padding: 6px;
    border-radius: 4px;
    font-size: 12px;
}
</style>