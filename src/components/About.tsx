"use client";

import { Factory, Users, Award, Calendar, MapPin } from "lucide-react";

const stats = [
  { icon: Calendar, label: "Year Established", value: "1978" },
  { icon: Users, label: "Decades of Trust", value: "45+" },
  { icon: Factory, label: "Manufacturing Hub", value: "Nagar, Deeg" },
  { icon: Award, label: "Founded By", value: "K. Garg" },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left side - images and stats */}
          <div className="flex-1">
            <div className="relative">
              {/* Main image */}
              <div className="overflow-hidden rounded-2xl shadow-xl bg-gray-900">
                <img
                  src="/ShreeRamIronWorks.jpg"
                  alt="Shree Ram Iron Works"
                  className="w-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&q=80";
                  }}
                />
              </div>
              {/* Second image thumbnail */}
              <div className="absolute -bottom-6 -right-4 h-32 w-48 overflow-hidden rounded-xl border-4 border-white shadow-xl md:-right-8">
                <img
                  src="/ShreeRamIronWorks2.jpg"
                  alt="Shree Ram Iron Works Shop"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80";
                  }}
                />
              </div>
              {/* Floating year card */}
              <div className="absolute -left-4 top-6 rounded-xl border border-gray-100 bg-white p-5 shadow-xl md:-left-8">
                <div className="text-center">
                  <div className="text-3xl font-black text-farm-green">1978</div>
                  <div className="text-xs font-semibold text-gray-500">Established</div>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-center transition-all hover:border-farm-green/20 hover:bg-farm-green-light"
                  >
                    <Icon className="mx-auto mb-2 h-5 w-5 text-farm-green" />
                    <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right side - content */}
          <div className="flex-1">
            <span className="mb-2 inline-block rounded-full bg-farm-green-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-farm-green">
              About Us
            </span>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
              Shri Ram Iron Works
            </h2>
            <div className="mb-6 h-1 w-16 rounded-full bg-farm-green" />

            <p className="mb-4 leading-relaxed text-gray-600">
              Shri Ram Irons Works was established in <strong>1978</strong> in Brijnagar, founded
              by <strong>Mr. Kashiram Garg</strong>, a visionary with deep roots in agriculture and
              metal craftsmanship. Beginning as a small workshop serving local farmers, his
              dedication to quality, honesty, and durable workmanship gradually built a reputation
              that spread across the region.
            </p>
            <p className="mb-4 leading-relaxed text-gray-600">
              Today, under the guidance of <strong>Mr. Lokesh Kumar Garg</strong>, the
              founder&apos;s son, the company continues to follow the same values while embracing
              modern manufacturing practices. Over the decades, Shri Ram Irons Works has steadily
              expanded its product capabilities, specializing in a wide range of agricultural
              implements tailored for the diverse needs of farmers in Rajasthan.
            </p>
            <p className="mb-4 leading-relaxed text-gray-600">
              From early manual fabrication setups to robust machinery and improved production
              processes, the company has grown with the trust of the farming community. Though we
              currently supply primarily within Rajasthan, the brand stands committed to serving
              more regions as we continue to scale.
            </p>
            <p className="mb-8 leading-relaxed text-gray-600">
              With a heritage spanning more than <strong>four decades</strong>, our journey remains
              rooted in one belief: to deliver reliable, long-lasting, and value-driven equipment
              that truly supports the farmer.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex items-center gap-3 rounded-lg bg-farm-green-light p-4">
                <MapPin className="h-8 w-8 text-farm-green" />
                <div>
                  <div className="text-sm font-bold text-gray-900">Made in India</div>
                  <div className="text-xs text-gray-500">Nagar, Deeg, Rajasthan</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-farm-gold-light p-4">
                <Calendar className="h-8 w-8 text-farm-gold" />
                <div>
                  <div className="text-sm font-bold text-gray-900">Est. 1978</div>
                  <div className="text-xs text-gray-500">45+ Years of Trust</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
