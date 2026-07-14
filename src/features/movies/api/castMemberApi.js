import { cleanParams, cleanSort } from "../../../utils/apiUtils";
import api from "../../../utils/axios";

export const getAllCastMembers = async ({ filters = {}, sorts = [] } = {}) => {
    const finalParams = cleanParams(filters);
    const cleanedSort = cleanSort(sorts);

    if (cleanedSort) {
        finalParams.append("_sort", cleanedSort);
    }

    const res = await api.get("/castMembers", { params: finalParams });
    return res.data;
};

export const getCastMemberById = async (id) => {
    const res = await api.get(`/castMembers/${id}`);
    return res.data;
};

export const createCastMember = async (castMemberData) => {
    const res = await api.post("/castMembers", castMemberData);
    return res.data;
};

export const updateCastMember = async (id, castMemberData) => {
    const res = await api.put(`/castMembers/${id}`, castMemberData);
    return res.data;
};

export const deleteCastMember = async (id) => {
    const res = await api.delete(`/castMembers/${id}`);
    return res.data;
};
