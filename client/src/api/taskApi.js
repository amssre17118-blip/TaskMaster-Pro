import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

export const getTasks = () => {
    return axios.get(API_URL);
};

export const createTask = (task) => {
    return axios.post(API_URL, task);
};
export const deleteTask = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};
export const updateTask = (id, data) => {
    return axios.put(`${API_URL}/${id}`, data);
};