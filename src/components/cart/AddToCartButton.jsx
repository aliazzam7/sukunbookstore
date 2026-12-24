import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, ShoppingBag } from "lucide-react";
import { useCart, getStock } from "../../context/CartContext";
import "./AddToCartButton.css";

const words = {
  en: { add: "Add to Cart", added: "Added", max: "Maximum quantity reached", out: "Out of stock", view: "View Cart" },
  ar: { add: "أضف إلى السلة", added: "تمت الإضافة", max: "وصلت للحد الأقصى", out: "غير متوفر", view: "عرض السلة" },
  fr: { add: "Ajouter au panier", added: "Ajouté", max: "Quantité maximale atteinte", out: "Épuisé", view: "Voir le panier" },
};

function flyToCart() {
  const img = document.querySelector(".bd-cover img");
  if (!img) return;

  const target = [...document.querySelectorAll("[data-cart-icon], .navbar-menu-button")]
    .find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.right <= window.innerWidth &&
        el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
    });

  const from = img.getBoundingClientRect();
  const to = target?.getBoundingClientRect();
  const x = (to ? to.left : window.innerWidth - 50) - from.left - from.width / 2;
  const y = Math.max(to ? to.top : 20, 10) - from.top - from.height / 2;

  const clone = img.cloneNode();
  Object.assign(clone.style, {
    position: "fixed", left: `${from.left}px`, top: `${from.top}px`,
    width: `${from.width}px`, height: `${from.height}px`,
    zIndex: 9999, pointerEvents: "none",
  });
  document.body.appendChild(clone);

  clone.animate(
    [{ transform: "none", opacity: 1 }, { transform: `translate(${x}px, ${y}px) scale(0.05)`, opacity: 0.4 }],
    { duration: 800, easing: "cubic-bezier(.5,0,.3,1)" }
  ).onfinish = () => clone.remove();
}

function AddToCartButton({ book }) {
  const { items, addItem } = useCart();
  const [added, setAdded] = useState(0);
  const text = words[book.language] || words.en;

  const qty = items.find((i) => i.id === book.id)?.qty || 0;
  const stock = getStock(book.id);
  const full = qty >= stock;

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(0), 3000);
    return () => clearTimeout(timer);
  }, [added]);

  const handleClick = () => {
    addItem(book.id);
    flyToCart();
    setAdded(Date.now());
  };

  return (
    <div className="atc">
      <button type="button" className={`atc-button ${added ? "done" : ""}`} onClick={handleClick} disabled={full}>
        {added ? <Check size={18} /> : <ShoppingBag size={18} />}
        {stock < 1 ? text.out : added ? text.added : full ? text.max : text.add}
      </button>

      {qty > 0 && (
        <Link to="/cart" className="atc-view">
          {text.view} ({qty}/{stock})
        </Link>
      )}

      {added > 0 && (
        <div className="atc-toast" role="status">
          <Check size={18} />
          <span>{text.added}</span>
          <Link to="/cart">{text.view}</Link>
        </div>
      )}
    </div>
  );
}

export default AddToCartButton;