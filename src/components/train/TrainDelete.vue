<template>
    <base-dialog :title="'Delete Train'" :closeDialog="closeDialog">
        <p>Are you sure you want to delete this train? You can't delete this train while there is one or more schedule is exist for this train.</p>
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
import useStore from '../../store/train/train-store';

const router = useRouter();
const store = useStore();

const props = defineProps(['code']);
const closeDialog = () => router.push('/trains');

const deleteSelected = async () => {
    const {data, status} = await store.delete(props.code);
    if(status === 204){
        store.refreshGrid();
        closeDialog();
    } else if (status === 409){
        router.push({
            name:'trainConflict',
            params: {
                message:data,
                closeLink:'/trains'
            }
        });
    }
}
</script>

<style scoped>

</style>