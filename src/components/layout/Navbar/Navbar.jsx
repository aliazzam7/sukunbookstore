import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";

import CartIcon from "../../cart/CartIcon";
import "./Navbar.css";
import logo from "../../../assets/images/rmvlogo.png";

const navLinks = [
  { name: "Home", href: "/", id: "home" },
  { name: "Books", href: "/#books", id: "books" },
  { name: "Categories", href: "/#categories", id: "categories" },
  { name: "Our Story", href: "/#our-story", id: "our-story" },
  { name: "Contact", href: "/contact", id: "contact" },
];

const pages = {
  "/books": "books",
  "/categories": "categories",
  "/about": "our-story",
  "/contact": "contact",
};

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [section, setSection] = useState("home");
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // بالصفحة الرئيسية: منعرف أي قسم ظاهر
  useEffect(() => {
    if (pathname !== "/") return;

    const onScroll = () => {
      let current = "home";
      ["books", "categories", "our-story"].forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) current = id;
      });
      setSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const active =
    pathname === "/"
      ? section
      : pathname.startsWith("/books/")
      ? "books"
      : pages[pathname];

  const closeMenu = () => setIsMenuOpen(false);

  const handleSearch = () => {
    closeMenu();
    navigate("/books");
  };

  const renderLinks = (className) =>
    navLinks.map((link) => (
      <Link
        key={link.id}
        to={link.href}
        className={`${className} ${active === link.id ? "active" : ""}`}
        aria-current={active === link.id ? "page" : undefined}
        onClick={closeMenu}
      >
        {link.name}
      </Link>
    ));

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="SUKUN Book Store" />
        </Link>

        <nav className="navbar-links">{renderLinks("navbar-link")}</nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-icon-button"
            aria-label="Search books"
            onClick={handleSearch}
          >
            <Search size={21} strokeWidth={1.6} />
          </button>

          <Link
            to="/cart"
            className="navbar-icon-button"
            aria-label="Shopping bag"
            onClick={closeMenu}
          >
            <CartIcon />
          </Link>
        </div>

        <button
          type="button"
          className="navbar-menu-button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X size={25} strokeWidth={1.6} />
          ) : (
            <Menu size={25} strokeWidth={1.6} />
          )}
        </button>

        <div className={`navbar-mobile-menu ${isMenuOpen ? "active" : ""}`}>
          <nav className="navbar-mobile-links">
            {renderLinks("navbar-mobile-link")}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Menu, X, Search } from "lucide-react";

// import CartIcon from "../../cart/CartIcon";
// import "./Navbar.css";
// import logo from "../../../assets/images/rmvlogo.png";

// function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "Books", href: "/#books" },
//     { name: "Categories", href: "/#categories" },
//     { name: "Our Story", href: "/#about" },
//     { name: "Contact", href: "/contact" },
//   ];

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//   };

//   const handleSearch = () => {
//     closeMenu();
//     navigate("/books");
//   };

//   return (
//     <header className="navbar">
//       <div className="navbar-container">

//         {/* LEFT: Logo */}
//         <Link to="/" className="navbar-logo" onClick={closeMenu}>
//           <img src={logo} alt="SUKUN Book Store" />
//         </Link>

//         {/* CENTER: Desktop Navigation Links */}
//         <nav className="navbar-links">
//           {navLinks.map((link) => (
//             <Link key={link.name} to={link.href} className="navbar-link">
//               {link.name}
//             </Link>
//           ))}
//         </nav>

//         {/* RIGHT: Search and Cart (all screens) */}
//         <div className="navbar-actions">
//           <button
//             type="button"
//             className="navbar-icon-button"
//             aria-label="Search books"
//             onClick={handleSearch}
//           >
//             <Search size={20} strokeWidth={1.6} />
//           </button>

//           <Link
//             to="/cart"
//             className="navbar-icon-button"
//             aria-label="Shopping bag"
//             onClick={closeMenu}
//           >
//             <CartIcon />
//           </Link>
//         </div>

//         {/* RIGHT: Mobile Hamburger Button */}
//         <button
//           type="button"
//           className="navbar-menu-button"
//           aria-label={isMenuOpen ? "Close menu" : "Open menu"}
//           aria-expanded={isMenuOpen}
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//         >
//           {isMenuOpen ? (
//             <X size={25} strokeWidth={1.6} />
//           ) : (
//             <Menu size={25} strokeWidth={1.6} />
//           )}
//         </button>

//         {/* MOBILE MENU */}
//         <div className={`navbar-mobile-menu ${isMenuOpen ? "active" : ""}`}>
//           <nav className="navbar-mobile-links">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 to={link.href}
//                 className="navbar-mobile-link"
//                 onClick={closeMenu}
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </nav>
//         </div>

//       </div>
//     </header>
//   );
// }

// export default Navbar;