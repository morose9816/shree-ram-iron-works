"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/Truck1.jpg",
    alt: "Shree Ram Iron Works - Agricultural Implements",
  },
  {
    image: "/Truck2.jpg",
    alt: "Shree Ram Iron Works - Quality Farm Equipment",
  },
  {
    image: "/Truck3.jpg",
    alt: "Shree Ram Iron Works - Trusted by Farmers",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="relative">
        {/* Slideshow */}
        <div className="relative w-full overflow-hidden" style={{ height: "clamp(300px, 60vw, 620px)" }}>
          {slides.map((s, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === current ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={s.image}
                alt={s.alt}
                className="h-full w-full object-cover"
                onError={(e) => {
                  // Fallback to a solid colored background if image not found
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              {/* subtle dark overlay for depth */}
              <div className="absolute inset-0 bg-black/20" />
            </div>
          ))}

          {/* Navigation arrows */}
          <button
            onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}
            className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2.5 text-white backdrop-blur-sm transition-all hover:bg-white/40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => setCurrent((current + 1) % slides.length)}
            className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2.5 text-white backdrop-blur-sm transition-all hover:bg-white/40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Slide indicators */}
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === current ? "w-8 bg-white" : "w-2.5 bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scrolling marquee */}
      <div className="overflow-hidden bg-farm-green-dark py-2.5">
        <div className="animate-marquee flex whitespace-nowrap">
          {Array(2)
            .fill([
              "Established Since 1978",
              "Serving Farmers Across Rajasthan",
              "Quality Agricultural Implements",
              "Rigid & Spring Cultivators",
              "Seed Drills & Levelers",
              "Based in Nagar, Deeg, Rajasthan",
              "Call Us: +91 9829753190",
            ])
            .flat()
            .map((text, i) => (
              <span key={i} className="mx-8 text-sm font-medium text-white/90">
                ★ {text}
              </span>
            ))}
        </div>
      </div>
    </section>
  );
}
