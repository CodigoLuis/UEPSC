import axios from 'axios';

const clienteUptosAxios = axios.create({
    baseURL : 'https://www.uptos.edu.ve/sice/api/public/data'
});

export default clienteUptosAxios;