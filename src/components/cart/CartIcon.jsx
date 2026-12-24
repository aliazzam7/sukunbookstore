import { ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";

function CartIcon() {
  const { count } = useCart();

  return (
    <span data-cart-icon style={{ position: "relative", display: "inline-flex" }}>
      <ShoppingBag size={20} strokeWidth={1.6} />
      {count > 0 && (
        <span
          key={count}
          className="cart-badge"
          style={{
            position: "absolute", top: -8, right: -10, minWidth: 18, height: 18,
            borderRadius: 9, background: "#9a7656", color: "#fff",
            fontSize: 11, lineHeight: "18px", textAlign: "center",
          }}
        >
          {count}
        </span>
      )}
    </span>
  );
}

export default CartIcon;