<template>
    <input class="base-text-input" 
        :id="id" 
        type="text" 
        :value="modelValue" 
        :disabled="isDisabled"
        @input="$emit('update:modelValue', $event.target.value)"
    >
    <div v-if="validation" class="validation-message">
        <span>{{validation}}</span>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: {required: false},
    id: {required: true},
    validation: {required: false},
    isDisabled: {default: false}
});
</script>

<style scoped>
.base-text-input {
    width: 200px;
    height: 22px;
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
</style>