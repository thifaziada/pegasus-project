<template>
    <div class="trains">
        <base-button :isLink="true" :link="'/trains/form'" :event="()=>{}">
            <i class="fas fa-plus"></i>
            <span>Insert New</span>
        </base-button>
        <base-card>
            <div class="filter-container">
                <h2>Filter By</h2>
                <base-row>
                    <div class="label">Name</div>
                    <div class="value">
                        <base-text-search @input="searchBy($event, 'name')"
                            :value="name">
                        </base-text-search>
                    </div>
                </base-row>
            </div>
        </base-card>
        <base-card>
            <base-table :headers="['Action', 'Code', 'Name', 'Max Passenger', 'Description']">
                <train-row v-for="row in grid"
                    :key="row.code"
                    :code="row.code"
                    :name="row.name"
                    :maxPassenger="row.maxPassengers"
                    :description="row.description">
                </train-row>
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
import { onBeforeMount } from 'vue';
import useStore from '../../store/train/train-store';
import { storeToRefs } from 'pinia';
import useDataPage from '../../hooks/data-page';
import TrainRow from './TrainRow.vue';

const store = useStore();
const {grid, page, totalPages, name} = storeToRefs(store);
const {selectPage, firstPage, lastPage, searchBy} = useDataPage(store);

onBeforeMount(() => store.refreshGrid());
</script>

<style scoped>

</style>