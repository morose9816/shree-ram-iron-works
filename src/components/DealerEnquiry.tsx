"use client";

import { Send, Phone, User, MapPin, Mail, MessageSquare } from "lucide-react";

export default function DealerEnquiry() {
  return (
    <section id="dealer" className="bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Left - Info */}
          <div className="flex-1">
            <span className="mb-2 inline-block rounded-full bg-farm-green-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-farm-green">
              Get In Touch
            </span>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
              Contact Us
            </h2>
            <div className="mb-6 h-1 w-16 rounded-full bg-farm-green" />

            <div className="mb-8 space-y-4">
              {/* Main Office */}
              <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-farm-green-light">
                  <MapPin className="h-5 w-5 text-farm-green" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Main Office</h4>
                  <p className="text-sm text-gray-500">
                    Near HP Petrol Pump, Sikari Road, Nagar, Deeg, Rajasthan – 321205, India
                  </p>
                </div>
              </div>
              {/* Branch */}
              <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-farm-green-light">
                  <MapPin className="h-5 w-5 text-farm-green" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Branch</h4>
                  <p className="text-sm text-gray-500">
                    Near Railway Puliya, Sikari Road, Nagar, Deeg, Rajasthan – 321205, India
                  </p>
                </div>
              </div>
              {/* Phone */}
              <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-farm-gold-light">
                  <Phone className="h-5 w-5 text-farm-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Telephone</h4>
                  <a href="tel:+919829753190" className="text-sm font-semibold text-farm-green hover:text-farm-green-dark">
                    +91 - 9829753190
                  </a>
                </div>
              </div>
              {/* Emails */}
              <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-farm-green-light">
                  <Mail className="h-5 w-5 text-farm-green" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email</h4>
                  <p className="text-xs text-gray-400 mb-0.5">General Enquiry</p>
                  <a href="mailto:glokesh13@yahoo.com" className="block text-sm text-farm-green hover:text-farm-green-dark">
                    glokesh13@yahoo.com
                  </a>
                  <p className="text-xs text-gray-400 mt-2 mb-0.5">Sales &amp; Marketing</p>
                  <a href="mailto:Shreeramironworks@yahoo.com" className="block text-sm text-farm-green hover:text-farm-green-dark">
                    Shreeramironworks@yahoo.com
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <a
              href="https://share.google/HRuUxBIYsuX5IsfkD"
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-xl border border-gray-200 shadow-sm transition-opacity hover:opacity-90"
            >
              <iframe
                title="Shree Ram Iron Works Location"
                src="https://maps.google.com/maps?q=Near+HP+Petrol+Pump+Sikari+Road+Nagar+Deeg+Rajasthan+321205&output=embed"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>
          </div>

          {/* Right - Form */}
          <div className="flex-1" id="enquiry">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg md:p-8">
              <h3 className="mb-1 text-xl font-bold text-gray-900">Sales Enquiry</h3>
              <p className="mb-6 text-sm text-gray-500">
                Interested in our products? Fill in the details and we&apos;ll get back to you.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! We will contact you soon.");
                }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Your name"
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 transition-colors focus:border-farm-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm-green/20"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 transition-colors focus:border-farm-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm-green/20"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 transition-colors focus:border-farm-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm-green/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Product Interest
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <select className="w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 transition-colors focus:border-farm-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm-green/20">
                      <option>Select a product category</option>
                      <option>Rigid Cultivator/Tillage</option>
                      <option>Spring Cultivator/Tillage</option>
                      <option>Seed Drills</option>
                      <option>Levelers</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Message</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <textarea
                      rows={4}
                      placeholder="Tell us about your requirements..."
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 transition-colors focus:border-farm-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm-green/20"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-farm-green px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-farm-green-dark hover:shadow-lg"
                >
                  <Send className="h-4 w-4" />
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
