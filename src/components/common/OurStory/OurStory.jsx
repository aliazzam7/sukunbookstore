
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import storyImage from '../../../assets/images/our-story.jpeg';

import './OurStory.css';

function OurStory() {
  return (
    <section className="our-story-section" id="our-story">
      <div className="our-story-container">

        <div className="our-story-visual">
         <div className="our-story-image">
          <img
            src={storyImage}
            alt="SUKUN Book Store"
            loading="lazy"
          />
        </div>

          <div className="our-story-image-note">
            <span>ESTABLISHED</span>
            <strong>2024</strong>
          </div>

          <div className="our-story-decoration"></div>
        </div>

        <div className="our-story-content">
          <span className="our-story-eyebrow">
            A LITTLE ABOUT US
          </span>

          <h2>
            A place where
            <span> stories feel at home.</span>
          </h2>

          <p className="our-story-lead">
            SUKUN began with a simple belief: books have the
            power to bring calm, meaning, and connection into
            our everyday lives.
          </p>

          <p className="our-story-description">
            Founded in 2024 in South Lebanon by Sokaina,
            SUKUN was created to be more than a bookstore.
            Inspired by the meaning of its name — tranquility
            and comfort — it brings together stories, ideas,
            and thoughtful experiences for every reader.
          </p>

          <p className="our-story-description">
            From carefully selected books to the little details
            of every order, we want each experience to feel
            personal, meaningful, and welcoming.
          </p>

          <div className="our-story-signature">
            <span className="our-story-signature-line"></span>
            <span>Read. Feel. Belong.</span>
          </div>

          <Link to="/about" className="our-story-link">
            Discover Our Story
            <ArrowRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default OurStory;
