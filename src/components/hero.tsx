"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Illustration } from "./illustration";
import { ArrowRight, ArrowLeft, Download } from "lucide-react";
const slides = [
  [
    "field",
    "Research, training & consulting",
    "Evidence that drives",
    "lasting change.",
    "ILEYS helps governments and NGOs across the Horn of Africa evaluate programmes, verify aid delivery and train field teams.",
    "Explore services",
    "/services",
  ],
  [
    "workshop",
    "Practical training",
    "Skills built for",
    "the field.",
    "Learn from practitioners who design surveys, manage projects and evaluate programmes across the region.",
    "Explore training",
    "/training",
  ],
  [
    "coast",
    "Regional footprint",
    "Local expertise in",
    "five countries.",
    "From our headquarters in Mogadishu, we coordinate field teams across Somalia, Kenya, Ethiopia, South Sudan and Djibouti.",
    "Where we work",
    "/regions",
  ],
] as const;
export function Hero() {
  const [index, setIndex] = useState(0);
  const [photo, label, title, accent, copy, cta, url] = slides[index];
  return (
    <section
      className={photo === "coast" ? "hero" : "hero illustrated"}
      aria-label="ILEYS highlights"
    >
      {photo === "coast" && (
        <Image
          className="scene"
          key={photo}
          src={"/" + photo + ".webp"}
          alt=""
          fill
          preload={index === 0}
          sizes="100vw"
        />
      )}
      <div className="wrap heroInner">
        {photo !== "coast" && (
          <Illustration name={photo} preload={index === 0} />
        )}
        <div aria-live="polite">
          <div className="eyebrow">{label}</div>
          <h1>
            {title}
            <br />
            <em>{accent}</em>
          </h1>
          <p>{copy}</p>
        </div>
        <div className="actions">
          <Link href={url} className="btn">
            {cta}
            <ArrowRight size={19} />
          </Link>
          <a
            className="btn outline"
            href="/profile.pdf"
            download="ILEYS-Company-Profile.pdf"
          >
            <Download size={18} />
            Company profile
          </a>
        </div>
        <div className="controls">
          <span>0{index + 1}</span>
          <div className="track">
            <div style={{ width: ((index + 1) * 100) / slides.length + "%" }} />
          </div>
          03
          <button
            aria-label="Previous slide"
            onClick={() => setIndex((index + 2) % 3)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => setIndex((index + 1) % 3)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
