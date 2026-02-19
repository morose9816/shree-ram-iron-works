"use client";

import { Wrench, Package, Phone, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Repair & Maintenance",
    description:
      "On-site and workshop repair services for all agricultural implements. Our experienced technicians ensure minimal downtime for your equipment.",
    color: "bg-farm-green-light",
    iconColor: "text-farm-green",
  },
  {
    icon: Package,
    title: "Genuine Spare Parts",
    description:
      "Authentic spare parts for all our products. From tines and shovels to frames and disc blades — we stock a comprehensive range to keep your machinery running.",
    color: "bg-farm-gold-light",
    iconColor: "text-farm-gold",
  },
  {
    icon: Phone,
    title: "After-Sales Support",
    description:
      "Dedicated customer support for all post-purchase queries. Call us or visit our workshop for quick assistance with your Shree Ram Iron Works equipment.",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
  },
];

const spareItems = [
  "Rigid Tyne Shovels & Bolts",
  "Spring Tyne Assembly",
  "Disc Blades (Disc Harrow)",
  "Seed Drill Furrow Openers",
  "Leveller Blades",
  "Frame Sections & Brackets",
  "Bearing & Hubs",
  "Linkage Pins & Hardware",
];

export default function ServiceSpare() {
  return (
    <section id="service-spare" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section header */}
        <div className="mb-14 text-center">
          <span className="mb-2 inline-block rounded-full bg-farm-green-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-farm-green">
            Support
          </span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            Service &amp; Spare Parts
          </h2>
          <p className="mx-auto max-w-2xl text-gray-500">
            We stand behind every implement we make. Our service team and genuine spare parts
            ensure your equipment performs season after season.
          </p>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-farm-green" />
        </div>

        {/* Service cards */}
        <div className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-xl border border-gray-100 bg-gray-50 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${service.color}`}
                >
                  <Icon className={`h-6 w-6 ${service.iconColor}`} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{service.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* Spare parts list */}
        <div className="rounded-2xl border border-farm-green/20 bg-farm-green-light p-8">
          <h3 className="mb-6 text-xl font-bold text-gray-900">Available Spare Parts</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {spareItems.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 flex-shrink-0 text-farm-green" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-gray-600">
              Need a spare part not listed here? Contact us directly and we&apos;ll source it for you.
            </p>
            <a
              href="tel:+919829753190"
              className="flex-shrink-0 rounded-lg bg-farm-green px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-farm-green-dark"
            >
              Call +91 9829753190
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

