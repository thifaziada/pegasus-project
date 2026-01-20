import actions from './actions.js';
import {defineStore} from 'pinia';

const useStore = defineStore('scheduleDetailStore', {
    state(){
        return{
            grid: [],
            page: 1,
            totalPages: null,
            scheduleId: null,
            trainName:null,
            arrivalStation:null
        }
    },
    actions
});

export default useStore;