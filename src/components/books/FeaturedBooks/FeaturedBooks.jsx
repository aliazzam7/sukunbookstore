
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

import books from '../../../data/books';
import BookGrid from '../BookGrid/BookGrid';

import './FeaturedBooks.css';

function FeaturedBooks() {
  const featuredBooks = books.filter((book) => book.featured);

  const booksPerPage = 4;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(featuredBooks.length / booksPerPage);

  const startIndex = (currentPage - 1) * booksPerPage;

  const currentBooks = featuredBooks.slice(
    startIndex,
    startIndex + booksPerPage
  );

  const handlePrevious = () => {
    setCurrentPage((previousPage) => Math.max(previousPage - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((previousPage) =>
      Math.min(previousPage + 1, totalPages)
    );
  };

  return (
    <section className="featured-books-section" id="featured-books">
      <div className="featured-books-container">

        <div className="featured-books-heading">
          <div className="featured-books-heading-content">
            <span className="featured-books-eyebrow">
              HANDPICKED FOR YOU
            </span>

            <h2>
              Stories worth
              <span> discovering.</span>
            </h2>

            <p>
              Explore a selection of books chosen to inspire your
              thoughts, spark your imagination, and stay with you
              long after the last page.
            </p>
          </div>

          <Link to="/books" className="featured-explore-link">
            Explore All Books
            <ArrowRight size={17} />
          </Link>
        </div>

        <BookGrid books={currentBooks} columns={4} />

        {totalPages > 1 && (
          <div className="featured-books-pagination">

            <span className="featured-page-indicator">
              <strong>{String(currentPage).padStart(2, '0')}</strong>
              <span>/</span>
              {String(totalPages).padStart(2, '0')}
            </span>

            <div className="featured-pagination-buttons">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentPage === 1}
                aria-label="Previous books"
                className="featured-pagination-button"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={currentPage === totalPages}
                aria-label="Next books"
                className="featured-pagination-button"
              >
                <ChevronRight size={20} />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default FeaturedBooks;
