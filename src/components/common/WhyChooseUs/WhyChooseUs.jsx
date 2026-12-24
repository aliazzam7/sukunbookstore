
import {
  BookOpen,
  Heart,
  PackageCheck,
  Users
} from 'lucide-react';

import './WhyChooseUs.css';

const features = [
  {
    id: 1,
    icon: BookOpen,
    title: 'Thoughtfully Curated',
    description:
      'A carefully selected collection of books across different genres, languages, and perspectives.',
  },
  {
    id: 2,
    icon: Heart,
    title: 'A Personal Touch',
    description:
      'We believe the little details matter. Every order is prepared with care and attention.',
  },
  {
    id: 3,
    icon: PackageCheck,
    title: 'A Cozy Experience',
    description:
      'From discovering your next read to receiving your order, we want every step to feel special.',
  },
  {
    id: 4,
    icon: Users,
    title: 'A Growing Community',
    description:
      'More than a bookstore, SUKUN is a space for people who share a love for stories and ideas.',
  },
];

function WhyChooseUs() {
  return (
    <section className="why-choose-section" id="why-sukun">
      <div className="why-choose-container">

        <div className="why-choose-heading">
          <span className="why-choose-eyebrow">
            THE SUKUN EXPERIENCE
          </span>

          <h2>
            More than books.
            <span> A feeling.</span>
          </h2>

          <p>
            We care about what you read, how you discover it,
            and the little moments that make the experience yours.
          </p>
        </div>

        <div className="why-choose-grid">
          {features.map((feature) => {
            const FeatureIcon = feature.icon;

            return (
              <article
                className="why-choose-card"
                key={feature.id}
              >
                <div className="why-choose-icon">
                  <FeatureIcon size={25} strokeWidth={1.5} />
                </div>

                <span className="why-choose-number">
                  0{feature.id}
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
