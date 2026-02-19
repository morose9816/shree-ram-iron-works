"use client";

import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, Twitter, Linkedin } from "lucide-react";

const productLinks = [
  "Rigid Cultivator/Tillage",
  "Spring Cultivator/Tillage",
  "Seed Drills",
  "Levelers",
];

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Collection", href: "#collection" },
  { label: "About Us", href: "#about" },
  { label: "Sales Enquiry", href: "#enquiry" },
  { label: "Service/Spare", href: "#service-spare" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-farm-green text-lg font-black text-white">
                SR
              </div>
              <div className="leading-tight">
                <span className="text-base font-bold text-white">SHREE RAM</span>
                <span className="block text-[9px] font-medium uppercase tracking-widest text-farm-gold">
                  Iron Works
                </span>
              </div>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-gray-400">
              Trusted manufacturer of agricultural implements since 1978. Serving farmers
              across Rajasthan with durable, reliable equipment.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href=""
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all hover:bg-farm-green hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Products
            </h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#collection"
                    className="text-sm text-gray-400 transition-colors hover:text-farm-green"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-farm-green"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+919829753190"
                className="flex items-start gap-3 text-sm text-gray-400 transition-colors hover:text-farm-green"
              >
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-farm-green" />
                +91 - 9829753190
              </a>
              <a
                href="mailto:glokesh13@yahoo.com"
                className="flex items-start gap-3 text-sm text-gray-400 transition-colors hover:text-farm-green"
              >
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-farm-green" />
                glokesh13@yahoo.com
              </a>
              <a
                href="mailto:Shreeramironworks@yahoo.com"
                className="flex items-start gap-3 text-sm text-gray-400 transition-colors hover:text-farm-green"
              >
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-farm-green" />
                Shreeramironworks@yahoo.com
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-farm-green" />
                <div>
                  <p className="font-semibold text-gray-300">Main Office:</p>
                  <p>Near HP Petrol Pump, Sikari Road,</p>
                  <p>Nagar, Deeg, Rajasthan – 321205</p>
                  <p className="mt-1 font-semibold text-gray-300">Branch:</p>
                  <p>Near Railway Puliya, Sikari Road,</p>
                  <p>Nagar, Deeg, Rajasthan – 321205</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-farm-green" />
                Mon - Sat: 9:00 AM - 6:00 PM
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-gray-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Shree Ram Iron Works. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="transition-colors hover:text-gray-300">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-gray-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
