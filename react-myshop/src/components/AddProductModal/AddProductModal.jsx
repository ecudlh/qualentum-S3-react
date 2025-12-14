import '../EditProductModal/EditProductModal.css';
import { useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeAddModal} from '../../store/slices/productsSlice';
import { addProductThunk } from '../../store/thunks/productsThunks';

export default function AddProductModal() {
    const dispatch = useDispatch();
    const addingProduct = useSelector(state => state.products.addingProduct);

    const [form, setForm] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        imageUrl: ""
    });

    if (!addingProduct) return null;

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = () => {
        if (!form.title || !form.price) {
            alert("Completa título y precio");
            return;
        }
        dispatch(addProductThunk(form));
        setForm({ title: "", price: "", description: "", category: "", imageUrl: "" });
        dispatch(closeAddModal());
    };

    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Agregar producto</h2>
                <input name="title" placeholder="Título" value={form.title} onChange={handleChange} />
                <input name="price" placeholder="Precio" value={form.price} onChange={handleChange} />
                <textarea name="description" placeholder="Descripción" value={form.description} onChange={handleChange} />
                <input name="category" placeholder="Categoría" value={form.category} onChange={handleChange} />
                <input name="imageUrl" placeholder="URL imagen" value={form.imageUrl} onChange={handleChange} />
                <button className="save-btn" onClick={handleSubmit}>Guardar</button>
                <button className="cancel-btn" onClick={() => dispatch(closeAddModal())}>Cancelar</button>
            </div>
        </div>
    );
}