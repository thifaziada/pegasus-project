<template>
    <base-button :isLink="true" :link="'/passengers/form'">
        <i class="fas fa-plus"></i>
        <span>Insert New</span>
    </base-button>
    <base-card>
        <div class="filter-container">
            <h2>Filter By</h2>
            <base-row>
                <div class="label">First Name</div>
                <div class="value">
                    <base-text-search @input="searchBy($event, 'firstName')"
                        :value="firstName">
                    </base-text-search>
                </div>
            </base-row>
            <base-row>
                <div class="label">Last Name</div>
                <div class="value">
                    <base-text-search @input="searchBy($event, 'lastName')"
                        :value="lastName">
                    </base-text-search>
                </div>
            </base-row>
        </div>
    </base-card>
    <passenger-list v-for="item in grid"
        :key="item.username"
        :username="item.username"
        :firstName="item.firstName"
        :lastName="item.lastName"
        :gender="item.gender"
        :birthDate="item.birthDate"
        :idNumber="item.idNumber"
        :address="item.address">
    </passenger-list>
    <base-card>
        <base-pagination
            :page="page"
            :totalPages="totalPages"
            :selectPage="selectPage"
            :firstPage="firstPage"
            :lastPage="lastPage"></base-pagination>
    </base-card>
    <teleport to="body">
        <router-view></router-view>
    </teleport>
</template>

<script setup>
import { onBeforeMount } from 'vue';
import useStore from '../../store/passenger/passenger-store';
import { storeToRefs } from 'pinia';
import useDataPage from '../../hooks/data-page'
import PassengerList from './PassengerList.vue';

const store = useStore();
const {grid, page, totalPages, firstName,lastName} = storeToRefs(store);
const {selectPage, firstPage, lastPage, searchBy} = useDataPage(store);

onBeforeMount(() => store.refreshGrid());
</script>

<style scoped>

</style>