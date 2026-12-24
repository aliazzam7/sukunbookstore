import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, MessageCircle, Phone, User } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { getBookById } from "../../services/bookService";
import "./Checkout.css";

// رقم المكتبة: رمز البلد + الرقم، بلا + وبلا فراغات
const WHATSAPP_NUMBER = "96181725047";

const fields = [
  { name: "firstName", label: "First name", icon: User },
  { name: "lastName", label: "Last name", icon: User },
  { name: "phone", label: "Phone number", icon: Phone, type: "tel" },
  { name: "city", label: "City / Area", icon: MapPin },
  { name: "address", label: "Full address", icon: MapPin },
];

const LINE = "------------------------------";

function Checkout() {
  const { items, setQty } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", city: "", address: "", notes: "" });
  const [url, setUrl] = useState("");

  const lines = items
    .map((i) => ({ ...i, book: getBookById(i.id) }))
    .filter((i) => i.book);
  const total = lines.reduce((sum, i) => sum + i.book.price * i.qty, 0);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ننطر شوي، نفضّي السلة، ونفتح واتساب
  useEffect(() => {
    if (!url) return;

    const timer = setTimeout(() => {
      items.forEach((i) => setQty(i.id, 0));
      localStorage.setItem("sukun-cart", "[]");
      navigate("/", { replace: true });
      window.location.href = url;
    }, 2500);

    return () => clearTimeout(timer);
  }, [url]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const list = lines
      .map((l, n) =>
        [
          `*الكتاب ${n + 1}*`,
          `*${l.book.title}*`,
          `المؤلف: ${l.book.author}`,
          `العدد: ${l.qty}`,
          `سعر النسخة: $${Number(l.book.price).toFixed(2)}`,
          `المجموع: $${(l.qty * l.book.price).toFixed(2)}`,
        ].join("\n")
      )
      .join(`\n\n${LINE}\n\n`);

    const message = [
      "*طلب جديد من SUKUN*",
      LINE,
      "*معلومات الزبون*",
      `الاسم: ${form.firstName} ${form.lastName}`,
      `الهاتف: ${form.phone}`,
      `المنطقة: ${form.city}`,
      `العنوان: ${form.address}`,
      `ملاحظات: ${form.notes || "-"}`,
      LINE,
      "",
      list,
      "",
      LINE,
      `*المجموع الكلي: $${total.toFixed(2)}*`,
    ].join("\n");

    setUrl(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
  };

  if (url) {
    return (
      <main className="checkout-page checkout-done" role="status">
        <div className="checkout-check"><MessageCircle size={44} /></div>
        <h1>Opening WhatsApp...</h1>
        <p>Press <strong>Send</strong> in WhatsApp to complete your order.</p>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="checkout-page checkout-done">
        <h1>Your cart is empty</h1>
        <Link to="/books">Browse books</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-card" onSubmit={handleSubmit}>
          {fields.map(({ name, label, icon: Icon, type = "text" }) => (
            <label key={name}>
              <span><Icon size={16} /> {label}</span>
              <input
                type={type}
                name={name}
                value={form[name]}
                onChange={update}
                required
                pattern={type === "tel" ? "[0-9+ ]{8,}" : ".*\\S.*"}
                dir="auto"
              />
            </label>
          ))}

          <label>
            <span>Notes (optional)</span>
            <textarea name="notes" value={form.notes} onChange={update} rows="3" dir="auto" />
          </label>

          <button type="submit" className="checkout-button">
            <MessageCircle size={20} /> Order via WhatsApp
          </button>
        </form>

        <aside className="checkout-card">
          <h2>Order Summary</h2>
          {lines.map(({ id, qty, book }) => (
            <p key={id} className="checkout-line">
              <span dir="auto">{book.title} × {qty}</span>
              <strong>${(book.price * qty).toFixed(2)}</strong>
            </p>
          ))}
          <p className="checkout-line">
            <strong>Total</strong>
            <strong>${total.toFixed(2)}</strong>
          </p>
          <small>Payment and delivery are arranged on WhatsApp.</small>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Check, MapPin, MessageCircle, Phone, User } from "lucide-react";
// import { useCart } from "../../context/CartContext";
// import { getBookById } from "../../services/bookService";
// import "./Checkout.css";

// // رقم المكتبة: رمز البلد + الرقم، بلا + وبلا فراغات
// const WHATSAPP_NUMBER = "96176915446";

// const fields = [
//   { name: "firstName", label: "First name", icon: User },
//   { name: "lastName", label: "Last name", icon: User },
//   { name: "phone", label: "Phone number", icon: Phone, type: "tel" },
//   { name: "city", label: "City / Area", icon: MapPin },
//   { name: "address", label: "Full address", icon: MapPin },
// ];

// const LINE = "------------------------------";

// function Checkout() {
//   const { items, setQty } = useCart();
//   const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", city: "", address: "", notes: "" });
//   const [url, setUrl] = useState("");

//   const lines = items
//     .map((i) => ({ ...i, book: getBookById(i.id) }))
//     .filter((i) => i.book);
//   const total = lines.reduce((sum, i) => sum + i.book.price * i.qty, 0);

//   const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const list = lines
//       .map((l, n) =>
//         [
//           `*الكتاب ${n + 1}*`,
//           `*${l.book.title}*`,
//           `المؤلف: ${l.book.author}`,
//           `العدد: ${l.qty}`,
//           `سعر النسخة: $${Number(l.book.price).toFixed(2)}`,
//           `المجموع: $${(l.qty * l.book.price).toFixed(2)}`,
//         ].join("\n")
//       )
//       .join(`\n\n${LINE}\n\n`);

//     const message = [
//       "*طلب جديد من SUKUN*",
//       LINE,
//       "*معلومات الزبون*",
//       `الاسم: ${form.firstName} ${form.lastName}`,
//       `الهاتف: ${form.phone}`,
//       `المنطقة: ${form.city}`,
//       `العنوان: ${form.address}`,
//       `ملاحظات: ${form.notes || "-"}`,
//       LINE,
//       "",
//       list,
//       "",
//       LINE,
//       `*المجموع الكلي: $${total.toFixed(2)}*`,
//     ].join("\n");

//     const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
//     window.open(link, "_blank", "noopener");
//     setUrl(link);
//     items.forEach((i) => setQty(i.id, 0));
//   };

//   if (url) {
//     return (
//       <main className="checkout-page checkout-done">
//         <div className="checkout-check"><Check size={44} /></div>
//         <h1>Your order is ready!</h1>
//         <p>Press <strong>Send</strong> in WhatsApp to complete your order.</p>
//         <a className="checkout-button" href={url} target="_blank" rel="noreferrer">
//           <MessageCircle size={20} /> Open WhatsApp again
//         </a>
//         <Link to="/">Back to home</Link>
//       </main>
//     );
//   }

//   if (lines.length === 0) {
//     return (
//       <main className="checkout-page checkout-done">
//         <h1>Your cart is empty</h1>
//         <Link to="/books">Browse books</Link>
//       </main>
//     );
//   }

//   return (
//     <main className="checkout-page">
//       <h1>Checkout</h1>

//       <div className="checkout-layout">
//         <form className="checkout-card" onSubmit={handleSubmit}>
//           {fields.map(({ name, label, icon: Icon, type = "text" }) => (
//             <label key={name}>
//               <span><Icon size={16} /> {label}</span>
//               <input
//                 type={type}
//                 name={name}
//                 value={form[name]}
//                 onChange={update}
//                 required
//                 pattern={type === "tel" ? "[0-9+ ]{8,}" : ".*\\S.*"}
//                 dir="auto"
//               />
//             </label>
//           ))}

//           <label>
//             <span>Notes (optional)</span>
//             <textarea name="notes" value={form.notes} onChange={update} rows="3" dir="auto" />
//           </label>

//           <button type="submit" className="checkout-button">
//             <MessageCircle size={20} /> Order via WhatsApp
//           </button>
//         </form>

//         <aside className="checkout-card">
//           <h2>Order Summary</h2>
//           {lines.map(({ id, qty, book }) => (
//             <p key={id} className="checkout-line">
//               <span dir="auto">{book.title} × {qty}</span>
//               <strong>${(book.price * qty).toFixed(2)}</strong>
//             </p>
//           ))}
//           <p className="checkout-line">
//             <strong>Total</strong>
//             <strong>${total.toFixed(2)}</strong>
//           </p>
//           <small>Payment and delivery are arranged on WhatsApp.</small>
//         </aside>
//       </div>
//     </main>
//   );
// }

// export default Checkout;