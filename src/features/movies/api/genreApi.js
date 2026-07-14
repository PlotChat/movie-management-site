import { cleanParams, cleanSort } from "../../../utils/apiUtils";
import api from "../../../utils/axios";

export const getAllGenres = async ({ filters = {}, sorts = [] } = {}) => {
    const finalParams = cleanParams(filters);
    const cleanedSort = cleanSort(sorts);

    if (cleanedSort) {
        finalParams.append("_sort", cleanedSort);
    }

    const res = await api.get("/genres", { params: finalParams });
    return res.data;
};

export const getGenreById = async (id) => {
    const res = await api.get(`/genres/${id}`);
    return res.data;
};

export const createGenre = async (genreData) => {
    const res = await api.post("/genres", genreData);
    return res.data;
};

export const updateGenre = async (id, genreData) => {
    const res = await api.put(`/genres/${id}`, genreData);
    return res.data;
};

export const deleteGenre = async (id) => {
    const res = await api.delete(`/genres/${id}`);
    return res.data;
};
