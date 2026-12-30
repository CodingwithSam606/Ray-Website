import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  User,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react';

import '../styles/booking.css';

function Booking() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    location: '',
    message: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello RAY BEAUTY, I would like to make a booking.

Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Date: ${formData.date}
Preferred Time: ${formData.time}
Location: ${formData.location}
Additional Details: ${formData.message || 'None'}
    `;

    const whatsappNumber = '2349011018267';

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <main className="rb-booking-page">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="rb-booking-hero">

        <motion.div
          className="rb-booking-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="rb-booking-eyebrow">
            YOUR BEAUTY EXPERIENCE STARTS HERE
          </span>

          <h1>
            Let's create
            <br />
            <em>your moment.</em>
          </h1>

          <p>
            Whether it's a special occasion or simply a moment
            to feel extraordinary, we'd love to be part of it.
            Reserve your appointment with RAY BEAUTY.
          </p>

          <a
            href="#booking-form"
            className="rb-booking-scroll"
          >
            RESERVE YOUR SESSION
            <span>↓</span>
          </a>
        </motion.div>

        <div className="rb-booking-hero-bottom">
          <span>01 — BOOKING</span>
          <span>YOUR MOMENT, OUR ARTISTRY</span>
        </div>

      </section>


      {/* =========================================
          BOOKING INTRODUCTION
      ========================================= */}

      <section className="rb-booking-intro">

        <span className="rb-booking-section-label">
          THE EXPERIENCE
        </span>

        <h2>
          Beauty is personal.
          <br />
          <em>Your appointment should be too.</em>
        </h2>

        <p>
          Share a few details about the look you have in mind.
          We'll review your request and get in touch to confirm
          availability and discuss the details of your session.
        </p>

      </section>


      {/* =========================================
          BOOKING FORM
      ========================================= */}

      <section
        className="rb-booking-section"
        id="booking-form"
      >

        <div className="rb-booking-form-heading">

          <span className="rb-booking-section-label">
            MAKE IT OFFICIAL
          </span>

          <h2>
            Reserve your
            <br />
            <em>appointment.</em>
          </h2>

          <p>
            Complete the form below to send us your booking request.
          </p>

        </div>


        <form
          className="rb-booking-form"
          onSubmit={handleSubmit}
        >

          {/* PERSONAL INFORMATION */}

          <div className="rb-booking-form-section">

            <div className="rb-booking-form-section-heading">
              <span>01</span>
              <h3>Personal information</h3>
            </div>


            <div className="rb-booking-fields">

              <div className="rb-booking-field">
                <label htmlFor="fullName">
                  FULL NAME
                </label>

                <div className="rb-booking-input-wrap">
                  <User size={17} />

                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>


              <div className="rb-booking-field">
                <label htmlFor="email">
                  EMAIL ADDRESS
                </label>

                <div className="rb-booking-input-wrap">
                  <Mail size={17} />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>


              <div className="rb-booking-field">
                <label htmlFor="phone">
                  PHONE NUMBER
                </label>

                <div className="rb-booking-input-wrap">
                  <Phone size={17} />

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

            </div>

          </div>


          {/* APPOINTMENT DETAILS */}

          <div className="rb-booking-form-section">

            <div className="rb-booking-form-section-heading">
              <span>02</span>
              <h3>Appointment details</h3>
            </div>


            <div className="rb-booking-fields">

              <div className="rb-booking-field full-width">
                <label htmlFor="service">
                  SELECT YOUR SERVICE
                </label>

                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Choose your desired look
                  </option>

                  <option value="Soft Glam">
                    Soft Glam
                  </option>

                  <option value="Full Glam">
                    Full Glam
                  </option>

                  <option value="Traditional Glam">
                    Traditional Glam
                  </option>

                  <option value="Baddie Glam">
                    Baddie Glam
                  </option>
                </select>
              </div>


              <div className="rb-booking-field">
                <label htmlFor="date">
                  PREFERRED DATE
                </label>

                <div className="rb-booking-input-wrap">
                  <CalendarDays size={17} />

                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
              </div>


              <div className="rb-booking-field">
                <label htmlFor="time">
                  PREFERRED TIME
                </label>

                <div className="rb-booking-input-wrap">
                  <Clock3 size={17} />

                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>


              <div className="rb-booking-field full-width">
                <label htmlFor="location">
                  APPOINTMENT LOCATION
                </label>

                <div className="rb-booking-input-wrap">
                  <MapPin size={17} />

                  <input
                    type="text"
                    id="location"
                    name="location"
                    placeholder="Where would you like your appointment?"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

            </div>

          </div>


          {/* ADDITIONAL INFORMATION */}

          <div className="rb-booking-form-section">

            <div className="rb-booking-form-section-heading">
              <span>03</span>
              <h3>Tell us more</h3>
            </div>


            <div className="rb-booking-field full-width">
              <label htmlFor="message">
                ADDITIONAL DETAILS
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us about your occasion, preferred look or any special requests..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

          </div>


          {/* SUBMIT */}

          <div className="rb-booking-submit">

            <p>
              Submitting this form sends a booking request.
              Your appointment is only confirmed after RAY BEAUTY
              contacts you.
            </p>

            <button
              type="submit"
              className="rb-booking-submit-button"
            >
              SEND BOOKING REQUEST
              <ArrowUpRight size={18} />
            </button>

          </div>

        </form>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="rb-booking-cta">

        <span className="rb-booking-section-label">
          A LITTLE SOMETHING EXTRA
        </span>

        <h2>
          Have a special
          <br />
          <em>request?</em>
        </h2>

        <p>
          For unique looks, special occasions or group bookings,
          feel free to reach out directly.
        </p>

        <a
          href="https://www.tiktok.com/@_ofure5?_r=1&_d=eel27h7e5chhc4&sec_uid=MS4wLjABAAAABI19KHf5KIqFZGRKXczHv4FqIULEC0-YUu4TCqkfpljKaXmFfE1kRQhg5B7Kg_9q&share_author_id=7509852329936733204&sharer_language=en&source=h5_m&u_code=ekfi748dlfie4f&timestamp=1798486357&user_id=7509852329936733204&sec_user_id=MS4wLjABAAAABI19KHf5KIqFZGRKXczHv4FqIULEC0-YUu4TCqkfpljKaXmFfE1kRQhg5B7Kg_9q&item_author_type=1&utm_source=whatsapp&utm_campaign=client_share&utm_medium=android&share_iid=7720765323964303125&share_link_id=fcbe352e-f406-4238-b922-6bf97f220548&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb4907&social_share_type=5&share_enter_from=settings_page&item_author_type=1&enable_checksum=1"
          target="_blank"
          rel="noreferrer"
          className="rb-booking-cta-button"
        >
          CONTACT US
          <ArrowUpRight size={17} />
        </a>

      </section>

    </main>
  );
}

export default Booking;