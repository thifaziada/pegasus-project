<template>
    <base-dialog :title="'Delete Passenger from Schedule'" :closeDialog="closeDialog">
        <p>Are you sure you want to delete this passenger from this schedule? </p>
        <div class="form-button-container">
            <base-button type="button" :event="deleteSelected">
                <i class="fas fa-trash"></i>
                <span>Remove</span>
            </base-button>
            <base-button type="button" :event="closeDialog">
                <i class="fas fa-times"></i>
                <span>Cancel</span>
            </base-button>
        </div>
    </base-dialog>
</template>

<script setup>
import { useRouter } from 'vue-router';
import useStore from '../../store/scheduleDetail/scheduleDetail-store';

const router = useRouter();
const store = useStore();

const props = defineProps(['username', 'scheduleId']);
const closeDialog = () => router.push(`/passengerOnBoard/${props.scheduleId}`);

const deleteSelected = async () => {
    const response = await store.delete(props.scheduleId, props.username);
    if(response.status === 200){
        store.refreshGrid();
        closeDialog();
    } 
}
</script>

<style scoped>

</style>