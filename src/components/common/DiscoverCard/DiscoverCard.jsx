
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import './DiscoverCard.css';

function DiscoverCard({ item }) {
  return (
    <article className="discover-card">
      <Link
        to={item.link}
        className="discover-card-image"
        aria-label={`Discover ${item.title}`}
      >
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
        />

        <span className="discover-card-arrow">
          <ArrowUpRight size={20} />
        </span>
      </Link>

      <div className="discover-card-content">
        <span className="discover-card-label">
          {item.label}
        </span>

        <h3>{item.title}</h3>

        <p>{item.description}</p>

        <Link to={item.link} className="discover-card-link">
          Discover More
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export default DiscoverCard;
