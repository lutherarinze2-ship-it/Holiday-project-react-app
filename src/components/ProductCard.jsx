import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { add } = useCart();

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>₦{product.price.toLocaleString()}</p>
      <div>
        <Link to={`/product/${product.id}`}>View</Link>
        <button onClick={() => add(product)}>Add to Cart</button>
      </div>
    </div>
  );
}