<template>
    <base-dialog :title="'Train Form'" :closeDialog="closeDialog">
        <base-row>
            <div class="label">Code*</div>
            <div class="value">
                <base-text-input 
                    :id="'train-code'"
                    v-model="input.code"
                    :isDisabled="isEdit"
                    :validation="validationMessages?.code"
                ></base-text-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Name*</div>
            <div class="value">
                <base-text-input 
                    :id="'train-name'"
                    v-model="input.name"
                    :validation="validationMessages?.name"
                ></base-text-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Max Passengers*</div>
            <div class="value">
                <base-text-input 
                    :id="'train-max-passengers'"
                    v-model="input.maxPassengers"
                    :validation="validationMessages?.maxPassengers"
                ></base-text-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Description</div>
            <div class="value">
                <base-text-area 
                    :id="'train-description'"
                    v-model="input.description"
                    :validation="validationMessages?.description"
                ></base-text-area>
            </div>
        </base-row>
        <div class="form-button-container">
            <base-button type="button" :event="submitForm">
                <i class="fas fa-save"></i>
                <span>Save</span>
            </base-button>
            <base-button type="button" :event="closeDialog">
                <i class="fas fa-times"></i>
                <span>Cancel</span>
            </base-button>
        </div>
    </base-dialog>
</template>

<script setup>
import useStore from '../../store/train/train-store';
import useUpsertForm from '../../hooks/upsert-form';
import { onBeforeMount } from 'vue';

const props = defineProps(['code']);
const store = useStore();

const {closeDialog, submitForm, validationMessages, input} = useUpsertForm({
    closeUrl:'/trains',
    store,
    id:props.code,
    keyName: 'code',
});

const isEdit = !props.code ? false : true;

onBeforeMount( async () => input.value = (props.code !== '') ? await store.findOne(props.code) : {});

</script>

<style scoped>

</style>