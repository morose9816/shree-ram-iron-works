"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  {
    label: "Our Collection",
    href: "#collection",
    children: [
      "Rigid Cultivator/Tillage",
      "Spring Cultivator/Tillage",
      "Seed Drills",
      "Levelers",
    ],
  },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Service/Spare", href: "#service-spare" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="bg-farm-green-dark text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-2 text-xs sm:text-sm">
          <div className="flex items-center gap-4">
            <a
              href="tel:+919829753190"
              className="flex items-center gap-1.5 transition-colors hover:text-farm-gold"
            >
              <Phone className="h-3.5 w-3.5" />
              +91 9829753190
            </a>
            <a
              href="mailto:glokesh13@yahoo.com"
              className="hidden items-center gap-1.5 transition-colors hover:text-farm-gold sm:flex"
            >
              <Mail className="h-3.5 w-3.5" />
              glokesh13@yahoo.com
            </a>
          </div>
          <div className="flex items-center gap-1.5 text-white/80">
            <MapPin className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Near HP Petrol Pump, Sikari Road, Nagar, Deeg, Rajasthan</span>
            <span className="sm:hidden">Nagar, Deeg, Rajasthan</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="border-b border-farm-green/10 bg-white/95 shadow-md backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-farm-green text-xl font-black text-white shadow-sm">
              SR
            </div>
            <div className="leading-tight">
              <span className="text-lg font-bold tracking-tight text-farm-green-dark">
                SHREE RAM
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-widest text-farm-gold">
                Iron Works
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="group relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <a
                    href={link.href}
                    className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-farm-green-light hover:text-farm-green"
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </a>
                  {dropdownOpen && (
                    <div className="absolute left-0 top-full z-50 w-56 rounded-lg border border-gray-100 bg-white py-2 shadow-xl">
                      {link.children.map((child) => (
                        <a
                          key={child}
                          href="#collection"
                          className="block px-4 py-2 text-sm text-gray-600 transition-colors hover:bg-farm-green-light hover:text-farm-green"
                        >
                          {child}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-farm-green-light hover:text-farm-green"
                >
                  {link.label}
                </a>
              )
            )}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#enquiry"
              className="hidden rounded-lg bg-farm-green px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-farm-green-dark hover:shadow-md sm:inline-block"
            >
              Sales Enquiry
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-md p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-farm-green-light hover:text-farm-green"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enquiry"
              className="mt-3 block rounded-lg bg-farm-green px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Sales Enquiry
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
