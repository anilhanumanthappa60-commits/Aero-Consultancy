import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer class="bg-[#0A192F] text-white pt-20 pb-10 border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div class="space-y-6">
          <h4 class="footer-headings">Our Vision</h4>
          <p class="text-slate-400 leading-relaxed footertext">
            Providing strategic, data-driven real estate advisory services for
            residential, commercial, and industrial sectors since 2015.
          </p>
        </div>

        <div>
          <h4 class="footer-headings">Quick Links</h4>
          <ul class="space-y-4 text-slate-400 text-sm">
            <li>
              <Link to="/" class="footer-links">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" class="footer-links">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" class="footer-links">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" class="footer-links">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="footer-headings">Our Verticals</h4>
          <ul class="space-y-4 text-slate-400 text-sm">
            <li>
              <Link to="/services" class="footer-links">
                Residential Advisory
              </Link>
            </li>
            <li>
              <Link to="/services" class="footer-links">
                Commercial Real Estate
              </Link>
            </li>
            <li>
              <Link to="/services" class="footer-links">
                Industrial Land
              </Link>
            </li>
            <li>
              <Link to="/services" class="footer-links">
                Plot Valuation
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="footer-headings">Get in Touch</h4>
          <ul class="space-y-4 text-slate-400 text-sm">
            <li class="flex items-center gap-3">
              <a class="footer-links" href="mailto:anil.hblr@gmail.com">
                anil.hblr@gmail.com
              </a>
            </li>
            <li class="flex items-center gap-3">
              <a class="footer-links" href="tel:+91 9742411242">
                +91 9742411242
              </a>
            </li>
            <li class="flex items-center gap-3">Bangalore, India</li>
          </ul>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 text-center md:text-left">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-slate-500 text-s footer-links">
            © 2025 Aero Consultancy. All rights reserved.
          </p>
          <div class="flex gap-6 text-xs text-slate-500">
            <a href="#" class="footer-links">
              Privacy Policy
            </a>
            <a href="#" class="footer-links">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
