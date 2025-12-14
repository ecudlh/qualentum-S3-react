import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProductsApi, deleteProductApi, addProductApi, saveProductApi} from '../../api/productsApi';

export const fetchProductsThunk = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        return await fetchProductsApi();
    }
);

export const deleteProductThunk = createAsyncThunk(
    "products/deleteProduct",
    async (id) => {
        return await deleteProductApi(id);
    }
);

export const addProductThunk = createAsyncThunk(
    "products/addProduct",
    async (product) => {
        return await addProductApi(product);
    }
);

export const saveProductThunk = createAsyncThunk(
    "products/saveProduct",
    async (product) => {
        await saveProductApi(product.id, product);
        return product;
    }
);