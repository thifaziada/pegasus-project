<template>
    <input type="datetime-local" class="base-datepicker" 
        :id="id" 
        :value="modelValue" 
        @input="$emit('update:modelValue', $event.target.value)">
    <div v-if="validation" class="validation-message">
        <span>{{validation}}</span>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: {required: false},
    id: {required: true},
    validation: {required: false},
});
</script>

<style scoped>
.base-datepicker {
    width: 203px;
    height: 24px;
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
    .base-datepicker {
        width: 163px;
    }
}
</style>