import { cleanParams, cleanSort } from "../../../utils/apiUtils";
import api from "../../../utils/axios";

export const getAllMovieCasts = async ({ filters = {}, sorts = [] } = {}) => {
    const finalParams = cleanParams(filters);
    const cleanedSort = cleanSort(sorts);

    if (cleanedSort) {
        finalParams.append("_sort", cleanedSort);
    }

    const res = await api.get("/movieCast", { params: finalParams });
    return res.data;
};

export const getMovieCastById = async (id) => {
    const res = await api.get(`/movieCast/${id}`);
    return res.data;
};

export const createMovieCast = async (movieCastData) => {
    const res = await api.post("/movieCast", movieCastData);
    return res.data;
};

export const updateMovieCast = async (id, movieCastData) => {
    const res = await api.put(`/movieCast/${id}`, movieCastData);
    return res.data;
};

export const deleteMovieCast = async (id) => {
    const res = await api.delete(`/movieCast/${id}`);
    return res.data;
};
