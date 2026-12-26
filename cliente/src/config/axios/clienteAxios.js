import axios from 'axios';

const clienteAxios = axios.create({
    baseURL : process.env.REACT_APP_BACK_API_URL || 'http://localhost:9633/api'
});

export default clienteAxios;