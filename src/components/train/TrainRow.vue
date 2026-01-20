<template>
    <tr>
        <td>
            <base-button :isLink="true" :link="`/trains/form/${code}`">Update</base-button>
            <base-button :isLink="true" :link="`/trains/delete/${code}`">Remove</base-button>
        </td>
        <td>{{ code }}</td>
        <td>{{ name }}</td>
        <td>{{ maxPassenger }}</td>
        <td>{{ description }}</td>
    </tr>
</template>

<script setup>
defineProps(['code', 'name', 'maxPassenger', 'description']);
</script>

<style scoped>

</style>