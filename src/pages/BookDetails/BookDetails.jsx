import { Link, useNavigate, useLocation, useParams } from "react-router-dom";
import { getBookById } from "../../services/bookService";
import categoriesData from "../../data/categories";
import AddToCartButton from "../../components/cart/AddToCartButton";
import "./BookDetails.css";

const labels = {
  en: { language: "Language", value: "English", cart: "Add to Cart (coming soon)" },
  ar: { language: "اللغة", value: "العربية", cart: "أضف إلى السلة (قريباً)" },
  fr: { language: "Langue", value: "Français", cart: "Ajouter au panier (bientôt)" },
};

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const book = getBookById(id);


  if (!book) {
    return (
      <main className="book-details">
        <h1>Book not found</h1>
        <Link to="/books">Back to all books</Link>
      </main>
    );
  }

  const text = labels[book.language] || labels.en;
  const category = categoriesData.find((c) => c.id === book.category);
  const goBack = () =>
    location.key === "default" ? navigate("/books") : navigate(-1);

  return (
    <main className="book-details">
      <button type="button" className="bd-back" onClick={goBack}>
        ← Back
      </button>

      <article className="bd-card">
        <div className="bd-cover">
          <img src={book.cover} alt={`Cover of ${book.title}`} />
        </div>

        <div
          className="bd-info"
          lang={book.language}
          dir={book.language === "ar" ? "rtl" : "ltr"}
        >
          <span className="bd-category">{category?.name || book.category}</span>
          <h1>{book.title}</h1>
          <p className="bd-author">{book.author}</p>
          <p className="bd-price">
            <bdi dir="ltr">${Number(book.price).toFixed(2)}</bdi>
          </p>

          {book.description && (
            <p className="bd-description">{book.description}</p>
          )}

          <p className="bd-meta">
            {text.language}: <strong>{text.value}</strong>
          </p>

          <AddToCartButton book={book} />
        </div>
      </article>
    </main>
  );
}

export default BookDetails;