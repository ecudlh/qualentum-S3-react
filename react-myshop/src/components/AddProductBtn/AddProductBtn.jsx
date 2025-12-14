import './AddProductBtn.css';
import { useDispatch } from "react-redux";
import { openAddModal } from '../../store/slices/productsSlice';

export default function AddProductButton() {
    const dispatch = useDispatch();

    return (
        <button className="add-product-btn" onClick={() => dispatch(openAddModal())}>Agregar producto</button>
    );
}
