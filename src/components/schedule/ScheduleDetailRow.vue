<template>
    <tr>
        <td>
            <base-button :isLink="true" :link="`/passengerOnBoard/${scheduleId}/delete/${username}`">Remove</base-button>
        </td>
        <td>{{username}}</td>
        <td>{{ fullName }}</td>
    </tr>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps(['username', 'firstName', 'lastName', 'scheduleId']);

const fullName = computed(() => `${props.firstName} ${props.lastName}`)
</script>

<style scoped>

</style>