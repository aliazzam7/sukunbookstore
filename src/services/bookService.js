import books from "../data/books";

// Return all books
export function getAllBooks() {
  return books;
}

// Return one book using its ID
export function getBookById(id) {
  return books.find((book) => String(book.id) === String(id));
}

// Return featured books
export function getFeaturedBooks() {
  return books.filter((book) => book.featured);
}

// Return books belonging to a category
export function getBooksByCategory(category) {
  return books.filter((book) => book.category === category);
}