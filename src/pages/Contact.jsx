import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Camera,
  Music2,
  MapPin,
  Phone
} from 'lucide-react';
import { Link } from 'react-router-dom';

import '../styles/contact.css';

function Contact() {
  return (
    <main className="rb-contact-page">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="rb-contact-hero">

        <motion.div
          className="rb-contact-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="rb-contact-eyebrow">
            LET'S CREATE SOMETHING BEAUTIFUL
          </span>

          <h1>
            Your beauty,
            <br />
            <em>our artistry.</em>
          </h1>

          <p>
            Every beautiful look begins with a conversation.
            Tell us what you have in mind, and let's bring
            your vision to life.
          </p>

          <a
            href="#contact-details"
            className="rb-contact-scroll"
          >
            GET IN TOUCH <span>↓</span>
          </a>
        </motion.div>

        <div className="rb-contact-hero-bottom">
          <span>01 — CONTACT</span>
          <span>BEAUTY BEGINS HERE</span>
        </div>

      </section>


      {/* =========================================
          CONTACT DETAILS
      ========================================= */}

      <section
        className="rb-contact-details"
        id="contact-details"
      >

        <div className="rb-contact-details-heading">

          <span className="rb-contact-section-label">
            THE NEXT STEP
          </span>

          <h2>
            Let's make
            <br />
            <em>it happen.</em>
          </h2>

          <p>
            For bookings, enquiries, collaborations or any
            questions about our services, reach out through
            any of the channels below.
          </p>

        </div>


        <div className="rb-contact-methods">

          {/* INSTAGRAM */}
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="rb-contact-method"
          >
            <span className="rb-contact-method-icon">
              <Camera size={20} />
            </span>

            <div>
              <span className="rb-contact-method-label">
                INSTAGRAM
              </span>

              <h3>Follow our artistry</h3>
            </div>

            <ArrowUpRight size={22} />
          </a>


          {/* TIKTOK */}
          <a
            href="https://www.tiktok.com/@_ofure5?_r=1&_d=eel27h7e5chhc4&sec_uid=MS4wLjABAAAABI19KHf5KIqFZGRKXczHv4FqIULEC0-YUu4TCqkfpljKaXmFfE1kRQhg5B7Kg_9q&share_author_id=7509852329936733204&sharer_language=en&source=h5_m&u_code=ekfi748dlfie4f&timestamp=1798486357&user_id=7509852329936733204&sec_user_id=MS4wLjABAAAABI19KHf5KIqFZGRKXczHv4FqIULEC0-YUu4TCqkfpljKaXmFfE1kRQhg5B7Kg_9q&item_author_type=1&utm_source=whatsapp&utm_campaign=client_share&utm_medium=android&share_iid=7720765323964303125&share_link_id=fcbe352e-f406-4238-b922-6bf97f220548&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb4907&social_share_type=5&share_enter_from=settings_page&item_author_type=1&enable_checksum=1"
            target="_blank"
            rel="noreferrer"
            className="rb-contact-method"
          >
            <span className="rb-contact-method-icon">
              <Music2 size={20} />
            </span>

            <div>
              <span className="rb-contact-method-label">
                TIKTOK
              </span>

              <h3>Watch our artistry</h3>
            </div>

            <ArrowUpRight size={22} />
          </a>


          {/* PHONE / WHATSAPP */}
          <a
            href="tel:+2349011018267"
            className="rb-contact-method"
          >
            <span className="rb-contact-method-icon">
              <Phone size={20} />
            </span>

            <div>
              <span className="rb-contact-method-label">
                PHONE / WHATSAPP
              </span>

              <h3>Let's have a conversation</h3>
            </div>

            <ArrowUpRight size={22} />
          </a>


          {/* LOCATION */}
          <div className="rb-contact-method">

            <span className="rb-contact-method-icon">
              <MapPin size={20} />
            </span>

            <div>
              <span className="rb-contact-method-label">
                LOCATION
              </span>

              <h3>Based in Nigeria</h3>
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="rb-contact-cta">

        <span className="rb-contact-section-label">
          YOUR MOMENT AWAITS
        </span>

        <h2>
          Ready for your
          <br />
          <em>next look?</em>
        </h2>

        <p>
          Let's create a look that makes your moment
          unforgettable.
        </p>

        <Link
          to="/booking"
          className="rb-contact-cta-button"
        >
          BOOK YOUR SESSION
          <ArrowUpRight size={17} />
        </Link>

      </section>

    </main>
  );
}

export default Contact;