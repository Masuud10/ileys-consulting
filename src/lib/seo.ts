import type { Metadata } from "next";

export const origin = "https://ileysconsulting.com";
export const siteName = "ILEYS";
export const preview = process.env.VERCEL_ENV === "preview";

export const pages = {
  "/": {
    title: "ILEYS | Research, Training & Consulting in the Horn of Africa",
    description:
      "ILEYS provides field research, third-party monitoring, evaluation and training for governments and NGOs in Somalia, Kenya, Ethiopia, South Sudan and Djibouti.",
    image: "field",
  },
  "/about": {
    title: "About ILEYS | Research & Consulting in Somalia",
    description:
      "Founded in Somalia in 2015, ILEYS brings local researchers and technical advisers together. Explore our mission, vision and principles.",
    image: "coast",
  },
  "/services": {
    title: "Research, Evaluation & Third-Party Monitoring | ILEYS",
    description:
      "Explore baseline and endline surveys, impact evaluations, third-party monitoring, independent verification and strategic consulting in the Horn of Africa.",
    image: "field",
  },
  "/training": {
    title: "MEAL, Project Management & Data Analysis Training | ILEYS",
    description:
      "Explore practical courses in MEAL, research, project management, leadership and data analysis for NGOs and public institutions in English, Somali and Kiswahili.",
    image: "workshop",
  },
  "/thematic-areas": {
    title: "Humanitarian & Development Sectors | ILEYS",
    description:
      "Explore 16 sectors where ILEYS conducts research and evaluation, including food security, health, WASH, education, climate adaptation and displacement.",
    image: "field",
  },
  "/approach": {
    title: "Field Research Methods & Data Quality Assurance | ILEYS",
    description:
      "See how ILEYS designs surveys, trains local enumerators, checks field data and validates findings with communities through a seven-step research process.",
    image: "field",
  },
  "/regions": {
    title: "Where We Work in the Horn of Africa | ILEYS",
    description:
      "Explore our field networks in Somalia, Kenya, Ethiopia, South Sudan and Djibouti and our cross-border work in the Mandera and Moyale clusters.",
    image: "coast",
  },
  "/governance": {
    title: "Leadership, Governance & Field Operations | ILEYS",
    description:
      "See how ILEYS organizes research leadership, independent quality assurance, training, operations and country teams across the Horn of Africa.",
    image: "workshop",
  },
  "/work": {
    title: "Sample Monitoring, Evaluation & Training Reports | ILEYS",
    description:
      "Explore illustrative assignments covering aid distribution, household resilience, gender assessments and training. Contact ILEYS for relevant references.",
    image: "field",
  },
  "/partners": {
    title: "Partners, Clients & Institutional Networks | ILEYS",
    description:
      "Explore the ILEYS network of government institutions, UN agencies, NGOs and research consultancies, plus our safeguarding and registration information.",
    image: "coast",
  },
  "/contact": {
    title: "Contact ILEYS | Mogadishu & Nairobi Offices",
    description:
      "Contact ILEYS in Mogadishu, Somalia or Nairobi, Kenya to discuss a research, monitoring, consulting or training assignment. Find office addresses and phone numbers.",
    image: "coast",
  },
} as const;

export type SitePath = keyof typeof pages;

const imageAlt = {
  field:
    "Illustration of a Somali field researcher speaking with a pastoralist",
  workshop: "Illustration of participants in a data analysis workshop",
  coast: "Illustration of the Mogadishu coastline",
};

export function pageMetadata(path: SitePath): Metadata {
  const { title, description, image } = pages[path];
  const url = origin + path;
  const images = [
    {
      url: origin + "/" + image + ".webp",
      width: 1983,
      height: 793,
      alt: imageAlt[image],
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
