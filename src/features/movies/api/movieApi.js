import { cleanParams, cleanSort } from "../../../utils/apiUtils";
import api from "../../../utils/axios";

export const getAllMovies = async ({ filters = {}, sorts = [] } = {}) => {
    const finalParams = cleanParams(filters);
    
    const cleanedSort = cleanSort(sorts);

    if (cleanedSort) {
        finalParams.append("_sort", cleanedSort);
    }

    const res = await api.get("/movies", { params: finalParams });
    
    return res.data;
};

export const getMovieById = async (id) => {
    const res = await api.get(`/movies/${id}`);
    return res.data;
};

export const createMovie = async (movieData) => {
    const res = await api.post("/movies", movieData);
    return res.data;
};

export const updateMovie = async (id, movieData) => {
    const res = await api.put(`/movies/${id}`, movieData);
    return res.data;
};

export const deleteMovie = async (id) => {
    const res = await api.delete(`/movies/${id}`);
    return res.data;
};
