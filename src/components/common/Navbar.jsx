import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav class="navbar" id="navbar">
      <div class="container flex justify-between items-center py-4 px-6 mx-auto">
        <div class="logo">
          <Link to="/">
            <img src="/images/logo.png" alt="Aero Consultancy" />
          </Link>
        </div>

        <ul class="hidden md:flex space-x-8 items-center">
          <li>
            <Link
              to="/"
              className={
                location.pathname === "/" ? "font-bold text-[var(--gold)]" : ""
              }
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={
                location.pathname === "/about"
                  ? "font-bold text-[var(--gold)]"
                  : ""
              }
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className={
                location.pathname === "/services"
                  ? "font-bold text-[var(--gold)]"
                  : ""
              }
            >
              Services
            </Link>
          </li>
          <li>
            <Link to="/contact" class="nav-cta">
              Enquire Now
            </Link>
          </li>
        </ul>

        <button id="mobile-menu-btn" class="md:hidden" onClick={toggleMenu}>
          <svg
            class="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              id="nav-icon"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16m-7 6h7"
            ></path>
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        class={`mobile-menu-container ${isOpen ? "open" : ""}`}
      >
        <div class="flex flex-col p-6 space-y-4">
          <Link to="/" class="mobile-link" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link
            to="/about"
            class="mobile-link"
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>
          <Link
            to="/services"
            class="mobile-link"
            onClick={() => setIsOpen(false)}
          >
            Services
          </Link>
          <Link
            to="/contact"
            class="mobile-link font-bold"
            onClick={() => setIsOpen(false)}
          >
            Get Consultation
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
