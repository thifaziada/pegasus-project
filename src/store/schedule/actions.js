import axios from "axios";
import Swal from "sweetalert2";

export default {
    setGrid(grid){
        this.grid = !grid ? [] : grid;
    },
    setPage(page){
        this.page = !page ? 1 : page;
    },
    setTotalPages(totalPages){
        this.totalPages = !totalPages ? null : totalPages;
    },
    setTrainStationDropdown(payload){
        this.trainStationDropdown = !payload ? [] : payload;
    },
    setTrainNameDropdown(payload) {
        this.trainNameDropdown = !payload ? [] : payload;
    },
    setTrainClassDropdown(payload) {
        this.trainClassDropdown = !payload ? [] : payload;
    },
    async getTrainClassDropdown(){
        const response = await axios.get('/trainClass');
        this.setTrainClassDropdown(response.data);
    },
    async getTrainNameDropdown(){
        const response = await axios.get('/train/dropdown');
        this.setTrainNameDropdown(response.data);
    },
    async getTrainStationDropdown(){
        const response = await axios.get('/trainStation');
        this.setTrainStationDropdown(response.data);
    },
    async getTrainInfo(trainCode){
        const response = await axios.get(`/train/one/${trainCode}`);
        return response.data;
    },
    async getTrainClass(trainClassCode){
        const response = await axios.get(`/trainClass/${trainClassCode}`);
        return response.data;
    },
    async getStation(stationId){
        const response = await axios.get(`/trainStation/${stationId}`);
        return response.data;
    },
    async getSchedulePassenger(scheduleId){
        const response = await axios.get(`/passenger/onBoard/${scheduleId}`);
        return response.data;
    },
    async refreshGrid(){
        Swal.fire({
            title:'Loading data...',
            text:'Please wait while we process the data.',
            allowOutsideClick:false,
            didOpen:() => {
                Swal.showLoading();
            }
        });
        const response = await axios.get(`/schedule?classCode=${this.classCode}&page=${this.page}&trainName=${this.trainName}&departureStation=${this.departureStation}&departureTime=${this.departureTime}`);
        await this.getTrainClassDropdown();
        const {content, totalPages} = response.data;
        Swal.close();
        this.setGrid(content);
        this.setTotalPages(totalPages);
    },
    async findOne(id){
        const response = await axios.get(`/schedule/one/${id}`);
        return response.data;
    },
    async upsert({payload, keyName}){
        let method = 'post'
        if(payload[keyName]){
            method = 'put'
        }
        Swal.fire({
            title:'Awaiting for update...',
            text:'Please wait while we process the data.',
            allowOutsideClick:false, 
            didOpen:() => {
                Swal.showLoading();
            }
        });
        const response = await axios[method]('/schedule', payload).then( response => {
            Swal.close();
            this.refreshGrid();
            return response;
        }).catch(error => {
            console.log(error);
            return error;
        });
        return response;
    },
    async delete(id){
        Swal.fire({
            title:'Removing data...',
            text:'Please wait while we remove the selected data.',
            allowOutsideClick:false, 
            didOpen:() => {
                Swal.showLoading();
            }
        });
        const response = await axios.delete(`/schedule/${id}`);
        Swal.close();
        
        return response;
    },
}