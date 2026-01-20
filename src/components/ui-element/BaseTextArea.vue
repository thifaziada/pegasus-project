<template>
    <textarea :class="['base-text-area', {'not-valid': validation != null}]" 
        :id="id" 
        type="text" 
        :value="modelValue" 
        :disabled="isDisabled"
        @input="$emit('update:modelValue', $event.target.value)">
    </textarea>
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
});;
</script>

<style scoped>
.base-text-area {
    resize: none;
    width: 250px;
    height: 70px;
    border: solid #95a5a6 1px;
    border-radius: 4px;
}
.validation-message {
    display: none;
    background-color: #e74c3c;
    color: white;
    margin: 5px 0;
    padding: 6px;
    border-radius: 4px;
    font-size: 12px;
}
.not-valid + .validation-message{
    display:block;
}
</style>