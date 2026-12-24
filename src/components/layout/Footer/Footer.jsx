
import { Link } from "react-router-dom";

import {
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* Brand Information */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              SUKUN<span>.</span>
            </Link>

            <p className="footer-brand-description">
              A little space for stories, ideas, and quiet
              moments. Discover books that inspire you,
              comfort you, and stay with you.
            </p>

            {/* Official Social Media Icons */}
            <div className="footer-social-links">

              <a
                href="https://www.instagram.com/sukun.bookstore?lqvp=djU1OHVycDRnd2V1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-link"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/81725047"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="footer-social-link"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

          {/* Explore Links */}
          <div className="footer-column">
            <h3>Explore</h3>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/books">All Books</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/about">Our Story</Link></li>
            </ul>
          </div>

          {/* Information Links */}
          <div className="footer-column">
            <h3>Information</h3>

            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/books">Explore Collection</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="footer-column footer-contact">
            <h3>Get in Touch</h3>

            <p>
              <FaEnvelope className="footer-contact-icon" />

              <a href="mailto:hello@sukunbookstore.com">
                hello@sukunbookstore.com
              </a>
            </p>

            <Link to="/contact" className="footer-contact-link">
              Contact SUKUN
              <span>↗</span>
            </Link>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © {currentYear} SUKUN Book Store. All rights reserved.
          </p>

          <p className="footer-bottom-note">
            Made with care for every reader.
          </p>

        </div>

        {/* Developer Credit */}
        <div className="footer-developer">
          <span>Designed & Developed by</span>

          <a
            href="https://www.alitechsolution.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-developer-link"
          >
            Ali Tech Solutions
            <span className="footer-developer-arrow">↗</span>
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
