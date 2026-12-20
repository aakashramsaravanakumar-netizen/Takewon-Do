"use client";

import { useEffect, useState } from "react";

const images = Array.from({ length: 22 }, (_, i) => i + 1)
  .filter((num) => num !== 3 && num !== 4)
  .map((num) => `/gallery/${num}.jpg`);

export default function PhotoSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-slide left every 2 seconds
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="w-full py-12 bg-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-6">
          <span className="inline-block px-4 py-1 text-xs font-semibold tracking-wider text-teal-700 bg-teal-50 rounded-full uppercase">
            Training Moments
          </span>
        </div>

        {/* Sliding Window */}
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {images.map((src, idx) => (
              <div key={idx} className="w-full flex-shrink-0">
                <img
                  src={src}
                  alt={`Training photo ${idx + 1}`}
                  className="w-full h-[320px] sm:h-[420px] md:h-[480px] object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Indicator Dots */}
        <div className="flex justify-center flex-wrap gap-2 mt-4">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                current === idx ? "w-6 bg-teal-600" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}