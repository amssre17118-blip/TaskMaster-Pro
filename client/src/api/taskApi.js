import axios from "axios";

const API_URL = "https://taskmaster-pro-kz6x.onrender.com/api/tasks";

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