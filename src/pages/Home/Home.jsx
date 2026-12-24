
import { ArrowRight, ArrowDown } from "lucide-react";
import "./Home.css";

import heroImage from "../../assets/images/home-hero.jpeg";

// Home Page Sections
import FeaturedBooks from "../../components/books/FeaturedBooks/FeaturedBooks";
import CategoriesSection from "../../components/categories/CategoriesSection/CategoriesSection";

import MoreToDiscover from "../../components/common/MoreToDiscover/MoreToDiscover";
import OurStory from "../../components/common/OurStory/OurStory";
import WhyChooseUs from "../../components/common/WhyChooseUs/WhyChooseUs";
import HomeCTA from "../../components/common/HomeCTA/HomeCTA";

import { Link } from "react-router-dom";
import "../About/About.css";

function Home() {
  return (
    <main>

      {/* ================= HERO SECTION ================= */}
      <section className="hero-section" id="home">
        <div className="hero-container">

          <div className="hero-content">
            <span className="hero-eyebrow">
              A SPACE FOR EVERY STORY
            </span>

            <h1>
              Find your next
              <br />
              <span>quiet escape.</span>
            </h1>

            <p className="hero-description">
              More than books, a world of stories, ideas, and
              moments waiting to be discovered. Find a little
              piece of calm between the pages.
            </p>

            <div className="hero-actions">
              <a href="#books" className="hero-primary-button">
                Explore Books
                <ArrowRight size={17} />
              </a>

              <a href="#about" className="hero-secondary-button">
                Discover SUKUN
              </a>
            </div>

            <div className="hero-note">
              <span className="hero-note-line"></span>
              <span>Read. Feel. Belong.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src={heroImage}
                alt="SUKUN Book Store"
              />
            </div>
          </div>

        </div>

        <a href="#books" className="hero-scroll">
          <ArrowDown size={15} />
          <span>SCROLL TO EXPLORE</span>
        </a>
      </section>


      {/* ================= INTRO SECTION ================= */}
      <section className="intro-section" id="intro">
        <span className="intro-eyebrow">WELCOME TO SUKUN</span>

        <h2>
          Every book opens a door.
          <br />
          <span>Every story finds a home.</span>
        </h2>

        <p>
          A thoughtfully curated collection for curious minds
          and hearts that love to wander.
        </p>
      </section>


      {/* ================= FEATURED BOOKS ================= */}
      <div id="books">
        <FeaturedBooks />
      </div>


      {/* ================= CATEGORIES ================= */}
      <div id="categories">
        <CategoriesSection />
      </div>


      {/* ================= MORE TO DISCOVER ================= */}
      <MoreToDiscover />


      {/* ================= OUR STORY ================= */}
      <div id="about">
      <OurStory />
      </div>


      {/* ================= WHY CHOOSE SUKUN ================= */}
      <WhyChooseUs />


      {/* ================= CALL TO ACTION ================= */}
      <HomeCTA />

    </main>
  );
}

export default Home;
