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
    async refreshGrid(){
        Swal.fire({
            title:'Loading data...',
            text:'Please wait while we process the data.',
            allowOutsideClick:false, 
            didOpen:() => {
                Swal.showLoading();
            }
        });
        const response = await axios.get(`/train?name=${this.name}&page=${this.page}`);
        Swal.close();
        const grid = response.data.content;
        const totalPages = response.data.totalPages;
        this.setGrid(grid);
        this.setTotalPages(totalPages);
    },
    async findOne(code){
        const response = await axios.get(`/train/one/${code}`);
        return response.data;
    },
    async upsert({payload, keyName}){
        let method = 'post';
        if(payload[keyName]){
            method = 'put'
        };
        Swal.fire({
            title:'Awaiting for update...',
            text:'Please wait while we process the data.',
            allowOutsideClick:false,
            didOpen:() => {
                Swal.showLoading();
            }
        });
        const response = await axios[method]('/train', payload)
            .then(response => {
                Swal.close();
                return response;
            }).catch(error => {
                console.log(error);
                return error;
            });
        return response;
    },
    async delete(code){
        Swal.fire({
            title:'Removing data...',
            text:'Please wait while we remove the selected data.',
            allowOutsideClick:false, 
            didOpen:() => {
                Swal.showLoading();
            }
        });
        const response = await axios.delete(`/train/${code}`);
        Swal.close();
        
        return response;
    },
    async getTrainClass(code){
        const response = await axios.get(`/trainClass/${code}`);
        return response.data;
    }

}