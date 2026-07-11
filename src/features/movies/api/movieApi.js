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
