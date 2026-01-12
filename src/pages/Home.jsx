// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const products = [
  {
    id: 1,
    name: 'Беспроводные наушники',
    price: 8990,
    image: 'https://picsum.photos/seed/tech1/300/200',
    description: 'Шумоподавление, до 30 часов работы'
  },
  {
    id: 2,
    name: 'Смарт-часы',
    price: 15990,
    image: 'https://picsum.photos/seed/tech2/300/200',
    description: 'Пульс, шаги, уведомления'
  },
  {
    id: 3,
    name: 'Умная колонка',
    price: 6990,
    image: 'https://picsum.photos/seed/tech3/300/200',
    description: 'Голосовой помощник, Hi-Fi звук'
  },
  {
    id: 4,
    name: 'Портативный SSD',
    price: 12990,
    image: 'https://picsum.photos/seed/tech4/300/200',
    description: '1 ТБ, USB 3.2, прочный корпус'
  }
];

export default function Home() {
  return (
    <div className="page">
      <h1>Магазин техники</h1>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}