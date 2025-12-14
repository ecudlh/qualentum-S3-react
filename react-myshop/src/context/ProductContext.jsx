import { createContext, useState, useEffect } from 'react';
import { fetchProductsApi, deleteProductApi, addProductApi, saveProductApi} from '../api/productsApi';

export const ProductContext = createContext();

export function ProductProvider({ children }) {
    const [products, setProducts] = useState([]);
    const [productToEdit, setProductToEdit] = useState(null);
    const [addingProduct, setAddingProduct] = useState(false);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchProductsApi();
            setProducts(data);
        } catch (err) {
            console.error("loadProducts:", err);
            setError("No se pudieron cargar los productos");
        } finally {
            setLoading(false);
        }
    };

    // Delete product
    const deleteProduct = async (id) => {
        try {
            await deleteProductApi(id);
            setProducts(prev => prev.filter(p => p.id !== id));
        } catch (err) {
            console.error(err);
            setError("No se pudo eliminar el producto");
        }
    };

    const openEditModal = (product) => {
        setProductToEdit(product);  
    };

    const closeEditModal = () => {
        setProductToEdit(null);
    };

    // Save product
    const saveProduct = async (id, product) => {
        try {
            const updatedProduct = await saveProductApi(product.id, product);
            setProducts(prev =>
                prev.map(p => p.id === updatedProduct.id ? updatedProduct : p)
            );
            setProductToEdit(null);
        } catch (err) {
            console.error(err);
            setError("No se pudo actualizar el producto");
        }
    };

    const openAddModal = () => {
        setAddingProduct(true);
    };

    const closeAddModal = () => {
        setAddingProduct(false);
    };

    // Add product
    const addProduct = async (product) => {
        try {
            setAddingProduct(true);
            const createdProduct = await addProductApi(product);
            setProducts(prev => [...prev, createdProduct]);
        } catch (err) {
            console.error(err);
            setError("No se pudo agregar el producto");
        } finally {
            setAddingProduct(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <ProductContext.Provider 
            value={{ 
                products, 
                deleteProduct, 
                openEditModal, 
                closeEditModal, 
                saveProduct, 
                productToEdit, 
                openAddModal, 
                closeAddModal, 
                addProduct, 
                addingProduct,
                loading,
                error 
            }}>
            {children}
        </ProductContext.Provider>
    );
}