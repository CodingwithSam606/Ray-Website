import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import '../styles/about.css';

function About() {
  return (
    <main className="about-page">

      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-hero-content">

          <motion.span
            className="about-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            THE ARTIST BEHIND THE BEAUTY
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            More than makeup.
            <br />
            <span>A form of art.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Beauty is personal. Every face has a story, and every look
            deserves to bring that story to life.
          </motion.p>

        </div>

        <div className="about-hero-image">
          <img
            src="/images/artist-portrait.jpg"
            alt="RAY BEAUTY makeup artist"
          />
        </div>

        <span className="about-hero-caption">
          RAY BEAUTY ARTISTRY — LAGOS
        </span>
      </section>


      {/* BRAND STORY */}
      <section className="about-story">

        <div className="about-story-label">
          <span>01 / THE STORY</span>
          <span>GETTING TO KNOW RAY BEAUTY</span>
        </div>

        <div className="about-story-content">

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Beauty should never hide who you are. It should help you
            <span> express it.</span>
          </motion.h2>

          <div className="about-story-text">
            <p>
              At RAY BEAUTY, makeup is more than a finishing touch.
              It is an opportunity to express individuality, celebrate
              confidence and create moments worth remembering.
            </p>

            <p>
              Our approach is centred on understanding each client's
              vision and bringing it to life through thoughtful details,
              creativity and a personalised beauty experience.
            </p>
          </div>

        </div>
      </section>


      {/* ARTISTRY */}
      <section className="about-artistry">

        <div className="about-artistry-image">
          <img
            src="/images/IMG-20261228-WA0032.jpg"
            alt="Makeup artistry by RAY BEAUTY"
          />
        </div>

        <div className="about-artistry-content">

          <span className="about-eyebrow">
            02 / THE APPROACH
          </span>

          <h2>
            Every detail.
            <br />
            Every finish.
            <br />
            <span>Every face.</span>
          </h2>

          <p>
            From beautifully understated looks to bold, statement-making
            glam, every application is approached with care and attention
            to detail.
          </p>

          <p>
            The goal is simple: create a look that feels beautiful,
            considered and uniquely yours.
          </p>

          <Link to="/services" className="about-link">
            EXPLORE OUR SERVICES
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>


      {/* CLOSING CTA */}
      <section className="about-cta">

        <span className="about-eyebrow">
          YOUR BEAUTY, OUR ARTISTRY
        </span>

        <h2>
          Ready for your
          <span> beauty moment?</span>
        </h2>

        <Link to="/booking" className="about-cta-button">
          BOOK YOUR APPOINTMENT
          <ArrowUpRight size={18} />
        </Link>

      </section>

    </main>
  );
}

export default About;