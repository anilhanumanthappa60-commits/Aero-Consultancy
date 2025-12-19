import React from "react";
import { Link } from "react-router-dom";

import useScrollAnimation from "../../hooks/useScrollAnimation";

const Home = () => {
  useScrollAnimation();

  return (
    <>
      <header id="home" class="hero relative isolate">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600"
          alt="Modern Architecture"
          class="absolute inset-0 w-full h-full object-cover -z-20"
          fetchPriority="high"
        />
        <div class="absolute inset-0 bg-[#0a192f]/80 -z-10"></div>
        <div class="hero-content cursor-pointer">
          <h1 class="fade-in-up">
            Strategic Property <br />
            <span class="highlight">Advisory Services</span>
          </h1>
          <p class="fade-in-up-delay">
            Expert guidance for Buyers, Sellers, Agents, and Land Owners across
            Residential, Commercial, and Industrial sectors.
          </p>
          <div class="fade-in-up-delay-2">
            <Link to="/contact" class="btn-primary">
              Book Consultation
            </Link>
            <Link to="/services" class="btn-secondary">
              Properties Type
            </Link>
          </div>
        </div>
      </header>

      <section id="about" class="py-20 bg-white">
        <div class="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="section-title">
              Verified Opportunities, Trusted Transactions
            </h2>
            <p class="text-gray-600 mb-6">
              We collaborate with well-established developers to ensure
              transparency. Our strong network allows us to match client
              requirements with credible projects across all real estate
              sectors.
            </p>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <strong class="text-5xl">21+</strong>
                <p>Leading Developers</p>
              </div>
              <div>
                <strong class="text-5xl">4</strong>
                <p>Advisory Sectors</p>
              </div>
            </div>
            <Link to="/about" class="btn-primary mt-5">
              More About Us....
            </Link>
          </div>
          <div class="reveal">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800"
              alt="Real Estate"
              class="rounded-2xl shadow-2xl"
              width="800"
              height="600"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section class="py-20 bg-white relative overflow-hidden border-t border-gray-100">
        <div class="max-w-6xl mx-auto px-6">
          <div class="text-center mb-16 reveal">
            <h2 class="section-title">How We Work</h2>
            <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
              Our 4-step advisory process ensures you get the best deal with
              zero hassle.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {/* Step 1 */}
            <div class="reveal group">
              <div class="w-20 h-20 mx-auto bg-blue-50 rounded-full flex items-center justify-center text-[var(--navy)] mb-6 group-hover:bg-[var(--gold)] group-hover:text-white transition-all duration-300 shadow-lg">
                <svg
                  class="w-10 h-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.013 8.013 0 01-5.45-2.152C5.45 19.85 2 16.28 2 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
                  ></path>
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">1. Consultation</h3>
              <p class="text-sm text-gray-500">
                Understanding your requirements, budget, and investment goals.
              </p>
            </div>
            {/* Step 2 */}
            <div class="reveal group" style={{ transitionDelay: "100ms" }}>
              <div class="w-20 h-20 mx-auto bg-blue-50 rounded-full flex items-center justify-center text-[var(--navy)] mb-6 group-hover:bg-[var(--gold)] group-hover:text-white transition-all duration-300 shadow-lg">
                <svg
                  class="w-10 h-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  ></path>
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">2. Market Analysis</h3>
              <p class="text-sm text-gray-500">
                Identifying high-potential properties and conducting valuation
                checks.
              </p>
            </div>
            {/* Step 3 */}
            <div class="reveal group" style={{ transitionDelay: "200ms" }}>
              <div class="w-20 h-20 mx-auto bg-blue-50 rounded-full flex items-center justify-center text-[var(--navy)] mb-6 group-hover:bg-[var(--gold)] group-hover:text-white transition-all duration-300 shadow-lg">
                <svg
                  class="w-10 h-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">3. Verification</h3>
              <p class="text-sm text-gray-500">
                Legal due diligence, RERA checks, and document verification.
              </p>
            </div>
            {/* Step 4 */}
            <div class="reveal group" style={{ transitionDelay: "300ms" }}>
              <div class="w-20 h-20 mx-auto bg-blue-50 rounded-full flex items-center justify-center text-[var(--navy)] mb-6 group-hover:bg-[var(--gold)] group-hover:text-white transition-all duration-300 shadow-lg">
                <svg
                  class="w-10 h-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  ></path>
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">4. Closing</h3>
              <p class="text-sm text-gray-500">
                Negotiation, registration assistance, and final handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" class="py-20 bg-gray-50">
        <div class="max-w-6xl mx-auto px-6">
          <h2 class="section-title text-center mb-16 reveal">
            Property Services
          </h2>
          {/* Residential */}
          <div class="flex flex-col md:flex-row gap-12 items-center mb-24 reveal">
            <div class="md:w-1/2 relative group">
              <div class="absolute -inset-4 bg-[var(--gold)] opacity-20 rounded-3xl transform rotate-3 group-hover:rotate-0 transition-all duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1170&auto=format&fit=crop"
                alt="Residential Real Estate"
                class="relative rounded-2xl shadow-2xl w-full h-80 object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div class="md:w-1/2">
              <div class="flex items-center gap-3 mb-4">
                <span class="p-2 bg-blue-100 text-[var(--navy)] rounded-lg">
                  <svg
                    class="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    ></path>
                  </svg>
                </span>
                <h3 class="text-3xl font-bold text-[var(--navy)]">
                  Residential Advisory
                </h3>
              </div>
              <p class="text-gray-600 mb-6 leading-relaxed">
                Finding a home is more than just a transaction; it's about
                finding the right environment for your lifestyle. We specialize
                in premium residential properties, offering access to exclusive
                pre-launch offers and ready-to-move-in homes.
              </p>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Luxury Apartments &
                  Penthouses
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Gated Community
                  Villas
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> RERA-Approved
                  Residential Plots
                </li>
              </ul>
            </div>
          </div>

          {/* Commercial */}
          <div class="flex flex-col md:flex-row-reverse gap-12 items-center mb-24 reveal">
            <div class="md:w-1/2 relative group">
              <div class="absolute -inset-4 bg-[var(--gold)] opacity-20 rounded-3xl transform -rotate-3 group-hover:rotate-0 transition-all duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1170&q=80"
                alt="Commercial Real Estate"
                class="relative rounded-2xl shadow-2xl w-full h-80 object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div class="md:w-1/2">
              <div class="flex items-center gap-3 mb-4">
                <span class="p-2 bg-blue-100 text-[var(--navy)] rounded-lg">
                  <svg
                    class="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    ></path>
                  </svg>
                </span>
                <h3 class="text-3xl font-bold text-[var(--navy)]">
                  Commercial Advisory
                </h3>
              </div>
              <p class="text-gray-600 mb-6 leading-relaxed">
                Maximize your business potential with strategic commercial
                investments. We help you identify high-yield properties in prime
                business districts.
              </p>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Grade A Office
                  Spaces
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Retail Showrooms &
                  High Street
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Co-working Spaces
                </li>
              </ul>
            </div>
          </div>

          {/* Industrial */}
          <div class="flex flex-col md:flex-row gap-12 items-center mb-24 reveal">
            <div class="md:w-1/2 relative group">
              <div class="absolute -inset-4 bg-[var(--gold)] opacity-20 rounded-3xl transform rotate-3 group-hover:rotate-0 transition-all duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1170&q=80"
                alt="Industrial Real Estate"
                class="relative rounded-2xl shadow-2xl w-full h-80 object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div class="md:w-1/2">
              <div class="flex items-center gap-3 mb-4">
                <span class="p-2 bg-blue-100 text-[var(--navy)] rounded-lg">
                  <svg
                    class="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    ></path>
                  </svg>
                </span>
                <h3 class="text-3xl font-bold text-[var(--navy)]">
                  Industrial & Warehousing
                </h3>
              </div>
              <p class="text-gray-600 mb-6 leading-relaxed">
                Optimizing logistics and manufacturing capabilities with
                state-of-the-art industrial infrastructure.
              </p>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Warehousing &
                  Logistics Parks
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Manufacturing Units
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Industrial Land
                </li>
              </ul>
            </div>
          </div>

          {/* Land */}
          <div class="flex flex-col md:flex-row-reverse gap-12 items-center reveal">
            <div class="md:w-1/2 relative group">
              <div class="absolute -inset-4 bg-[var(--gold)] opacity-20 rounded-3xl transform -rotate-3 group-hover:rotate-0 transition-all duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1332&q=80"
                alt="Land and Plots"
                class="relative rounded-2xl shadow-2xl w-full h-80 object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div class="md:w-1/2">
              <div class="flex items-center gap-3 mb-4">
                <span class="p-2 bg-blue-100 text-[var(--navy)] rounded-lg">
                  <svg
                    class="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </span>
                <h3 class="text-3xl font-bold text-[var(--navy)]">
                  Land & Plot Advisory
                </h3>
              </div>
              <p class="text-gray-600 mb-6 leading-relaxed">
                Secure your legacy with strategic land acquisitions. We
                facilitate transparent deals for agricultural and
                non-agricultural land.
              </p>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Joint Development
                  Proposals
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Agricultural & Farm
                  Lands
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-[var(--gold)]">✓</span> Commercial Land
                  Parcels
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="py-16 bg-white overflow-hidden border-y border-gray-100">
        <p class="text-center text-m font-bold uppercase tracking-widest text-gray-400 mb-8">
          Associated With Leading Developers
        </p>
        <div class="marquee">
          <div class="marquee-content">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/thumb/5/50/Prestige_Group.svg/960px-Prestige_Group.svg.png"
              alt="Prestige Group"
              width="150"
              height="80"
              loading="lazy"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/260125_REVISED_FINAL_LODHA_LOGO.png/500px-260125_REVISED_FINAL_LODHA_LOGO.png"
              alt="Lodha Group"
              width="150"
              height="80"
              loading="lazy"
            />
            <img
              src="https://www.centuryrealestate.in/assets/images/global/century-50-years.svg"
              alt="Century Real Estate"
              width="150"
              height="80"
              loading="lazy"
            />
            <img
              src="https://sattvagroup.com/wp-content/uploads/2022/12/Sattva-White-opt.gif"
              alt="Sattva Group"
              width="150"
              height="80"
              loading="lazy"
            />
            <img
              src="https://goyalco.com/wp-content/uploads/2020/07/Goyal-Logo-222.png"
              alt="Goyal & Co"
              width="150"
              height="80"
              loading="lazy"
            />
            <img
              src="https://assetzproperty-222d9.kxcdn.com/assets/frontend/img/logo.svg"
              alt="Assetz Property"
              width="150"
              height="80"
              loading="lazy"
            />
            <img
              src="https://www.casagrand.co.in/wp-content/uploads/2021/07/Casagrand-Logo1.png?ver=1.211"
              alt="Casa Grande"
              width="150"
              height="80"
              loading="lazy"
            />
            <img
              src="https://sumadhuragroup.com/images/logo.png"
              alt="Sumadhura"
              width="150"
              height="80"
              loading="lazy"
            />
            <img
              src="https://www.dsmaxproperties.com/wp-content/uploads/2025/09/cropped-New-logo.png"
              alt="DS Max"
              width="150"
              height="80"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section id="contact" class="py-12 bg-[#0A192F] relative overflow-hidden">
        <div class="absolute top-0 left-0 w-64 h-64 opacity-10 blur-[100px]"></div>
        <div class="max-w-6xl mx-auto px-6 relative z-10">
          <div class="bg-white rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div class="lg:w-2/5 bg-[#0A192F] p-8 text-white flex flex-col justify-center">
              <span class="font-bold tracking-widest uppercase text-sm mb-4">
                Contact Us
              </span>
              <h2 class="text-3xl font-bold mb-6 font-serif text-[var(--gold)]">
                Let’s Discuss Your <span>Real Estate</span> Goals
              </h2>
              <div class="space-y-6">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-2xl flex items-center justify-center border">
                    <svg
                      class="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-bold">Expert Analysis</h4>
                    <p class="text-sm text-slate-400">
                      Detailed project comparison and valuation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div class="lg:w-3/5 p-6 md:p-10 bg-gray-50">
              <div class="text-center">
                <h3 class="text-xl font-bold mb-4">Ready to proceed?</h3>
                <Link
                  to="/contact"
                  class="btn-primary w-full block text-center"
                >
                  Go to Enquiry Form
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
