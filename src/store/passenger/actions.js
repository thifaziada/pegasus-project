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
        const response = await axios.get(`/passenger?firstName=${this.firstName}&lastName=${this.lastName}&page=${this.page}`);
        Swal.close();
        const grid = response.data.content;
        const {totalPages} = response.data;
        this.setGrid(grid);
        this.setTotalPages(totalPages);
    },
    async findOne(username){
        const response = await axios.get(`/passenger/one/${username}`);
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
        const response = await axios[method]('/passenger', payload)
            .then(response => {
                Swal.close();
                return response;
            }).catch(error => {
                console.log(error);
                return error;
            });
        return response;
    },
    async delete(username){
        Swal.fire({
            title:'Removing data...',
            text:'Please wait while we remove the selected data.',
            allowOutsideClick:false, 
            didOpen:() => {
                Swal.showLoading();
            }
        });
        const response = await axios.delete(`/passenger/${username}`);
        Swal.close();
        
        return response;
    },

}