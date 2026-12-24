import { useSearchParams } from "react-router-dom";
import categoriesData from "../../data/categories";
import { getBooksByCategory } from "../../services/bookService";
import BookGrid from "../../components/books/BookGrid/BookGrid";
import "./Categories.css";

function Categories() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get("selected") || categoriesData[0]?.id;
  const current = categoriesData.find((c) => c.id === selected);
  const books = getBooksByCategory(selected);

  return (
    <main className="categories-page">
      <header className="categories-hero">
        <span>BROWSE BY INTEREST</span>
        <h1>Find Your <em>Category.</em></h1>
        <p>Choose a shelf and discover the books waiting on it.</p>
      </header>

      <div className="categories-content">
        <div className="categories-list">
          {categoriesData.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={category.id === selected}
              onClick={() => setSearchParams({ selected: category.id })}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="categories-heading">
          <h2>{current?.name}</h2>
          <p>{books.length} {books.length === 1 ? "book" : "books"}</p>
        </div>

        {books.length > 0 ? (
          <BookGrid books={books} columns={4} />
        ) : (
          <p className="categories-empty">No books in this category yet.</p>
        )}
      </div>
    </main>
  );
}

export default Categories;