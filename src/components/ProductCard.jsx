
import { Link } from "react-router-dom";
import { useCart } from '../hooks/useCart';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name}/>
                <h3>{product.name}</h3>
                <p className="price">{product.price.toLocaleString()} ₽</p>
            </Link>
            <button onClick={handleAddToCart} className="add-to-cart-btn">
                В корзину
            </button>
        </div>
    );
}