<template>
    <base-button :isLink="true" :link="'/schedules/form'">
        <i class="fas fa-plus"></i>
        <span>Insert New</span>
    </base-button>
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
    <schedule-list v-for="list in grid"
        :key="list.id"
        :id="list.id"
        :trainCode="list.trainCode"
        :trainClassCode="list.trainClassCode"
        :departureStationId="list.departureStationId"
        :arrivalStationId="list.arrivalStationId"
        :departureTime="list.departureTime"
        :duration="list.duration"
        :cost="list.cost">
    </schedule-list>
    <base-card>
        <base-pagination
            :page="page"
            :totalPages="totalPages"
            :selectPage="selectPage"
            :firstPage="firstPage"
            :lastPage="lastPage">
        </base-pagination>
    </base-card>
    <teleport to="body">
        <router-view></router-view>
    </teleport>
</template>

<script setup>
import ScheduleList from './ScheduleList.vue';
import { onBeforeMount } from 'vue';
import { storeToRefs } from 'pinia';
import useStore from '../../store/schedule/schedule-store';
import useDataPage from '../../hooks/data-page'

const store = useStore();

const {grid, page, totalPages, trainClassDropdown, trainName, departureStation, departureTime, classCode} = storeToRefs(store);
const {selectPage, firstPage, lastPage, searchBy} = useDataPage(store);

onBeforeMount(() => store.refreshGrid());
</script>

<style scoped>

</style>