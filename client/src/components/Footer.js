import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">BagCraft Manufacturing</h3>
            <p className="footer-text">
              Your trusted partner for premium bulk bag solutions. Quality
              craftsmanship meets competitive pricing.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">
                <FaFacebook />
              </a>
              <a href="#" className="social-link">
                <FaTwitter />
              </a>
              <a href="#" className="social-link">
                <FaInstagram />
              </a>
              <a href="#" className="social-link">
                <FaLinkedin />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/catalog">Product Catalog</Link>
              </li>
              <li>
                <Link to="/login">Customer Portal</Link>
              </li>
              <li>
                <Link to="/register">Get Started</Link>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Services</h4>
            <ul className="footer-links">
              <li>
                <a href="#custom">Custom Orders</a>
              </li>
              <li>
                <a href="#bulk">Bulk Pricing</a>
              </li>
              <li>
                <a href="#shipping">Fast Shipping</a>
              </li>
              <li>
                <a href="#support">24/7 Support</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <FaEnvelope className="contact-icon" />
                <a href="mailto:orders@bagcraft.com">orders@bagcraft.com</a>
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </li>
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>123 Manufacturing St, City, State 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 BagCraft Manufacturing. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
