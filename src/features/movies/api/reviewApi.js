import { cleanParams, cleanSort } from "../../../utils/apiUtils";
import api from "../../../utils/axios";

export const getAllReviews = async ({ filters = {}, sorts = [] } = {}) => {
    const finalParams = cleanParams(filters);
    const cleanedSort = cleanSort(sorts);

    if (cleanedSort) {
        finalParams.append("_sort", cleanedSort);
    }

    const res = await api.get("/reviews", { params: finalParams });
    return res.data;
};

export const getReviewById = async (id) => {
    const res = await api.get(`/reviews/${id}`);
    return res.data;
};

export const createReview = async (reviewData) => {
    const res = await api.post("/reviews", reviewData);
    return res.data;
};

export const updateReview = async (id, reviewData) => {
    const res = await api.put(`/reviews/${id}`, reviewData);
    return res.data;
};

export const deleteReview = async (id) => {
    const res = await api.delete(`/reviews/${id}`);
    return res.data;
};
