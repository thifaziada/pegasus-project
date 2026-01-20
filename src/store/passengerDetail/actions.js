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
    setTrainClassDropdown(payload) {
        this.trainClassDropdown = !payload ? [] : payload;
    },
    async getTrainClassDropdown(){
        const response = await axios.get('/trainClass');
        this.setTrainClassDropdown(response.data);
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
    setUsername(username){
        this.username = username;
    },
    setPassengerInfo(payload){
        this.passengerInfo = !payload ? {} : payload;
    },
    async getPassengerInfo(passengerId){
        const response = await axios.get(`passenger/one/${passengerId}`);
        const {username, firstName, lastName} = response.data
        this.setPassengerInfo({username, firstName, lastName});
    },
    async refreshGrid(username = this.username){
        Swal.fire({
            title: 'Loading...',
            text: 'Please wait while we process the data.',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });
        await this.getPassengerInfo(username);

        const response = await axios.get(
            `/schedule/boarding/${username}?page=${this.page}&classCode=${this.classCode}
            &trainName=${this.trainName}&departureStation=${this.departureStation}&departureTime=${this.departureTime}`
        );
        await this.getTrainClassDropdown();

        const {content, totalPages} = response.data;
        Swal.close();
        this.setGrid(content);
        this.setTotalPages(totalPages);
    },
    async assignPassenger(username, scheduleId){
        Swal.fire({
            title: 'Loading...',
            text: 'Please wait while we update the data.',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });
        const response = await axios.post(`/board?scheduleId=${scheduleId}&username=${username}`)
        .then(response => {
            Swal.close();
            this.refreshGrid();
            return response;
        });
        Swal.close();
        return response;
    }
}