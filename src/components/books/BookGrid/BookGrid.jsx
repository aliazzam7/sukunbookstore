
import BookCard from "../BookCard/BookCard";

import "./BookGrid.css";

function BookGrid({ books = [], columns = 4 }) {
  if (books.length === 0) {
    return (
      <div className="book-grid-empty">
        No books found.
      </div>
    );
  }

  return (
    <div
      className="book-grid"
      style={{ "--book-grid-columns": columns }}
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
