"use client";

import { Sprout, Disc3, Wheat, LayoutList } from "lucide-react";

const categories = [
  {
    name: "Rigid Cultivator / Tillage",
    description:
      "Heavy duty rigid tyne cultivators ideal for hard and medium soils. Tines are directly mounted on the frame for maximum strength and durability. Available for tractors from 15 HP to 70 HP.",
    icon: Sprout,
    models: ["9 Tyne Rigid Cultivator", "11 Tyne Rigid Cultivator", "19 Tyne Heavy Duty Model"],
    hp: "15–70 HP",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconBg: "bg-emerald-100",
    link: "https://www.agriimplements.com/rigid-tiller.htm",
  },
  {
    name: "Spring Cultivator / Tillage",
    description:
      "Spring-loaded tyne cultivators for efficient seed-bed preparation. Works to aerating and loosening soil up to 9 inches depth. Options available for different soil conditions.",
    icon: Wheat,
    models: ["5 Tyne Spring Cultivator", "9 Tyne Spring Cultivator", "11 Tyne USA Model"],
    hp: "15–70 HP",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    iconBg: "bg-amber-100",
    link: "https://www.agriimplements.com/spring-loaded-tiller.htm",
  },
  {
    name: "Seed Drills",
    description:
      "Precision seed placement for efficient and uniform seeding. Designed for accurate depth control and consistent spacing across all crop types.",
    icon: LayoutList,
    models: ["Seed cum Fertilizer Drill", "Multi Crop Row Planter", "Single Disc Seed Drill"],
    hp: "35–40 HP",
    color: "bg-lime-50 text-lime-700 border-lime-200",
    iconBg: "bg-lime-100",
    link: "https://www.agriimplements.com/spring-loaded-tiller.htm",
  },
  {
    name: "Levelers",
    description:
      "Heavy duty land levellers for uniform field surfaces. Essential for improved water distribution, better crop establishment, and reduced soil erosion.",
    icon: Disc3,
    models: ["Heavy Duty Land Leveller", "Laser Land Leveller", "Terracer Blade"],
    hp: "35–80 HP",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    iconBg: "bg-blue-100",
    link: "https://www.agriimplements.com/heavy-duty-land-leveller.htm",
  },
];

export default function Collection() {
  return (
    <section id="collection" className="bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section header */}
        <div className="mb-14 text-center">
          <span className="mb-2 inline-block rounded-full bg-farm-green-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-farm-green">
            Our Products
          </span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            Our Collection
          </h2>
          <p className="mx-auto max-w-2xl text-gray-500">
            Quality agricultural implements crafted for Indian farmers. Built to last, designed to perform.
          </p>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-farm-green" />
        </div>

        {/* Product grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.name}
                className={`group relative overflow-hidden rounded-xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${cat.color}`}
              >
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${cat.iconBg}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-1.5 text-lg font-bold text-gray-900">{cat.name}</h3>
                <p className="mb-3 text-sm leading-relaxed text-gray-500">{cat.description}</p>

                <div className="mb-3">
                  <span className="inline-block rounded-md bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
                    {cat.hp}
                  </span>
                </div>

                <ul className="space-y-1.5 mb-4">
                  {cat.models.map((model) => (
                    <li key={model} className="flex items-start gap-2 text-xs text-gray-600">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-farm-green" />
                      {model}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-2">
                  <a
                    href="#enquiry"
                    className="inline-block text-sm font-semibold text-farm-green transition-colors hover:text-farm-green-dark"
                  >
                    Enquire Now →
                  </a>
                  <a
                    href={cat.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-gray-400 transition-colors hover:text-farm-green"
                  >
                    View Specifications ↗
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
