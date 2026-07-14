import { cleanParams, cleanSort } from "../../../utils/apiUtils";
import api from "../../../utils/axios";

export const getAllProductionCompanies = async ({ filters = {}, sorts = [] } = {}) => {
    const finalParams = cleanParams(filters);
    const cleanedSort = cleanSort(sorts);

    if (cleanedSort) {
        finalParams.append("_sort", cleanedSort);
    }

    const res = await api.get("/productionCompanies", { params: finalParams });
    return res.data;
};

export const getProductionCompanyById = async (id) => {
    const res = await api.get(`/productionCompanies/${id}`);
    return res.data;
};

export const createProductionCompany = async (companyData) => {
    const res = await api.post("/productionCompanies", companyData);
    return res.data;
};

export const updateProductionCompany = async (id, companyData) => {
    const res = await api.put(`/productionCompanies/${id}`, companyData);
    return res.data;
};

export const deleteProductionCompany = async (id) => {
    const res = await api.delete(`/productionCompanies/${id}`);
    return res.data;
};
