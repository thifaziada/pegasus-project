import axios from "axios";
import Swal from 'sweetalert2';

export default{
    setGrid(payload){
        this.grid = (!payload) ? [] : payload;
    },
    setPage(payload){
        this.page = (!payload) ? 1 : payload;
    },
    setTotalPages(payload){
        this.totalPages = (!payload) ? 0 : payload;
    },
    setScheduleId(id){
        this.scheduleId = id;
    },
    setTrainName(payload){
        this.trainName = (!payload) ? '' : payload;
    },
    setArrivalStation(payload){
        this.arrivalStation = (!payload) ? '' : payload;
    },
    async getTrainNameAndArrivalStation(schedule){
        const [trainResponse, stationResponse] = await Promise.all([
            axios.get(`/train/one/${schedule.trainCode}`),
            axios.get(`/trainStation/${schedule.arrivalStationId}`)
        ])
        this.setTrainName(trainResponse.data.name);
        this.setArrivalStation(stationResponse.data.name);
    },
    async refreshGrid(id = this.scheduleId){
        Swal.fire({
            title: 'Loading...',
            text: 'Please wait while we process the data.',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });
        const scheduleResponse = await axios.get(`/schedule/one/${id}`)
        const schedule = scheduleResponse.data;

        await this.getTrainNameAndArrivalStation(schedule);

        const response = await axios.get(`/passenger/onBoard/${id}?page=${this.page}`);
        Swal.close();
        const grid = response.data.content;
        const totalPages = response.data.totalPages;
        this.setGrid(grid);
        this.setTotalPages(totalPages);
    },
    async findOne(id){
        const response = await axios.get(`/schedule/${id}`);
        return response.data;
    },
    async delete(scheduleId, username){
        Swal.fire({
            title: 'Loading...',
            text: 'Please wait while we update the data.',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });
        const response = await axios.delete(`/board?scheduleId=${scheduleId}&username=${username}`).then(response => {
            Swal.close();
            this.refreshGrid();
            return response;
        });
        Swal.close();
        return response;
    },
}