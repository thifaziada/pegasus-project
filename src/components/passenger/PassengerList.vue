<template>
    <base-card :doubleColumn="true">
        <div class="left">
            <base-row>
                <span class="label">Username</span>
                <span class="value">{{ username }}</span>
            </base-row>
            <base-row>
                <span class="label">Full Name</span>
                <span class="value">{{ fullName }}</span>
            </base-row>
            <base-row>
                <span class="label">Gender</span>
                <span class="value">{{ fullGender }}</span>
            </base-row>
        </div>
        <div class="right">
            <base-row>
                <span class="label">Birth Date</span>
                <span class="value">{{ formattedBirthDate }}</span>
            </base-row>
            <base-row>
                <span class="label">ID Number</span>
                <span class="value">{{ idNumber }}</span>
            </base-row>
            <base-row>
                <span class="label">Address</span>
                <span class="value">{{ address }}</span>
            </base-row>
            <div class="button-container">
                <base-button :isLink="true" :link="`/passengers/form/${username}`">
                    <i class="fas fa-edit"></i>
                    <span>Update</span>
                </base-button>
                <base-button :isLink="true" :link="`/passengers/delete/${username}`">
                    <i class="fas fa-trash"></i>
                    <span>Remove</span>
                </base-button>
                <base-button :isLink="true" :link="`/boarding/${username}`">
                    <i class="fas fa-train"></i>
                    <span>Board</span>
                </base-button>
            </div>
        </div>
    </base-card>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps(['username', 'firstName', 'lastName', 'gender', 'birthDate','idNumber', 'address']);

const fullName = computed(() => {
    return `${props.firstName} ${props.lastName}`
})

const formattedBirthDate = computed(() => {
    return Intl.DateTimeFormat('en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(props.birthDate));
})

const fullGender = computed(()=>{
    if (props.gender === 'M'){
        return 'Male'
    } else {
        return 'Female'
    }
})
</script>

<style scoped>

</style>