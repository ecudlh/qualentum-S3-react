import './ProductDetail.css';

import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function ProductDetail() {
    const {addToCart} = useContext(CartContext);
    const { id } = useParams();
    const navigate = useNavigate();

    const products = useSelector((state) => state.products.products);
    const product = products.find(p => p.id === parseInt(id));

    if (!product) return <p>Producto no encontrado</p>;

    return(
        <div className="product-detail-container">
            <img src={product.image} alt={product.title} className="product-detail__img" />
            <div className="product-detail__content">
                <button className="product-detail-back" onClick={() => navigate("/")}>Volver a productos</button>
                <h4 className="product-detail__title">{product.title}</h4>
                <p className="product-detail__price">{product.price}</p>
                <p className="product-detail__description">{product.description}</p>
                <button className="product-detail-btn" onClick={() => addToCart(product)}>Añadir a la cesta</button>
            </div>
        </div>
    );
};

export default ProductDetail;