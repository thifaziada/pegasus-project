<template>
    <base-dialog :title="'Schedule Form'" :closeDialog="closeDialog">
        <base-row>
            <div class="label">Train*</div>
            <div class="value">
                <base-dropdown-input
                    :id="'schedule-trainCode'"
                    v-model="input.trainCode"
                    :validation="validationMessages?.trainCode"
                    :options="trainNameDropdown">
                </base-dropdown-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Class*</div>
            <div class="value">
                <base-dropdown-input
                    :id="'schedule-trainClassCode'"
                    v-model="input.trainClassCode"
                    :validation="validationMessages?.trainClassCode"
                    :options="trainClassDropdown">
                </base-dropdown-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Dept. Station*</div>
            <div class="value">
                <base-dropdown-input
                    :id="'schedule-departureStationId'"
                    v-model="input.departureStationId"
                    :validation="validationMessages?.departureStationId"
                    :options="trainStationDropdown">
                </base-dropdown-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Arr. Station*</div>
            <div class="value">
                <base-dropdown-input
                    :id="'schedule-arrivalStationId'"
                    v-model="input.arrivalStationId"
                    :validation="validationMessages?.arrivalStationId"
                    :options="trainStationDropdown">
                </base-dropdown-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Dept. Time*</div>
            <div class="value">
                <base-datetime-input
                    :id="'schedule-departureTime'"
                    v-model="input.departureTime"
                    :validation="validationMessages?.departureTime">
                </base-datetime-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Duration (min)*</div>
            <div class="value">
                <base-number-input
                    :id="'schedule-duration'"
                    v-model="input.duration"
                    :validation="validationMessages?.duration">
                </base-number-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Cost*</div>
            <div class="value">
                <base-decimal-input
                    :id="'schedule-cost'"
                    v-model="input.cost"
                    :validation="validationMessages?.cost">
                </base-decimal-input>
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
import { onBeforeMount } from 'vue';
import useStore from '../../store/schedule/schedule-store';
import { storeToRefs } from 'pinia';
import useUpsertForm from '../../hooks/upsert-form';

const props = defineProps(['id']);
const store = useStore();

const {trainNameDropdown, trainClassDropdown, trainStationDropdown} = storeToRefs(store);

const validationModifier = (validation, validationMessages) => {
    if(!validation.field){
        validationMessages.value.arrivalStationId = validation.defaultMessage;
    }
}

const {closeDialog, submitForm, validationMessages, input} = useUpsertForm({
    closeUrl:'/schedules',
    store,
    id:props.id,
    keyName:'id',
    validationModifier
}) 

onBeforeMount(async() => {
    await store.getTrainNameDropdown();
    await store.getTrainStationDropdown();
    if (props.id){
        input.value = await store.findOne(props.id);
    } else {
        input.value = {};
    }
    
})
</script>

<style scoped>

</style>