import ProductGrid from '../components/ProductGrid.jsx';
import { products } from '../data/products.js';

export default function Home() {
  return (
    <section>
      <h1>Welcome to My Store</h1>
      <ProductGrid products={products} />
    </section>
  );
}