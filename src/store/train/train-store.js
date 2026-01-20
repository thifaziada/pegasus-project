import { defineStore } from "pinia";
import actions from "./actions";

const useTrainStore = defineStore('trainStore', {
    state(){
        return{
            grid:[],
            page:1,
            totalPages:null,
            name:''
        }
    },
    actions
})

export default useTrainStore;