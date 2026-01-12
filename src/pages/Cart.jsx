// src/pages/Cart.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="page">
        <h2>Ваша корзина пуста</h2>
        <Link to="/" className="back-link">← Выбрать товары</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Корзина</h2>
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p className="price">{item.price.toLocaleString()} ₽</p>
              <div className="quantity-controls">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <button 
              onClick={() => removeFromCart(item.id)}
              className="remove-btn"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <p>Итого: <strong>{getTotalPrice().toLocaleString()} ₽</strong></p>
        <div className="cart-actions">
          <button onClick={clearCart} className="clear-btn">Очистить корзину</button>
          <button className="checkout-btn">Оформить заказ</button>
        </div>
      </div>
      <Link to="/" className="back-link">← Продолжить покупки</Link>
    </div>
  );
}