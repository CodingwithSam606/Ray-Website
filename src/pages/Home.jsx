import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDown,
  MoveUpRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

import '../styles/home.css';

const services = [
  {
    number: '01',
    title: 'Baddie Glam',
    description: 'Bold, flawless beauty with defined features and a confident finish.',
    image: '/images/glam-look.jpg'
  },
  {
    number: '02',
    title: 'Soft Glam',
    description: 'A refined, effortless look with beautifully blended details.',
    image: '/images/soft-service.jpg'
  },
  {
    number: '03',
    title: 'Full Glam',
    description: 'A polished, glamorous look with striking details.',
    image: '/images/full-glam-service.jpg'
  },
  {
    number: '04',
    title: 'Traditional Glam',
    description: 'Beautifully crafted makeup for traditional occasions and celebrations.',
    image: '/images/traditional-glam.jpg'
  },
  {
    number: '05',
    title: 'Full Glam',
    description: 'An elegant, statement look with a focus on sophistication and style.',
    image: '/images/gele-makeup.jpg'
  }
];

function Home() {
  const [currentSection, setCurrentSection] = useState(1);
  const [counterIdle, setCounterIdle] = useState(false);

  const idleTimer = useRef(null);

  // DYNAMIC SECTION TRACKER
  useEffect(() => {
    const sections = document.querySelectorAll('.home-page > section');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Array.from(sections).indexOf(entry.target);

            if (index !== -1) {
              setCurrentSection(index + 1);
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // COUNTER IDLE ANIMATION
  useEffect(() => {
    const handleScroll = () => {
      setCounterIdle(false);

      clearTimeout(idleTimer.current);

      idleTimer.current = setTimeout(() => {
        setCounterIdle(true);
      }, 2500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    idleTimer.current = setTimeout(() => {
      setCounterIdle(true);
    }, 2500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(idleTimer.current);
    };
  }, []);

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-container">

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <span className="hero-eyebrow">
              THE ART OF BEAUTY & ELEGANCE
            </span>

            <h1>
              Beauty is an
              <span> Art.</span>
              <br />
              Make it
              <em> Yours.</em>
            </h1>

            <p className="hero-description">
              Enhancing your natural beauty through thoughtful artistry,
              refined techniques and a passion for making every moment
              unforgettable.
            </p>

            <div className="hero-actions">
              <Link to="/booking" className="hero-primary-btn">
                BOOK YOUR SESSION
                <ArrowUpRight size={17} />
              </Link>

              <Link to="/portfolio" className="hero-secondary-btn">
                EXPLORE PORTFOLIO
              </Link>
            </div>

          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
          >
            <div className="hero-image-wrapper">
              <img
                src="/images/hero-makeup.jpg"
                alt="Luxury makeup artistry"
                className="hero-image"
              />
            </div>

            <div className="hero-image-caption">
              <span>BEAUTY IN EVERY DETAIL</span>
              <span>EST. 2026</span>
            </div>

            <div className="hero-image-decoration">
              R
            </div>
          </motion.div>

        </div>

        <a href="#introduction" className="hero-scroll">
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown size={15} />
        </a>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="intro-section" id="introduction">

        <span className="section-eyebrow">
          MORE THAN JUST MAKEUP
        </span>

        <h2>
          Every face tells a story.
          <br />
          <em>Let's make yours unforgettable.</em>
        </h2>

        <p>
          Beauty is personal. Every look is thoughtfully created to
          celebrate individuality, confidence and the beauty that
          already exists within you.
        </p>

        <a href="/#artist" className="intro-link">
          DISCOVER THE ARTIST
          <ArrowUpRight size={16} />
        </a>

      </section>

      {/* FEATURED PORTFOLIO SECTION */}
      <section className="featured-portfolio">

        <div className="portfolio-heading">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">
              THE ARTISTRY
            </span>

            <h2>
              Beauty, captured
              <br />
              <em>in every detail.</em>
            </h2>
          </motion.div>

          <Link to="/portfolio" className="portfolio-view-all">
            VIEW FULL PORTFOLIO
            <ArrowUpRight size={17} />
          </Link>

        </div>

        <div className="portfolio-grid">

          {/* TRADITIONAL LOOK */}
          <motion.div
            className="portfolio-card portfolio-card-large"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/images/traditional-glam.jpg"
              alt="Traditional makeup artistry"
            />

            <div className="portfolio-card-overlay">
              <span>01 / CULTURE & BEAUTY</span>
              <h3>Traditional Glam</h3>
              <Link to="/portfolio">
                EXPLORE LOOK
                <MoveUpRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* SOFT GLAM */}
          <motion.div
            className="portfolio-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <img
              src="/images/soft-service.jpg"
              alt="Soft glam makeup"
            />

            <div className="portfolio-card-overlay">
              <span>02 / EFFORTLESS ELEGANCE</span>
              <h3>Soft Glam</h3>
              <Link to="/portfolio">
                EXPLORE LOOK
                <MoveUpRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* FULL GLAM */}
          <motion.div
            className="portfolio-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img
              src="/images/full-glam-service.jpg"
              alt="Full glam makeup"
            />

            <div className="portfolio-card-overlay">
              <span>03 / STATEMENT BEAUTY</span>
              <h3>Full Glam</h3>
              <Link to="/portfolio">
                EXPLORE LOOK
                <MoveUpRight size={16} />
              </Link>
            </div>
          </motion.div>

        </div>

      </section>

      {/* SERVICES PREVIEW SECTION */}
      <section className="services-preview">

        <div className="services-heading">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">
              WHAT WE OFFER
            </span>

            <h2>
              The art of looking
              <br />
              <em>and feeling beautiful.</em>
            </h2>
          </motion.div>

          <p>
            Every occasion deserves a beautiful look.
            Discover makeup experiences thoughtfully created
            to complement your style and personality.
          </p>

        </div>

        <div className="services-grid">

          {services.map((service, index) => (

            <motion.div
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1
              }}
            >

              <div className="service-image">

                <img
                  src={service.image}
                  alt={service.title}
                />

                <span className="service-number">
                  {service.number}
                </span>

              </div>

              <div className="service-content">

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link to="/services" className="service-link">
                  EXPLORE SERVICE
                  <ArrowUpRight size={15} />
                </Link>

              </div>

            </motion.div>

          ))}

        </div>

        <div className="services-footer">
          <Link to="/services">
            DISCOVER ALL SERVICES
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </section>

      {/* ABOUT THE ARTIST SECTION */}
      <section className="artist-section" id="artist">

        <motion.div
          className="artist-image-wrapper"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >

          <img
            src="/images/artist-portrait.jpg"
            alt="The makeup artist behind RAY BEAUTY"
            className="artist-image"
          />

          <div className="artist-image-label">
            RAY BEAUTY
            <span>THE ARTIST</span>
          </div>

        </motion.div>

        <motion.div
          className="artist-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >

          <span className="section-eyebrow">
            THE ARTIST BEHIND THE BRUSH
          </span>

          <h2>
            A passion for beauty.
            <br />
            <em>An eye for detail.</em>
          </h2>

          <p>
            At RAY BEAUTY, makeup is more than an art.
            It is a way of expressing individuality,
            celebrating confidence and bringing out
            the beauty in every person.
          </p>

          <p>
            Every look is created with intention,
            creativity and attention to the smallest details.
            Because every client deserves to feel exceptional.
          </p>

          <Link to="/about" className="artist-link">
            DISCOVER MY STORY
            <ArrowUpRight size={17} />
          </Link>

          <span className="artist-signature">
            RAY BEAUTY
          </span>

        </motion.div>

      </section>

      {/* BOOKING CTA SECTION */}
      <motion.section
        className="booking-cta"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="booking-cta-content">

          <span className="section-eyebrow">
            YOUR BEAUTY EXPERIENCE AWAITS
          </span>

          <h2>
            Every occasion deserves
            <br />
            <em>a beautiful you.</em>
          </h2>

          <p>
            From intimate celebrations to unforgettable milestones,
            let us create a look that makes you feel extraordinary.
          </p>

          <Link to="/booking" className="booking-cta-button">
            BOOK YOUR APPOINTMENT
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <div className="booking-cta-decoration">
          R
        </div>
      </motion.section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section">

        <motion.div
          className="testimonials-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            KIND WORDS
          </span>

          <h2>
            Beauty is better
            <br />
            <em>when shared.</em>
          </h2>

          <p>
            Every beautiful experience leaves a lasting impression.
            Here's what our clients have to say.
          </p>
        </motion.div>

        <div className="testimonials-grid">

          {[
            {
              number: '01',
              quote: 'The entire experience was amazing. My makeup was flawless, elegant and exactly what I wanted.',
              name: 'Client Review',
              occasion: 'SPECIAL OCCASION'
            },
            {
              number: '02',
              quote: 'I felt so beautiful and confident. The attention to detail was incredible. I will definitely be coming back.',
              name: 'Client Review',
              occasion: 'SOFT GLAM'
            },
            {
              number: '03',
              quote: 'From the first conversation to the final look, everything was beautiful. Absolutely loved my experience.',
              name: 'Client Review',
              occasion: 'BRIDAL GLAM'
            }
          ].map((review, index) => (

            <motion.div
              className="testimonial-card"
              key={review.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.15
              }}
            >

              <span className="testimonial-number">
                {review.number}
              </span>

              <span className="testimonial-quote-mark">
                “
              </span>

              <p className="testimonial-quote">
                {review.quote}
              </p>

              <div className="testimonial-divider" />

              <div className="testimonial-client">
                <span>{review.name}</span>
                <small>{review.occasion}</small>
              </div>

            </motion.div>

          ))}

        </div>

      </section>

      {/* DYNAMIC SECTION COUNTER */}
      <div
        className={`section-counter ${counterIdle ? 'counter-idle' : ''}`}
        aria-live="polite"
      >
        <span className="section-counter-current">
          {String(currentSection).padStart(2, '0')}
        </span>

        <span className="section-counter-divider">—</span>

        <span className="section-counter-total">07</span>
      </div>

    </main>
  );
}

export default Home;