<template>
    <base-dialog :title="'Delete Passenger'" :closeDialog="closeDialog">
        <p>Are you sure you want to delete this passenger? All this passenger's schedules will also be removed.</p>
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
import useStore from '../../store/passenger/passenger-store';

const router = useRouter();
const store = useStore();

const props = defineProps(['username']);
const closeDialog = () => router.push('/passengers');

const deleteSelected = async () => {
    const {data, status} = await store.delete(props.username);
    if(status === 204){
        store.refreshGrid();
        closeDialog();
    } else if (status === 409){
        router.push({
            name:'passengerConflict',
            params: {
                message:data,
                closeLink:'/passengers'
            }
        });
    }
}
</script>

<style scoped>

</style>