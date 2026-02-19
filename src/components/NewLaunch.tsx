"use client";

import { Star, ArrowRight, CheckCircle } from "lucide-react";

const features = [
  "Adjustable bottom legs for variable disc spacing",
  "Compatible with 35-60 HP tractors",
  "Automatic reversing mechanism",
  "Heavy-duty steel construction",
  "Low maintenance design",
  "Ideal for all soil types",
];

export default function NewLaunch() {
  return (
    <section id="new-launch" className="relative overflow-hidden bg-white py-16 md:py-24">
      {/* Background decorative elements */}
      <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-farm-gold-light opacity-50 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-farm-green-light opacity-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-14 text-center">
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-farm-red/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-farm-red">
            <Star className="h-3.5 w-3.5 fill-current" />
            New Launch 2024-2025
          </span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            Automatic Reversible Disc Plough
          </h2>
          <p className="mx-auto max-w-2xl text-gray-500">
            Our flagship innovation for the 2024-2025 season. Engineered for superior tillage performance.
          </p>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-farm-gold" />
        </div>

        <div className="flex flex-col items-center gap-12 lg:flex-row">
          {/* Product image */}
          <div className="flex-1">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-farm-earth-light to-farm-gold-light p-8 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1586771107445-b3e7eb4e1b54?w=600&q=80"
                alt="Automatic Reversible Disc Plough"
                className="mx-auto h-[320px] w-full rounded-xl object-cover shadow-lg"
              />
              <div className="absolute right-4 top-4 rounded-full bg-farm-red px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                NEW
              </div>
            </div>
          </div>

          {/* Product details */}
          <div className="flex-1">
            <div className="mb-6 flex items-center gap-3">
              <span className="rounded-lg bg-farm-green-light px-3 py-1.5 text-sm font-semibold text-farm-green">
                35-60 HP
              </span>
              <span className="rounded-lg bg-farm-gold-light px-3 py-1.5 text-sm font-semibold text-farm-gold">
                Flagship Model
              </span>
            </div>

            <h3 className="mb-4 text-2xl font-bold text-gray-900">
              Next-Generation Tillage Performance
            </h3>
            <p className="mb-6 leading-relaxed text-gray-600">
              The Automatic Reversible Disc Plough represents a breakthrough in primary tillage
              technology. With its innovative automatic reversing mechanism, farmers can achieve
              consistent furrow depth and width with minimal effort. Built with heavy-duty steel
              construction, it is designed to withstand the toughest Indian farming conditions.
            </p>

            <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-farm-green" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-farm-green px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-farm-green-dark hover:shadow-lg"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+919929250039"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-farm-green px-7 py-3.5 text-sm font-bold text-farm-green transition-all hover:bg-farm-green hover:text-white"
              >
                Call for Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
