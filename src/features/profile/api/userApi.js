import { cleanParams, cleanSort } from "../../../utils/apiUtils";
import api from "../../../utils/axios";

export const getAllUsers = async ({ filters = {}, sorts = [] } = {}) => {
    const finalParams = cleanParams(filters);
    const cleanedSort = cleanSort(sorts);

    if (cleanedSort) {
        finalParams.append("_sort", cleanedSort);
    }

    const res = await api.get("/users", { params: finalParams });
    return res.data;
};

export const getUserById = async (id) => {
    const res = await api.get(`/users/${id}`);
    return res.data;
};

export const createUser = async (userData) => {
    const res = await api.post("/users", userData);
    return res.data;
};

export const updateUser = async (id, userData) => {
    const res = await api.put(`/users/${id}`, userData);
    return res.data;
};

export const deleteUser = async (id) => {
    const res = await api.delete(`/users/${id}`);
    return res.data;
};
