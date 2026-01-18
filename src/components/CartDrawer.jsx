import { useCart } from '../context/CartContext.jsx';

export default function CartDrawer() {
  const { items, totals, updateQty, remove, clear, setIsCartOpen } = useCart();

  return (
    <aside className="drawer">
      <h2>Your Cart</h2>
      <button onClick={() => setIsCartOpen(false)}>Close</button>
      {items.length === 0 ? <p>Cart is empty</p> : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              {item.name} - ₦{item.price} x {item.qty}
              <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
              <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
              <button onClick={() => remove(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <p>Subtotal: ₦{totals.subtotal.toLocaleString()}</p>
      <button onClick={clear}>Clear Cart</button>
    </aside>
  );
}