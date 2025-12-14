import Card from '../Card/Card';
import './CardList.css';

import { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProductsThunk } from '../../store/thunks/productsThunks';

function CardList() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProductsThunk());
    }, [dispatch]);

    const { searchBar } = useOutletContext();
    
    const products = useSelector(state => state.products.products);
    const loading = useSelector(state => state.products.loading);
    const error = useSelector(state => state.products.error);

    const filteredProducts = products.filter((product) => product.title.toLowerCase().includes(searchBar.toLowerCase()))

    if (loading) return <p>Cargando productos...</p>;
    if (error) return <p className="error">{error}</p>;
    
    return (
        <>         
            {filteredProducts.length > 0 ? (
                <div className="card-list">
                    {filteredProducts.map(product => (
                        <Card
                            key={product.id}
                            item={product}
                        />
                    ))}
                </div>
            ) : (<p className="no-results-container">No se encontraron productos con ese texto de búsqueda</p>)}
        </>
    );
}

export default CardList;
