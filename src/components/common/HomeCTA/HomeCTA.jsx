
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

import './HomeCTA.css';

function HomeCTA() {
  return (
    <section className="home-cta-section">
      <div className="home-cta-container">

        <div className="home-cta-decoration home-cta-decoration-one"></div>
        <div className="home-cta-decoration home-cta-decoration-two"></div>

        <div className="home-cta-content">
          <span className="home-cta-eyebrow">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <div className="home-cta-icon">
            <BookOpen size={25} strokeWidth={1.4} />
          </div>

          <h2>
            Find a story
            <span> that feels like yours.</span>
          </h2>

          <p>
            Take a moment, explore our collection, and find
            the book you've been waiting to read.
          </p>

          <div className="home-cta-actions">
            <Link to="/books" className="home-cta-primary">
              Explore Our Collection
              <ArrowRight size={17} />
            </Link>

            <Link to="/about" className="home-cta-secondary">
              Get to Know SUKUN
            </Link>
          </div>
        </div>

        <span className="home-cta-bottom-note">
          READ. FEEL. BELONG.
        </span>

      </div>
    </section>
  );
}

export default HomeCTA;
