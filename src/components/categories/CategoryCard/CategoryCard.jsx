
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import './CategoryCard.css';

function CategoryCard({ category }) {
  return (
    <Link
      to={`/books?category=${category.id}`}
      className="category-card"
    >
      <div className="category-card-image">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
        />

        <span className="category-card-arrow">
          <ArrowUpRight size={19} />
        </span>
      </div>

      <div className="category-card-content">
        <span className="category-card-name">
          {category.name}
        </span>

        <p className="category-card-description">
          {category.description}
        </p>
      </div>
    </Link>
  );
}

export default CategoryCard;
