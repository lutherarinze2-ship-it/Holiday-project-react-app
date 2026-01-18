import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Header() {
  const { totals, setIsCartOpen } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">My Store</Link>
        <nav className="nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
          Cart ({totals.count})
        </button>
      </div>
    </header>
  );
}