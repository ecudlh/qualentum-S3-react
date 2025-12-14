import './Card.css'

import { useNavigate } from "react-router-dom";
import { useContext} from 'react';
import { LoginContext } from '../../context/LoginContext';
import { useDispatch } from "react-redux";
import { deleteProductThunk } from '../../store/thunks/productsThunks';
import { openEditModal } from '../../store/slices/productsSlice';

function Card ({item}) {
    const {id, title, description, price, image} = item;
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useContext(LoginContext);
    
    return (
        <div className="card-item" key={id}>
            {user?.userRole === "admin" ? (
                <div className="admin-buttons">
                    <button className="btn-card edit-btn" onClick={() => dispatch(openEditModal(item))}>✏️ Editar</button>
                    <button className="btn-card delete-btn" onClick={() => dispatch(deleteProductThunk(item.id))}>🗑️ Eliminar</button>
                </div>) : null}
            <img src={image} alt={title} className="card-item__img" />
            <div className="card-item__content">
                <h4 className="card-item__title">{title}</h4>
                <p className="card-item__description">{description}</p>
                <div className="card-item__price">${price}</div>
            </div>
            <button className="card-item__btn" onClick={() => navigate(`/product/${item.id}`)}>Ver producto</button>
        </div>
    );
}

export default Card;