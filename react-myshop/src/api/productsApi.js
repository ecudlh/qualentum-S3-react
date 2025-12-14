import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

export const fetchProductsApi = async () => {
    try {
        const res = await axios.get(API_URL);
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const deleteProductApi = async (id) => {
    try {
        const res = await axios.delete(`${API_URL}/${id}`);
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const addProductApi = async (product) => {
    try {
        const res = await axios.post(API_URL, product);
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const saveProductApi = async (id, product) => {
    try {
        const res = await axios.put(`${API_URL}/${id}`, product);
        console.log("updatedProduct:", res, product);
        return res.data;
    } catch (error) {
        throw error;
    }
};