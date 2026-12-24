
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import categories from '../../../data/categories';
import CategoryCard from '../CategoryCard/CategoryCard';

import './CategoriesSection.css';

function CategoriesSection() {
  const featuredCategories = categories.filter(
    (category) => category.featured
  );

  return (
    <section className="categories-section" id="categories">
      <div className="categories-container">

        <div className="categories-heading">
          <div>
            <span className="categories-eyebrow">
              FIND YOUR INTEREST
            </span>

            <h2>
              Explore by
              <span> category.</span>
            </h2>

            <p>
              From timeless classics to thoughtful ideas,
              find the kind of stories that speak to you.
            </p>
          </div>

          <Link to="/categories" className="categories-view-all">
            View All Categories
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="categories-grid">
          {featuredCategories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default CategoriesSection;
