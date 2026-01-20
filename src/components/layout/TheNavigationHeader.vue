<template>
    <nav class="navigation base-card">
        <base-logo></base-logo>
        <div>
            <base-button :isLink="true" :link="'/schedules'" :class="{'activated-base-button': isSchedulesActive}">Schedules</base-button>
            <base-button :isLink="true" :link="'/passengers'" :class="{'activated-base-button': isPassengersActive}">Passenger</base-button>
            <base-button :isLink="true" :link="'/trains'" :class="{'activated-base-button': isTrainsActive}">Trains</base-button>
        </div>
    </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const isSchedulesActive = computed(() => {
    return route.path.startsWith('/schedules') || route.path.startsWith('/passengerOnBoard');
})
const isPassengersActive = computed(() => {
    return route.path.startsWith('/passengers') || route.path.startsWith('/boarding');;
})
const isTrainsActive = computed(() => {
    return route.path.startsWith('/trains');
})
</script>

<style scoped>
.navigation {
    width: 65%;
    margin: 20px auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.base-card {
    box-shadow: rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;
    background-color: white;
    box-sizing: border-box;
    padding: 15px;
    border-radius: 8px;
}
@media screen and (max-width: 1300px) {
    .navigation {
        width: 90%;
        margin: 10px auto;
    }
}
@media screen and (max-width: 1024px) {
    .navigation {
        width: 100%;
        margin-top: 0;
        border-bottom: solid 1px #bdc3c7;
    }
}
@media screen and (max-width: 1024px) {
    .base-card {
        box-shadow: none;
        border-radius: 0;
    }
}
@media screen and (max-width: 840px) {
    .navigation {
        flex-direction: column;
        row-gap: 10px;
    }
}
</style>