
const books = [
  // ENGLISH BOOKS
  {
    id: "book-001",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description:
      "A timeless novel about love, ambition, wealth, and the American dream.",
    language: "en",
    direction: "ltr",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
    price: 12,
    category: "fiction",
    featured: true,
    isNew: false,
  },
  {
    id: "book-002",
    title: "1984",
    author: "George Orwell",
    description:
      "A powerful dystopian story exploring surveillance, freedom, and control.",
    language: "en",
    direction: "ltr",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    price: 14,
    category: "fiction",
    featured: true,
    isNew: true,
  },
  {
    id: "book-003",
    title: "The Alchemist",
    author: "Paulo Coelho",
    description:
      "A journey of self-discovery, dreams, and finding one's personal legend.",
    language: "en",
    direction: "ltr",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
    price: 13,
    category: "philosophy",
    featured: true,
    isNew: false,
  },
  {
    id: "book-004",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    description:
      "A beloved classic about relationships, first impressions, and society.",
    language: "en",
    direction: "ltr",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
    price: 11,
    category: "classics",
    featured: true,
    isNew: false,
  },

  // ARABIC BOOKS
  {
    id: "book-005",
    title: "موسم الهجرة إلى الشمال",
    author: "الطيب صالح",
    description:
      "رواية أدبية تستكشف الهوية والاغتراب والعلاقة بين الشرق والغرب.",
    language: "ar",
    direction: "rtl",
    cover:
      "https://covers.openlibrary.org/b/isbn/9789953593364-L.jpg",
    price: 12,
    category: "fiction",
    featured: true,
    isNew: true,
  },
  {
    id: "book-006",
    title: "رجال في الشمس",
    author: "غسان كنفاني",
    description:
      "رواية إنسانية مؤثرة تتناول اللجوء والبحث عن الأمل والكرامة.",
    language: "ar",
    direction: "rtl",
    cover:
      "https://covers.openlibrary.org/b/isbn/9789953891719-L.jpg",
    price: 10,
    category: "fiction",
    featured: true,
    isNew: false,
  },
  {
    id: "book-007",
    title: "أغاني مهيار الدمشقي",
    author: "أدونيس",
    description:
      "مجموعة شعرية تجمع بين اللغة والصورة والتأمل الفلسفي.",
    language: "ar",
    direction: "rtl",
    cover:
      "https://books.google.com/books/content?id=6OdOrgEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
    price: 15,
    category: "poetry",
    featured: true,
    isNew: false,
  },

  // FRENCH BOOK
  {
    id: "book-008",
    title: "L'Étranger",
    author: "Albert Camus",
    description:
      "Un roman classique qui explore l'absurde, la liberté et la condition humaine.",
    language: "fr",
    direction: "ltr",
    cover:
      "https://covers.openlibrary.org/b/isbn/9782070360024-L.jpg",
    price: 13,
    category: "classics",
    featured: true,
    isNew: true,
  },
];

export default books;
