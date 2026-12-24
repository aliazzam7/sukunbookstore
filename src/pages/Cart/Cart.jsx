import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart, getStock } from "../../context/CartContext";
import { getBookById } from "../../services/bookService";
import "./Cart.css";

function Cart() {
  const { items, count, setQty } = useCart();
  const lines = items
    .map((i) => ({ ...i, book: getBookById(i.id) }))
    .filter((i) => i.book);
  const total = lines.reduce((sum, i) => sum + i.book.price * i.qty, 0);

  return (
    <main className="cart-page">
      <Link to="/books" className="cart-back"><ArrowLeft size={18} /> Continue shopping</Link>
      <h1>Your Cart</h1>

      {lines.length === 0 ? (
        <div className="cart-card cart-empty">
          <ShoppingBag size={40} />
          <p>Your cart is empty.</p>
          <Link to="/books">Browse books</Link>
        </div>
      ) : (
        <>
          {lines.map(({ id, qty, book }) => (
            <div className="cart-card cart-item" key={id}>
              <img src={book.cover} alt={book.title} />

              <div className="cart-info">
                <h3 dir="auto">{book.title}</h3>
                <p>${Number(book.price).toFixed(2)}</p>
                {qty >= getStock(id) && <small>Only {getStock(id)} available</small>}
              </div>

              <div className="cart-qty">
                <button type="button" onClick={() => setQty(id, qty - 1)} disabled={qty <= 1} aria-label="Decrease quantity">
                  <Minus size={16} />
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty(id, qty + 1)} disabled={qty >= getStock(id)} aria-label="Increase quantity">
                  <Plus size={16} />
                </button>
              </div>

              <button type="button" className="cart-remove" onClick={() => setQty(id, 0)}>
                <Trash2 size={16} /> Remove
              </button>
            </div>
          ))}

          <div className="cart-card cart-total">
            <span>{count} {count === 1 ? "item" : "items"}</span>
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>

          <div style={{ textAlign: "end", marginTop: 20 }}>
            <Link to="/checkout" className="cart-checkout">Checkout →</Link>
          </div>
          
        </>
      )}
    </main>
  );
}

export default Cart;