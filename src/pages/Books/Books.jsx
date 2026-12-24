
import { useMemo, useState } from "react";
import "./Books.css";

import { getAllBooks } from "../../services/bookService";
import categoriesData from "../../data/categories";

import BookGrid from "../../components/books/BookGrid/BookGrid";

function Books() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const books = getAllBooks();

  const filteredBooks = useMemo(() => {
    let result = [...books];

    // Search by title or author
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase().trim();

      result = result.filter((book) =>
        `${book.title} ${book.author}`
          .toLowerCase()
          .includes(search)
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter(
        (book) => book.category === selectedCategory
      );
    }

    // Filter by language
    if (selectedLanguage !== "all") {
      result = result.filter(
        (book) => book.language === selectedLanguage
      );
    }

    // Sort books
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "title") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return result;
  }, [
    books,
    searchTerm,
    selectedCategory,
    selectedLanguage,
    sortBy,
  ]);

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedLanguage("all");
    setSortBy("default");
  }

  return (
    <main className="books-page">
      {/* Page Header */}
      <section className="books-page-header">
        <div className="books-page-header-content">
          <span className="books-page-eyebrow">
            THE SUKUN COLLECTION
          </span>

          <h1>
            Explore Our <span>Bookshelf.</span>
          </h1>

          <p>
            Discover stories, ideas, and perspectives waiting
            to become part of your world.
          </p>
        </div>
      </section>

      {/* Books Catalog */}
      <section className="books-catalog-section">
        <div className="books-catalog-container">

          <div className="books-catalog-top">
            <div>
              <span className="books-catalog-label">
                OUR COLLECTION
              </span>

              <h2>Find Your Next Read</h2>
            </div>

            <p className="books-results-count">
              Showing <strong>{filteredBooks.length}</strong> of{" "}
              <strong>{books.length}</strong> books
            </p>
          </div>

          {/* Search and Filters */}
          <div className="books-toolbar">

            <div className="books-search">
              <input
                type="search"
                placeholder="Search by book title or author..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
                aria-label="Search books"
              />
            </div>

            <div className="books-filter-group">

              <select
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value)
                }
                aria-label="Filter by category"
              >
                <option value="all">All Categories</option>

                {categoriesData.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              <select
                value={selectedLanguage}
                onChange={(event) =>
                  setSelectedLanguage(event.target.value)
                }
                aria-label="Filter by language"
              >
                <option value="all">All Languages</option>
                <option value="en">English</option>
                <option value="ar">Arabic</option>
                <option value="fr">French</option>
              </select>

              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value)
                }
                aria-label="Sort books"
              >
                <option value="default">Default Order</option>
                <option value="price-low">
                  Price: Low to High
                </option>
                <option value="price-high">
                  Price: High to Low
                </option>
                <option value="title">
                  Title: A to Z
                </option>
              </select>

            </div>
          </div>

          {/* Results */}
          <div className="books-results">

            {filteredBooks.length > 0 ? (
              <BookGrid books={filteredBooks} columns={4} />
            ) : (
              <div className="books-empty-state">
                <h3>No books found</h3>

                <p>
                  Try changing your search or filters to find
                  what you are looking for.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
              </div>
            )}

          </div>

        </div>
      </section>
    </main>
  );
}

export default Books;
