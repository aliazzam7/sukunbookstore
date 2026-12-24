
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import "./BookCard.css";

function BookCard({ book }) {
  if (!book) return null;

  const isArabic = book.language === "ar";

  return (
    <article
      className={`book-card ${isArabic ? "book-card-arabic" : ""}`}
      dir={book.direction || "ltr"}
    >
      <Link
        to={`/books/${book.id}`}
        className="book-card-cover-link"
        aria-label={`View ${book.title}`}
      >
        <div className="book-card-cover">
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            loading="lazy"
          />

          {book.isNew && (
            <span className="book-card-badge" dir="ltr">
              NEW
            </span>
          )}

          <span className="book-card-view-icon" aria-hidden="true">
            <ArrowUpRight size={17} />
          </span>
        </div>
      </Link>

      <div
        className={`book-card-info ${isArabic ? "book-card-info-arabic" : ""}`}
        dir={book.direction || "ltr"}
      >
        <span className="book-card-category">
          {book.category}
        </span>

        <h3 className="book-card-title">
          <Link to={`/books/${book.id}`}>
            {book.title}
          </Link>
        </h3>

        <p className="book-card-author">
          {book.author}
        </p>

        <div className="book-card-bottom" dir="ltr">
          <span className="book-card-price">
            ${Number(book.price).toFixed(2)}
          </span>

          <span className="book-card-language">
            {book.language.toUpperCase()}
          </span>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
