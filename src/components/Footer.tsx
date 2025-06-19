import { Icon } from '../design-system/Icons';
import FaqAccordion from './Accordion';
import Countdown from './Countdown';
import './Footer.css';



// Footer.jsx
export default function Footer() {
  return (

    <div className="container padding-section-medium padding-global">
      <div className="spacer-xxl"></div>
      <footer className="footer">

          <div className="footer-left">
            <h3 className="h3 text-color-action">DON’T MISS OUT</h3>
            <Countdown target={new Date('2025-08-11T00:00:00')} />
          </div>

          <div className="footer-faqs">
            <h3 className="h3">FAQ</h3>
            <div className="spacer-xl"></div>
            <FaqAccordion/>
          </div>

          <div className="footer-social">
            <span className="footer-label text-color-action-content-60">Follow us</span>
            <div className="spacer-md"></div>
            <div className="social-icons text-color-action-content-60">
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" className="icon">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5ZM12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Zm4.75-2.75a.75.75 0 1 1 0 1.5a.75.75 0 0 1 0-1.5Z" />
                </svg>
              </a>

              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" className="icon">
                  <path d="M14.5 3h-2.5c-2.5 0-4 1.3-4 3.5v2H6v3h2v9h3v-9h2.2l.3-3H11V7c0-.6.2-1 .9-1H14.5V3Z" />
                </svg>
              </a>

              <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <svg viewBox="0 0 24 24" className="icon">
                  <path d="M15.25 3H13v10.5a2.5 2.5 0 1 1-2.5-2.5c.17 0 .34.02.5.05V8.93a6 6 0 1 0 6 5.57v-5.3c.56.47 1.23.83 2 .99v-2.2a3.5 3.5 0 0 1-3.5-3.5Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <div className="spacer-md"></div>
            <a href="#">Contact Us</a>
          </div>

        </footer>
      </div>

  );
}
