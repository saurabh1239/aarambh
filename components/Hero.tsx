"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import { WhatsAppButton } from "@/components/WhatsAppButton";

const heroSlides = [
  {
    image: "/images/amanora-clean-hero.png",
    alt: "Amanora Park Town high-rise skyline in Pune",
    label: "Amanora special collection",
    detail: "Focused flats, shops, showrooms, and lease options around Amanora."
  },
  {
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=85",
    alt: "Premium residential property exterior",
    label: "Residential sale and rent",
    detail: "Shortlisted Pune homes matched to your budget and timeline."
  },
  {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
    alt: "Modern commercial building exterior",
    label: "Commercial advisory",
    detail: "Offices, shops, showrooms, and investment assets with clear guidance."
  }
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5200);

    return () => window.clearInterval(intervalId);
  }, []);

  const goToPrevious = () => {
    setActiveSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const goToNext = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  const currentSlide = heroSlides[activeSlide];

  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {heroSlides.map((slide, index) => (
            <div key={slide.image} className="relative h-full min-w-full">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,45,38,0.68)_0%,rgba(23,32,28,0.42)_48%,rgba(120,70,50,0.14)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.16)_0%,rgba(0,0,0,0.1)_52%,rgba(0,0,0,0.24)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(23,32,28,0)_0%,rgba(251,250,246,0.86)_100%)]" />

      <div className="absolute bottom-6 left-4 z-20 flex items-center gap-2 rounded-lg border border-white/15 bg-ink/45 px-3 py-2 shadow-card backdrop-blur sm:left-1/2 sm:-translate-x-1/2">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.label}
            type="button"
            aria-label={`Show ${slide.label}`}
            className={`h-2.5 rounded-full transition-all ${
              index === activeSlide
                ? "w-9 bg-brass-100"
                : "w-2.5 bg-white/55 hover:bg-white"
            }`}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
      <div className="absolute bottom-6 right-4 z-20 flex items-center gap-2 sm:right-6 lg:right-8">
        <button
          type="button"
          aria-label="Previous hero slide"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-white/90 text-ink shadow-card transition hover:bg-brass-100"
          onClick={goToPrevious}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next hero slide"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-white/90 text-ink shadow-card transition hover:bg-brass-100"
          onClick={goToNext}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="container-px relative z-10 flex min-h-[80vh] items-center py-16">
        <div className="grid w-full gap-10 lg:grid-cols-[1fr_340px] lg:items-end">
          <div className="max-w-3xl [text-shadow:0_3px_20px_rgba(0,0,0,0.45)]">
            <p className="inline-flex rounded-lg border border-white/18 bg-ink/22 px-4 py-2 text-sm font-semibold uppercase text-brass-100 backdrop-blur-[2px]">
              Pune residential and commercial real estate
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Find the Right Property with Aarambh Realty
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/88 sm:text-lg">
              We help buyers, sellers, tenants, investors, and businesses find
              the right residential and commercial properties with transparent
              guidance and end-to-end support.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/properties"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ink shadow-card transition hover:bg-pearl"
              >
                View Properties
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <WhatsAppButton className="sm:min-w-44" />
            </div>
          </div>

          <div className="hidden rounded-lg border border-white/16 bg-ink/24 p-5 shadow-[0_18px_56px_rgba(0,0,0,0.2)] backdrop-blur-[3px] lg:block">
            <p className="text-xs font-semibold uppercase text-brass-100">
              {currentSlide.label}
            </p>
            <p className="mt-3 text-xl font-semibold leading-7">
              {currentSlide.detail}
            </p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex gap-2">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.label}
                    type="button"
                    aria-label={`Show slide ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      index === activeSlide
                        ? "w-8 bg-brass-100"
                        : "w-2.5 bg-white/45 hover:bg-white/70"
                    }`}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>
              <p className="text-xs font-semibold text-white/70">
                0{activeSlide + 1} / 0{heroSlides.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
