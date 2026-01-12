// src/pages/ProductDetail.jsx
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

const getProductById = (id) => {
  const products = [
    {
      id: 1,
      name: 'Беспроводные наушники',
      price: 8990,
      image: 'https://picsum.photos/seed/tech1/400/300',
      description: 'Превосходное шумоподавление, до 30 часов автономной работы, комфорт при длительном использовании.'
    },
    {
      id: 2,
      name: 'Смарт-часы',
      price: 15990,
      image: 'https://picsum.photos/seed/tech2/400/300',
      description: 'Отслеживание пульса, шагов, сна. Уведомления с телефона. До 7 дней работы от заряда.'
    },
    {
      id: 3,
      name: 'Умная колонка',
      price: 6990,
      image: 'https://picsum.photos/seed/tech3/400/300',
      description: 'Встроенный голосовой помощник, поддержка музыкальных сервисов, качественный звук.'
    },
    {
      id: 4,
      name: 'Портативный SSD',
      price: 12990,
      image: 'https://picsum.photos/seed/tech4/400/300',
      description: 'Ёмкость 1 ТБ, интерфейс USB 3.2, скорость до 1050 МБ/с, ударопрочный корпус.'
    }
  ];
  return products.find(p => p.id === parseInt(id)) || null;
};

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="page">
        <h2>Товар не найден</h2>
        <Link to="/" className="back-link">← Назад в каталог</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="product-detail">
        <img 
          src={product.image} 
          alt={product.name} 
          onError={(e) => {
            e.target.src = 'https://picsum.photos/seed/fallback/400/300';
          }}
        />
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price">{product.price.toLocaleString()} ₽</p>
          <p>{product.description}</p>
          <button 
            onClick={() => addToCart(product)} 
            className="add-to-cart-btn large"
          >
            Добавить в корзину
          </button>
          <Link to="/" className="back-link">← Назад в каталог</Link>
        </div>
      </div>
    </div>
  );
}