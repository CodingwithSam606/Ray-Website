import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import '../styles/portfolio.css';

const portfolioItems = [
  {
    number: '01',
    title: 'Soft Glam',
    category: 'SOFT GLAM',
    image: '/images/soft-service.jpg'
  },
  {
    number: '02',
    title: 'Full Glam',
    category: 'FULL GLAM',
    image: '/images/full-glam-service.jpg'
  },
  {
    number: '03',
    title: 'Traditional Glam',
    category: 'TRADITIONAL GLAM',
    image: '/images/traditional-glam.jpg'
  },
  {
    number: '04',
    title: 'Baddie Glam',
    category: 'BADDIE GLAM',
    image: '/images/glam-look.jpg'
  },
  {
    number: '05',
    title: 'Beauty Details',
    category: 'MAKEUP ARTISTRY',
    image: '/images/gele-makeup.jpg'
  },
  {
    number: '06',
    title: 'Signature Look',
    category: 'FULL GLAM',
    image: '/images/soft-service (2).jpg'
  },
  {
    number: '07',
    title: 'Glamour',
    category: 'FULL GLAM',
    image: '/images/full-glam-service (2).jpg'
  },
  {
    number: '08',
    title: 'The Finish',
    category: 'SOFT GLAM',
    image: '/images/soft-service (3).jpg'
  }
];

const filters = [
  'ALL',
  'SOFT GLAM',
  'FULL GLAM',
  'TRADITIONAL GLAM',
  'BADDIE GLAM',
  'MAKEUP ARTISTRY'
];

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredItems =
    activeFilter === 'ALL'
      ? portfolioItems
      : portfolioItems.filter(
          (item) => item.category === activeFilter
        );

  return (
    <main className="rb-portfolio-page">

      {/* PORTFOLIO HERO */}
      <section className="rb-portfolio-hero">

        <div className="rb-portfolio-hero-content">

          <motion.span
            className="rb-portfolio-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            RAY BEAUTY ARTISTRY
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            The art of
            <br />
            <em>transformation.</em>
          </motion.h1>

          <motion.p
            className="rb-portfolio-hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Every face tells a story. Every look creates
            a statement. Explore the artistry behind
            the beauty.
          </motion.p>

        </div>

        <div className="rb-portfolio-hero-image">
          <img
            src="/images/full-glam-service (5).jpg"
            alt="Full glam makeup artistry by Ray Beauty"
          />
        </div>

        <div className="rb-portfolio-hero-bottom">
          <span>01 — 02</span>
          <span>BEAUTY WITHOUT COMPROMISE</span>
        </div>

      </section>


      {/* GALLERY INTRODUCTION */}
      <section className="rb-portfolio-intro">

        <div className="rb-portfolio-intro-top">

          <span className="rb-portfolio-section-label">
            THE COLLECTION
          </span>

          <span className="rb-portfolio-intro-number">
            001 / ARTISTRY
          </span>

        </div>

        <div className="rb-portfolio-intro-content">

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            A little glimpse
            <br />
            of <em>beauty.</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            From effortlessly soft finishes to bold,
            statement-making glam, discover a collection
            of looks created to celebrate individuality,
            confidence and beauty.
          </motion.p>

        </div>

      </section>


      {/* PORTFOLIO GALLERY */}
      <section className="rb-portfolio-gallery">

        <div className="rb-portfolio-gallery-heading">

          <div>
            <span className="rb-portfolio-section-label">
              OUR WORK
            </span>

            <h2>
              The <em>artistry</em> gallery
            </h2>
          </div>

          <span className="rb-portfolio-gallery-count">
            {String(filteredItems.length).padStart(2, '0')} LOOKS
          </span>

        </div>


        {/* FILTERS */}
        <div className="rb-portfolio-filters">

          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter ? 'active' : ''
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}

        </div>


        {/* GALLERY GRID */}
        <motion.div
          layout
          className="rb-portfolio-grid"
        >

          {filteredItems.map((item) => (

            <motion.article
              layout
              key={item.number}
              className="rb-portfolio-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >

              <div className="rb-portfolio-card-image">

                <img
                  src={item.image}
                  alt={`${item.title} makeup by Ray Beauty`}
                  loading="lazy"
                />

                <span className="rb-portfolio-card-number">
                  {item.number}
                </span>

                <div className="rb-portfolio-card-overlay">
                  <ArrowUpRight size={23} />
                </div>

              </div>

              <div className="rb-portfolio-card-details">

                <div>
                  <h3>{item.title}</h3>
                  <span>{item.category}</span>
                </div>

                <span className="rb-portfolio-card-index">
                  {item.number}
                </span>

              </div>

            </motion.article>

          ))}

        </motion.div>

      </section>


      {/* CLOSING CTA */}
      <section className="rb-portfolio-cta">

        <span className="rb-portfolio-section-label">
          YOUR NEXT LOOK STARTS HERE
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Ready to create
          <br />
          something <em>beautiful?</em>
        </motion.h2>

        <p>
          Let's bring your vision to life with a look
          made just for you.
        </p>

        <Link
          to="/booking"
          className="rb-portfolio-cta-button"
        >
          BOOK YOUR SESSION
          <ArrowUpRight size={18} />
        </Link>

      </section>

    </main>
  );
}

export default Portfolio;