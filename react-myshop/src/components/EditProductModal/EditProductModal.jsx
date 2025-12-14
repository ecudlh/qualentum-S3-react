import './EditProductModal.css';
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { saveProductThunk } from '../../store/thunks/productsThunks';
import { closeEditModal } from '../../store/slices/productsSlice';

export default function EditProductModal() {
    const dispatch = useDispatch();
    const productToEdit = useSelector(state => state.products.productToEdit);

    const [form, setForm] = useState(null);

    useEffect(() => {
        if (productToEdit) {
            setForm(productToEdit); 
        }
    }, [productToEdit]);

    if (!productToEdit) return null; 

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = () => {
        dispatch(saveProductThunk(form));
        dispatch(closeEditModal());
    };

    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Editar producto</h2>
                <input name="title" value={form?.title || ""} onChange={handleChange} />
                <input name="price" value={form?.price || ""} onChange={handleChange} />
                <textarea name="description" value={form?.description || ""} onChange={handleChange} />
                <button className="modal-btn save-btn" onClick={handleSubmit}>Guardar cambios</button>
                <button className="modal-btn cancel-btn" onClick={() => dispatch(closeEditModal())}>Cancelar</button>
            </div>
        </div>
    );
}
