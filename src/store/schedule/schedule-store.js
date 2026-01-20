import { defineStore } from "pinia";
import actions from "./actions"

const useStore = defineStore('scheduleStore', {
    state(){
        return{
            grid:[],
            page:1,
            totalPages:null,
            departureTime:'', 
            trainName:'',
            departureStation:'',
            classCode:'ALL',
            trainClassDropdown:[],
            trainNameDropdown:[],
            trainStationDropdown:[],
        }
    },
    actions
});
export default useStore;