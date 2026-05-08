import axios from 'axios';

const API_URL = "http://localhost:8080/api/v1/estudiante";

const getEstudiantes = (page = 0, size = 10) => {
    return axios.get(`${API_URL}?page=${page}&size=${size}`);
};

const createEstudiante = (estudiante) => {
    return axios.post(API_URL, estudiante);
};

const getEstudianteById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

const updateEstudiante = (id, estudiante) => {
    return axios.put(`${API_URL}/${id}`, estudiante);
};

const deleteEstudiante = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

// Exportamos un objeto con todas las funciones
export default {
    getEstudiantes,
    createEstudiante,
    getEstudianteById,
    updateEstudiante,
    deleteEstudiante
};