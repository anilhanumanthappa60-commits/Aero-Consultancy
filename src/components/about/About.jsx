import React from "react";
import { Link } from "react-router-dom";
import useScrollAnimation from "../../hooks/useScrollAnimation";

const About = () => {
  useScrollAnimation();

  return (
    <>
      <header
        class="hero relative isolate"
        style={{
          height: "100vh",
          minHeight: "400px",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600"
          alt="About Us Background"
          class="absolute inset-0 w-full h-full object-cover -z-20"
          fetchPriority="high"
        />
        <div class="absolute inset-0 bg-[#0a192f]/80 -z-10"></div>
        <div class="hero-content">
          <h1 class="fade-in-up">
            About <span class="highlight">Aero Consultancy</span>
          </h1>
          <p class="fade-in-up-delay">
            Your trusted partner in navigating the real estate landscape since
            2015.
          </p>
        </div>
      </header>

      <section class="py-20 bg-white">
        <div class="max-w-6xl mx-auto px-6">
          <div class="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div class="reveal">
              <h2 class="section-title mb-6">Who We Are</h2>
              <p class="text-gray-600 mb-4 text-lg leading-relaxed">
                Aero Consultancy is a premier real estate advisory firm
                dedicated to empowering clients with data-driven insights and
                strategic guidance. We bridge the gap between dreams and reality
                in the residential, commercial, and industrial sectors.
              </p>
              <p class="text-gray-600 text-lg leading-relaxed">
                With a strong network of over 21+ leading developers and
                expertise across 4 major sectors, we ensure that every
                transaction is transparent, secure, and value-accretive.
              </p>
            </div>
            <div class="reveal">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800"
                alt="Office Meeting"
                class="rounded-2xl shadow-2xl"
                width="800"
                height="600"
                loading="lazy"
              />
            </div>
          </div>

          <div class="grid md:grid-cols-2 gap-8">
            <div class="service-card reveal text-center">
              <div class="flex justify-center mb-6">
                <div class="w-16 h-16 bg-[var(--light-gray)] rounded-full flex items-center justify-center text-[var(--gold)]">
                  <svg
                    class="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                </div>
              </div>
              <h3 class="text-2xl font-bold mb-4">Our Mission</h3>
              <p class="text-gray-600">
                To provide transparent, ethical, and personalized real estate
                solutions that create lasting value for our clients, partners,
                and communities.
              </p>
            </div>
            <div class="service-card reveal text-center">
              <div class="flex justify-center mb-6">
                <div class="w-16 h-16 bg-[var(--light-gray)] rounded-full flex items-center justify-center text-[var(--gold)]">
                  <svg
                    class="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    ></path>
                  </svg>
                </div>
              </div>
              <h3 class="text-2xl font-bold mb-4">Our Vision</h3>
              <p class="text-gray-600">
                To be the most trusted and preferred real estate advisory firm
                in India, known for our integrity, expertise, and
                customer-centric approach.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-20 bg-gray-50">
        <div class="max-w-6xl mx-auto px-6">
          <div class="text-center mb-16 reveal">
            <h2 class="section-title">Our Core Values</h2>
            <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
              Our culture is built on a foundation of trust and excellence.
            </p>
          </div>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="service-card reveal">
              <h3 class="text-xl font-bold mb-3">Integrity First</h3>
              <p class="text-gray-600">
                We believe in doing the right thing, always. Honest advice and
                ethical practices are the pillars of our reputation.
              </p>
            </div>
            <div class="service-card reveal">
              <h3 class="text-xl font-bold mb-3">Client-Centric</h3>
              <p class="text-gray-600">
                Your goals are our priority. We tailor our strategies to meet
                your specific investment and lifestyle needs.
              </p>
            </div>
            <div class="service-card reveal">
              <h3 class="text-xl font-bold mb-3">Market Mastery</h3>
              <p class="text-gray-600">
                Deep local knowledge combined with data analytics allows us to
                spot opportunities others might miss.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-20 bg-white">
        <div class="max-w-6xl mx-auto px-6 text-center">
          <h2 class="section-title mb-12 reveal">Leadership</h2>
          <div class="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden reveal border border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800"
              alt="Founder"
              class="w-full h-64 object-cover"
              width="400"
              height="256"
              loading="lazy"
            />
            <div class="p-8">
              <h3 class="text-2xl font-bold text-[var(--navy)]">Anil H</h3>
              <p class="text-[var(--gold)] font-bold mb-4">
                Principal Consultant
              </p>
              <p class="text-gray-600">
                With over a decade of experience in the Bangalore real estate
                market, Anil has helped hundreds of families and investors find
                their perfect property matches.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-20 bg-[#0A192F] text-white text-center relative overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-full bg-[var(--gold)] opacity-5"></div>
        <div class="max-w-4xl mx-auto px-6 relative z-10 reveal">
          <h2 class="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Real Estate Journey?
          </h2>
          <p class="text-slate-300 mb-8 text-lg">
            Whether you are buying, selling, or investing, expert advice is just
            a click away.
          </p>
          <Link
            to="/contact"
            class="btn-primary inline-block hover:bg-white hover:text-[#0A192F]"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;
