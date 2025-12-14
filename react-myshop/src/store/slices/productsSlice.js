import { createSlice } from "@reduxjs/toolkit";
import { fetchProductsThunk, deleteProductThunk, addProductThunk, saveProductThunk } from "../thunks/productsThunks";

const initialState = {
    products: [],
    loading: false,
    error: null,
    productToEdit: null,
    addingProduct: false,
}; 

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        openEditModal: (state, action) => {
            state.productToEdit = action.payload;
        },
        closeEditModal: (state) => {
            state.productToEdit = null;
        },
        openAddModal: (state) => {
            state.addingProduct = true;
        },
        closeAddModal: (state) => {
            state.addingProduct = false;
        },  
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProductsThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductsThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(fetchProductsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            .addCase(deleteProductThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteProductThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.products = state.products.filter(p => p.id !== action.payload.id);
            })
            .addCase(deleteProductThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            .addCase(addProductThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addProductThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.products.push(action.payload); 
            })
            .addCase(addProductThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            .addCase(saveProductThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(saveProductThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.products = state.products.map(p =>
                    p.id === action.payload.id ? action.payload : p
                );
            })
            .addCase(saveProductThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
    }
});

export const { openEditModal, closeEditModal, openAddModal, closeAddModal } = productsSlice.actions;
export default productsSlice.reducer;