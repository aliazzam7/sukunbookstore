
import DiscoverCard from '../DiscoverCard/DiscoverCard';

import './MoreToDiscover.css';

const discoverItems = [
  {
    id: 1,
    label: 'READ & REFLECT',
    title: 'Words That Stay',
    description:
      'Some words stay with us long after the book is closed. Discover the beauty of meaningful stories.',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85',
    link: '/books',
  },
  {
    id: 2,
    label: 'EXPAND YOUR MIND',
    title: 'A World of Ideas',
    description:
      'Explore different perspectives, timeless questions, and ideas that invite you to think differently.',
    image:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=85',
    link: '/categories',
  },
  {
    id: 3,
    label: 'SLOW DOWN',
    title: 'The Reading Ritual',
    description:
      'Create a quiet moment for yourself. A few pages can make a meaningful difference in your day.',
    image:
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=85',
    link: '/about',
  },
];

function MoreToDiscover() {
  return (
    <section className="more-discover-section">
      <div className="more-discover-container">

        <div className="more-discover-heading">
          <span className="more-discover-eyebrow">
            BEYOND THE PAGES
          </span>

          <h2>
            More to
            <span> discover.</span>
          </h2>

          <p>
            Reading is more than turning pages. It is about
            discovering new perspectives, finding inspiration,
            and creating moments that belong to you.
          </p>
        </div>

        <div className="more-discover-grid">
          {discoverItems.map((item) => (
            <DiscoverCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default MoreToDiscover;
