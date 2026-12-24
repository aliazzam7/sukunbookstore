import { Link } from "react-router-dom";
import { BookOpen, Gift, Heart, Users } from "lucide-react";
import "./About.css";

const values = [
  { icon: BookOpen, title: "A Diverse Collection", text: "Literature, novels, politics, philosophy, history, and beyond." },
  { icon: Heart, title: "Thoughtful Service", text: "We help you find the books you're looking for." },
  { icon: Gift, title: "A Personal Touch", text: "Distinctive packaging that makes every order special." },
  { icon: Users, title: "Our Vision", text: "To grow beyond the digital space, build a reading community, and reach book lovers everywhere." },
];

function About() {
  return (
    <main className="about-page">
      <header className="about-hero">
        <span>OUR STORY · SINCE 2024</span>
        <h1>Born from a love of <em>reading.</em></h1>
        <p>
          Founded in 2024 in South Lebanon, SUKUN is an online bookstore born from
          a genuine love for reading and the desire to share that passion with others.
        </p>
      </header>

      <section className="about-name">
        <h2 lang="ar">سُكون</h2>
        <p>
          Inspired by its founder, Sokaina, the name SUKUN reflects a sense of
          tranquility, comfort, and belonging: a feeling we hope every reader
          experiences when discovering our world of books.
        </p>
      </section>

      <section className="about-values">
        {values.map(({ icon: Icon, title, text }) => (
          <article key={title}>
            <Icon size={28} strokeWidth={1.5} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <div className="about-action">
        <Link to="/books">Explore Our Books</Link>
      </div>
    </main>
  );
}

export default About;