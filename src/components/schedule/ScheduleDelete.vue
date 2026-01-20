<template>
    <base-dialog :title="'Delete Schedule'" :closeDialog="closeDialog">
        <p>Are you sure you want to delete this schedule? All this schedule's passengers will also be removed.</p>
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
import useStore from '../../store/schedule/schedule-store';

const router = useRouter();
const store = useStore();

const props = defineProps(['id']);
const closeDialog = () => router.push('/schedules');

const deleteSelected = async () => {
    const {data, status} = await store.delete(props.id);
    debugger;
    if(status === 204){
        store.refreshGrid();
        closeDialog();
    } else if (status === 409){
        router.push({
            name:'scheduleConflict',
            params: {
                message:data,
                closeLink:'/schedules'
            }
        });
    }
}
</script>

<style scoped>

</style>