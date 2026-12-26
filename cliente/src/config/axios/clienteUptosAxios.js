import axios from 'axios';

/*
 * Cliente para la API de apoyo académico (periodos, planes, secciones y estudiantes).
 * Apunta a la API simulada local (apiPrueba) por defecto. Si se configura
 * REACT_APP_UPTOS_API_URL, se usa esa dirección; no se incluyen rutas reales
 * de la universidad en el repositorio.
 */
const clienteUptosAxios = axios.create({
    baseURL: process.env.REACT_APP_UPTOS_API_URL || 'http://localhost:8520'
});

export default clienteUptosAxios;
