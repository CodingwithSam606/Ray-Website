import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import '../styles/services.css';

const services = [
  {
    number: '01',
    title: 'Soft Glam',
    subtitle: 'EFFORTLESS BEAUTY',
    description:
      'A beautifully balanced look that enhances your natural features with soft tones, seamless blending and a refined finish.',
    image: '/images/soft-service.jpg'
  },
  {
    number: '02',
    title: 'Full Glam',
    subtitle: 'MAKE A STATEMENT',
    description:
      'A complete glam experience featuring defined eyes, flawless blending and a beautifully polished finish for your special moments.',
    image: '/images/full-glam-service.jpg'
  },
  {
    number: '03',
    title: 'Traditional Glam',
    subtitle: 'CULTURE MEETS BEAUTY',
    description:
      'A sophisticated makeup experience designed to complement your traditional attire and celebrate your special occasion.',
    image: '/images/traditional-glam.jpg'
  },
  {
    number: '04',
    title: 'Baddie Glam',
    subtitle: 'BOLD. CONFIDENT. UNFORGETTABLE.',
    description:
      'A striking glam look with defined details, beautiful finishes and the confidence to stand out wherever you go.',
    image: '/images/glam-look.jpg'
  }
];

function Services() {
  return (
    <main className="rb-services-page">

      {/* HERO */}
      <section className="rb-services-hero">

        <motion.div
          className="rb-services-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="rb-services-eyebrow">
            RAY BEAUTY ARTISTRY
          </span>

          <h1>
            Beauty is an
            <br />
            <em>experience.</em>
          </h1>

          <p>
            Every occasion deserves a beautiful look.
            Discover our makeup services, thoughtfully
            created to bring your beauty vision to life.
          </p>

          <a href="#rb-services-list" className="rb-services-scroll">
            EXPLORE OUR SERVICES
            <ArrowUpRight size={17} />
          </a>

        </motion.div>

        <div className="rb-services-hero-image">
          <img
            src="/images/baddie.jpg"
            alt="Makeup artistry by Ray Beauty"
          />
        </div>

        <div className="rb-services-hero-bottom">
          <span>01 — 04</span>
          <span>BEAUTY, REDEFINED</span>
        </div>

      </section>


      {/* INTRODUCTION */}
      <section className="rb-services-intro">

        <span className="rb-services-section-label">
          THE RAY BEAUTY EXPERIENCE
        </span>

        <div className="rb-services-intro-content">

          <h2>
            More than makeup.
            <br />
            An expression of <em>you.</em>
          </h2>

          <p>
            We believe makeup should complement your
            individuality, not hide it. Whether you prefer
            something soft and understated or bold and
            glamorous, every look is approached with
            creativity, care and attention to detail.
          </p>

        </div>

      </section>


      {/* SERVICES */}
      <section
        className="rb-services-list"
        id="rb-services-list"
      >

        <div className="rb-services-list-heading">

          <div>
            <span className="rb-services-section-label">
              WHAT WE OFFER
            </span>

            <h2>
              Our <em>services.</em>
            </h2>
          </div>

          <p>
            Find the look that speaks to you.
          </p>

        </div>


        <div className="rb-services-items">

          {services.map((service, index) => (

            <motion.article
              className="rb-services-item"
              key={service.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.1
              }}
            >

              <div className="rb-services-item-image">
                <img
                  src={service.image}
                  alt={`${service.title} by Ray Beauty`}
                  loading="lazy"
                />
              </div>

              <div className="rb-services-item-content">

                <span className="rb-services-item-number">
                  {service.number}
                </span>

                <span className="rb-services-item-subtitle">
                  {service.subtitle}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link
                  to="/booking"
                  className="rb-services-book-link"
                >
                  BOOK THIS LOOK
                  <ArrowUpRight size={18} />
                </Link>

              </div>

            </motion.article>

          ))}

        </div>

      </section>


      {/* PERSONALIZED EXPERIENCE */}
      <section className="rb-services-custom">

        <div className="rb-services-custom-content">

          <span className="rb-services-section-label">
            YOUR VISION, OUR ARTISTRY
          </span>

          <h2>
            Have something
            <br />
            <em>different in mind?</em>
          </h2>

          <p>
            Every client is different. If you have a
            particular look or inspiration in mind,
            let's create something that feels uniquely you.
          </p>

          <Link
            to="/booking"
            className="rb-services-custom-button"
          >
            LET'S CREATE YOUR LOOK
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Services;