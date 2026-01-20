import actions from './actions.js';
import {defineStore} from 'pinia';

const useStore = defineStore('passengerDetailStore', {
    state(){
        return{
            grid: [],
            page: 1,
            totalPages: null,
            username: null,
            classCode:'ALL',
            trainName:'',
            departureStation:'',
            departureTime:'',
            passengerInfo:{},
            trainClassDropdown:[]
        }
    },
    actions
});

export default useStore;