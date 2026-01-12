// src/components/CartWidget.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

export default function CartWidget() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <Link to="/cart" className="cart-widget">
      🛒 Корзина {totalItems > 0 && `(${totalItems})`}
    </Link>
  );
}