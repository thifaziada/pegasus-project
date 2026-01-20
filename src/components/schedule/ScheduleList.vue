<template>
    <base-card :doubleColumn="true">
        <div class="left">
            <base-row>
                <span class="label">Train</span>
                <span class="value">{{ trainName }}</span>
            </base-row>
            <base-row>
                <span class="label">Class</span>
                <span class="value">{{ className }}</span>
            </base-row>
            <base-row>
                <span class="label">Passengers</span>
                <span class="value">{{passengers}}</span>
            </base-row>
            <base-row>
                <span class="label">Cost</span>
                <span class="value">{{formattedCost}}</span>
            </base-row>
        </div>
        <div class="right">
            <base-row>
                <span class="label">Dept. Station</span>
                <span class="value">{{departureStation}}</span>
            </base-row>
            <base-row>
                <span class="label">Dept. Time</span>
                <span class="value">{{ formattedDepartureTime }}</span>
            </base-row>
            <base-row>
                <span class="label">Arr. Station</span>
                <span class="value">{{ arrivalStation }}</span>
            </base-row>
            <base-row>
                <span class="label">Arr. Time</span>
                <span class="value">{{ formattedArrivalTime }}</span>
            </base-row>
            <div class="button-container">
                <base-button :isLink="true" :link="`/schedules/form/${id}`">
                    <i class="fas fa-edit"></i>
                    <span>Update</span>
                </base-button>
                <base-button :isLink="true" :link="`/schedules/delete/${id}`">
                    <i class="fas fa-trash"></i>
                    <span>Remove</span>
                </base-button>
                <base-button :isLink="true" :link="`/passengerOnBoard/${id}`">
                    <i class="fas fa-users"></i>
                    <span>Passengers</span>
                </base-button>
            </div>
        </div>
    </base-card>
</template>

<script setup>
import { computed, onBeforeMount, ref } from 'vue';
import useStore from '../../store/schedule/schedule-store';

const props = defineProps(['id', 'trainCode', 'trainClassCode', 'departureStationId', 'arrivalStationId', 'departureTime', 'duration', 'cost']);
const store = useStore();

const passengers = computed(()=>{
    return `${totalPassengers.value}/${maxPassengers.value}`
});

const formattedCost = computed(()=>{
    return new Intl.NumberFormat('id-ID',{
        style:'currency',
        currency:'IDR'
    }).format(props.cost);
})

const formattedDepartureTime = computed(() => {
    const dateString = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month:'long',
        day:'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    }).format(new Date(props.departureTime));
    return dateString.replace('pukul', '-').replace('.', ':')
});

const formattedArrivalTime = computed(() => {
    const departureTime = new Date(props.departureTime);
    const durationMs = props.duration * 60000;
    const arrivalTime = new Date(departureTime.getTime() + durationMs);
    const dateString = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month:'long',
        day:'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    }).format(arrivalTime);

    return dateString
        .replace('pukul', '-')
        .replace('.', ':');
});

const trainName = ref('');
const maxPassengers = ref('');
const className = ref('');
const departureStation = ref('');
const arrivalStation = ref('');
const totalPassengers = ref('');

onBeforeMount(async() => {
    const trainInfo = await store.getTrainInfo(props.trainCode);
    trainName.value = trainInfo.name;
    maxPassengers.value = trainInfo.maxPassengers;
    
    const classResponse = await store.getTrainClass(props.trainClassCode);
    className.value = classResponse.name;

    const departureReponse = await store.getStation(props.departureStationId);
    departureStation.value = departureReponse.name;

    const arrivalReponse = await store.getStation(props.arrivalStationId);
    arrivalStation.value = arrivalReponse.name;
    
    const passengersResponse = await store.getSchedulePassenger(props.id);
    totalPassengers.value = passengersResponse.totalElements;
});
</script>

<style scoped>

</style>