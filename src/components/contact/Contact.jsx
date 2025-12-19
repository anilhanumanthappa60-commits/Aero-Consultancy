import React, { useState } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";

const Contact = () => {
  useScrollAnimation();
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult("Sending...");

    const formData = new FormData(e.target);

    // TODO: Replace this URL with your actual Google Apps Script Web App URL
    const scriptURL =
      "https://script.google.com/macros/s/AKfycbwewQ0YnHlOxLJNEN7AcbYDwKAiDCWbLWyn4s5uYhXkgoAqM0Yumu1X0A1BVX56Q6cy/exec";

    try {
      const response = await fetch(scriptURL, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setResult("Form Submitted Successfully!");
        e.target.reset();
      } else {
        setResult("Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Error!", error.message);
      setResult("Error sending message. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <header
        class="hero"
        style={{
          height: "100vh",
          minHeight: "400px",
          backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.8), rgba(10, 25, 47, 0.8)), url("https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1600")`,
        }}
      >
        <div class="hero-content">
          <h1 class="fade-in-up">
            Get in <span class="highlight">Touch</span>
          </h1>
          <p class="fade-in-up-delay">
            We are here to help you with all your real estate needs.
          </p>
        </div>
      </header>

      <section id="contact" class="py-20 bg-[#0A192F] relative overflow-hidden">
        <div class="absolute top-0 left-0 w-64 h-64 opacity-10 blur-[100px]"></div>
        <div class="max-w-6xl mx-auto px-6 relative z-10">
          <div class="bg-white rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div class="lg:w-2/5 bg-[#0A192F] p-8 text-white flex flex-col justify-center">
              <span class="font-bold tracking-widest uppercase text-sm mb-4">
                Contact Us
              </span>
              <h2 class="text-3xl font-bold mb-6 font-serif">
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
              <form
                id="google-sheet-form"
                class="grid grid-cols-1 md:grid-cols-2 gap-4"
                onSubmit={handleSubmit}
              >
                <div class="md:col-span-2">
                  <label class="block text-xs font-bold uppercase text-slate-500 mb-2 ml-1">
                    Profile Type
                  </label>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {["Buyer", "Seller", "Agent", "Land Owner"].map((type) => (
                      <label key={type} class="cursor-pointer">
                        <input
                          type="radio"
                          name="user_type"
                          value={type}
                          class="peer hidden"
                          defaultChecked={type === "Buyer"}
                        />
                        <div class="text-center p-2 rounded-xl border-2 border-gray-200 transition-all duration-300 ease-in-out text-sm font-bold peer-checked:bg-[var(--gold)] peer-checked:border-[var(--gold)] peer-checked:text-white">
                          {type}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  name="full_name"
                  placeholder="Full Name"
                  class="enhanced-input"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  class="enhanced-input"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  class="enhanced-input"
                  required
                />
                <select
                  name="service_type"
                  class="enhanced-input"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Choose Property Type
                  </option>
                  <option>Residential Property</option>
                  <option>Commercial Property</option>
                  <option>Lands & Plots</option>
                  <option>Industrial Property</option>
                </select>
                <textarea
                  name="message"
                  placeholder="How can we help you?"
                  class="md:col-span-2 enhanced-input h-24 resize-none"
                ></textarea>

                <div class="md:col-span-2">
                  <button
                    type="submit"
                    id="submit-btn"
                    disabled={isSubmitting}
                    class={`w-full bg-[#0A192F] text-white font-bold py-3 rounded-2xl shadow-xl transition-all transform ${
                      isSubmitting
                        ? "opacity-70 cursor-not-allowed"
                        : "hover:-translate-y-1"
                    }`}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                  </button>
                  {result && (
                    <div class="text-center mt-4 font-bold text-[var(--navy)]">
                      {result}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
