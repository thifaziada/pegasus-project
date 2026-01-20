<template>
    <base-header
        :title="'Boarding for'"
        :header="header"></base-header>
    <base-card>
        <div class="filter-container">
            <h2>Filter By</h2>
            <base-row>
                <div class="label">Train Name</div>
                <div class="value">
                    <base-text-search 
                        @input="searchBy($event, 'trainName')"
                        :value="trainName">
                    </base-text-search>
                </div>
            </base-row>
            <base-row>
                <div class="label">Dept. Station</div>
                <div class="value">
                    <base-text-search 
                        @input="searchBy($event, 'departureStation')"
                        :value="departureStation"
                    ></base-text-search>
                </div>
            </base-row>
            <base-row>
                <div class="label">Dept. Time</div>
                <div class="value">
                    <base-date-search
                        @input="searchBy($event, 'departureTime')"
                        :value="departureTime">
                    </base-date-search>
                </div>
            </base-row>
            <base-row>
                <div class="label">Class</div>
                <div class="value">
                    <base-dropdown-search 
                        :name="'schedule-class'"
                        :placeholder="'All Class'"
                        :options="trainClassDropdown"
                        @input="searchBy($event, 'classCode')"
                        :value="classCode"
                        :defaultValue="'ALL'">
                    </base-dropdown-search>
                </div>
            </base-row>
        </div>
    </base-card>
    <passenger-detail-list v-for="list in grid"
        :key="list.id"
        :id="list.id"
        :trainCode="list.trainCode"
        :trainClassCode="list.trainClassCode"
        :departureStationId="list.departureStationId"
        :arrivalStationId="list.arrivalStationId"
        :departureTime="list.departureTime"
        :duration="list.duration"
        :cost="list.cost"></passenger-detail-list>
    <base-card>
        <base-pagination
            :page="page"
            :totalPages="totalPages"
            :selectPage="selectPage"
            :firstPage="firstPage"
            :lastPage="lastPage">
        </base-pagination>
    </base-card>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { onBeforeMount, computed } from 'vue';
import PassengerDetailList from './PassengerDetailList.vue';
import useStore from '../../store/passengerDetail/passengerDetail-store';
import useDataPage from '../../hooks/data-page';

const props = defineProps(['username']);

const store = useStore();
const {grid, page, totalPages, passengerInfo, trainName, classCode, departureStation, departureTime, trainClassDropdown} = storeToRefs(store);
const header = computed(() => {
    return `${passengerInfo.value.firstName} ${passengerInfo.value.lastName} (${passengerInfo.value.username})`;
});
const {selectPage, firstPage, lastPage, searchBy} = useDataPage(store);

onBeforeMount(() => {
    store.setUsername(props.username);
    store.refreshGrid();
})
</script>

<style scoped>

</style>