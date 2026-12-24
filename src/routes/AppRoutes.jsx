
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home/Home";
import Books from "../pages/Books/Books";
import BookDetails from "../pages/BookDetails/BookDetails";
import Categories from "../pages/Categories/Categories";
import Checkout from "../pages/Checkout/Checkout";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";

import Cart from "../pages/Cart/Cart";

function AppRoutes() {
  return (
    <Routes>
      {/* Home Page */}
      <Route path="/" element={<Home />} />

      {/* All Books Page */}
      <Route path="/books" element={<Books />} />

      {/* book details pages */}
      <Route path="/books/:id" element={<BookDetails />} />

      {/*categories pages  */}
      <Route path="/categories" element={<Categories />} />

      {/* Temporary Categories Redirect */}
      <Route
        path="/categories"
        element={<Navigate to="/books" replace />}
      />

      {/* Cart pages */}
      <Route path="/cart" element={<Cart />} />

      {/* checkout page */}
      <Route path="/checkout" element={<Checkout />} />

      {/* About pages */}
      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />

      {/* Unknown Pages */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
