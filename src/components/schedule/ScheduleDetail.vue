<template>
    <base-header :title="'Passenger of'"
    :header="header">
    </base-header>
    <div class="passenger-on-board">
        <base-card>
            <base-table :headers="['Action', 'Username', 'Full Name']">
                <schedule-detail-row v-for="row in grid"
                    :key="row.username"
                    :username="row.username"
                    :firstName="row.firstName"
                    :lastName="row.lastName"
                    :scheduleId="scheduleId">
                </schedule-detail-row>
            </base-table>
        </base-card>
        <base-card>
            <base-pagination 
                :page="page"
                :totalPages="totalPages"
                :selectPage="selectPage"
                :firstPage="firstPage"
                :lastPage="lastPage">
            </base-pagination>
        </base-card>
    </div>
    <teleport to="body">
        <router-view></router-view>
    </teleport>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { onBeforeMount, computed } from 'vue';

import scheduleDetailRow from './ScheduleDetailRow.vue';
import useStore from '../../store/scheduleDetail/scheduleDetail-store';
import useDataPage from '../../hooks/data-page';

const props = defineProps(['scheduleId', 'username']);
const store = useStore();

const {grid, page, totalPages, trainName, arrivalStation} = storeToRefs(store);
const {selectPage, firstPage, lastPage} = useDataPage(store);

const header = computed(() => {
    return `${trainName.value} to ${arrivalStation.value}`
});

onBeforeMount(() => {
    store.setScheduleId(props.scheduleId);
    store.setPage(1);
    store.refreshGrid();
});
</script>

<style scoped>

</style>