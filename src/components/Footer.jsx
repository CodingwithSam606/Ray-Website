import { Link } from 'react-router-dom';
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="site-footer">

      {/* MAIN FOOTER */}
      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            RAY BEAUTY
            <span>THE ART OF BEAUTY</span>
          </Link>

          <p>
            Enhancing natural beauty through artistry,
            creativity and a touch of elegance.
          </p>

          {/* SOCIAL MEDIA */}
          <div className="footer-socials">

            {/* TIKTOK */}
            <a
              href="https://www.tiktok.com/@_ofure5?_r=1&_d=eel27h7e5chhc4&sec_uid=MS4wLjABAAAABI19KHf5KIqFZGRKXczHv4FqIULEC0-YUu4TCqkfpljKaXmFfE1kRQhg5B7Kg_9q&share_author_id=7509852329936733204&sharer_language=en&source=h5_m&u_code=ekfi748dlfie4f&timestamp=1798486357&user_id=7509852329936733204&sec_user_id=MS4wLjABAAAABI19KHf5KIqFZGRKXczHv4FqIULEC0-YUu4TCqkfpljKaXmFfE1kRQhg5B7Kg_9q&item_author_type=1&utm_source=whatsapp&utm_campaign=client_share&utm_medium=android&share_iid=7720765323964303125&share_link_id=fcbe352e-f406-4238-b922-6bf97f220548&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb4907&social_share_type=5&share_enter_from=settings_page&item_author_type=1&enable_checksum=1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit TikTok"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 8.5a7 7 0 0 1-4-1.3V16a5 5 0 1 1-5-5c.3 0 .7 0 1 .1v3a2 2 0 1 0 2 2V2h3a4 4 0 0 0 3 3.5v3Z" />
              </svg>
              <span className="sr-only">TikTok</span>
            </a>

          </div>

        </div>

        {/* EXPLORE LINKS */}
        <div className="footer-links">

          <h3>EXPLORE</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About the Artist</Link>
          <Link to="/portfolio">Our Work</Link>
          <Link to="/services">Services</Link>

        </div>

        {/* INFORMATION LINKS */}
        <div className="footer-links">

          <h3>INFORMATION</h3>

          <Link to="/booking">Book an Appointment</Link>
          <Link to="/contact">Contact Us</Link>

        </div>

        {/* CONTACT */}
        <div className="footer-contact">

          <h3>GET IN TOUCH</h3>

          <span>CALL OR WHATSAPP</span>

          <a
            href="tel:+2349011018267"
            className="footer-phone"
          >
            +234 901 101 8267
          </a>

          <a
            href="https://wa.me/2349011018267"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            CHAT ON WHATSAPP ↗
          </a>

        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">

        <span>
          © {new Date().getFullYear()} RAY BEAUTY. ALL RIGHTS RESERVED.
        </span>

        <a
          href="#top"
          className="footer-back-top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            });
          }}
        >
          BACK TO TOP ↑
        </a>

        <span>BEAUTY IN EVERY DETAIL.</span>

      </div>

    </footer>
  );
}

export default Footer;