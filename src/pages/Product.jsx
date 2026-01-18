import { useParams } from 'react-router-dom';
import { products } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { add } = useCart();

  if (!product) return <p>Product not found</p>;

  return (
    <section>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} />
      <p>₦{product.price.toLocaleString()}</p>
      <p>{product.description}</p>
      <button onClick={() => add(product)}>Add to Cart</button>
    </section>
  );
}