<template>
    <base-dialog :title="'Passenger Form'" :closeDialog="closeDialog">
        <base-row>
            <div class="label">Username*</div>
            <div class="value">
                <base-text-input 
                    :id="'passenger-username'"
                    v-model="input.username"
                    :isDisabled="isEdit"
                    :validation="validationMessages?.username"
                ></base-text-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">First Name*</div>
            <div class="value">
                <base-text-input 
                    :id="'passenger-firstName'"
                    v-model="input.firstName"
                    :validation="validationMessages?.firstName"
                ></base-text-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Last Name</div>
            <div class="value">
                <base-text-input 
                    :id="'passenger-lastName'"
                    v-model="input.lastName"
                    :validation="validationMessages?.lastName"
                ></base-text-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Gender*</div>
            <div class="value">
                <base-dropdown-input
                    :id="'passenger-gender'"
                    v-model="input.gender"
                    :validation="validationMessages?.gender"
                    :options="[{value:'M', text:'Male'}, {value: 'F', text: 'Female'}]">
                </base-dropdown-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Birth Date*</div>
            <div class="value">
                <base-date-input
                    :id="'passenger-birthDate'"
                    v-model="input.birthDate"
                    :validation="validationMessages?.birthDate">
                </base-date-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Id Number*</div>
            <div class="value">
                <base-text-input
                    :id="'passenger-idNumber'"
                    v-model="input.idNumber"
                    :validation="validationMessages?.idNumber">
                </base-text-input>
            </div>
        </base-row>
        <base-row>
            <div class="label">Address</div>
            <div class="value">
                <base-text-area
                    :id="'passenger-address'"
                    v-model="input.address"
                    :validation="validationMessages?.address">
                </base-text-area>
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
import useUpsertForm from '../../hooks/upsert-form';
import useStore from '../../store/passenger/passenger-store';

const props = defineProps(['username']);
const store = useStore();
const {closeDialog, submitForm, validationMessages, input} = useUpsertForm({
    closeUrl:'/passengers',
    store,
    id:props.username,
    keyName: 'username',
});

const isEdit = !props.username ? false : true;

onBeforeMount( async () => input.value = (props.username !== '') ? await store.findOne(props.username) : {});
</script>

<style scoped>

</style>