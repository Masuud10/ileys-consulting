import Link from "next/link";
import Image from "next/image";
import {
  CalendarDays,
  Globe2,
  Layers3,
  Award,
  ArrowRight,
  ChartNoAxesCombined,
  ScanSearch,
  Presentation,
} from "lucide-react";
import { Hero } from "@/components/hero";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/");

const stats = [
  ["10+", "Years of combined experience"],
  ["5", "Countries of operation"],
  ["2015", "Year established"],
  ["3", "Core service lines"],
];
const services = [
  [
    "Research & evaluation",
    "Measure how a programme changes lives, from a baseline survey to an independent impact evaluation.",
    "/services#research",
  ],
  [
    "Third-party monitoring",
    "Verify who received assistance and how projects are progressing in hard-to-reach areas.",
    "/services#monitoring",
  ],
  [
    "Consulting & training",
    "Build practical skills and develop strategies with the people who will put them to work.",
    "/services#consulting",
  ],
];
export default function Home() {
  return (
    <>
      <StructuredData path="/" />
      <Hero />
      <div className="stats wrap">
        {stats.map(([value, label], i) => {
          const Icon = [Award, Globe2, CalendarDays, Layers3][i];
          return (
            <div key={label}>
              <Icon />
              <div>
                <strong>{value}</strong>
                {label}
              </div>
            </div>
          );
        })}
      </div>
      <section className="block tint">
        <div className="wrap">
          <div className="eyebrow">What we do</div>
          <div className="heading">
            <h2>Research, training &amp; consulting</h2>
            <Link href="/services">
              All services <ArrowRight />
            </Link>
          </div>
          <div className="cards">
            {services.map(([title, desc, url], i) => {
              const Icon = [ChartNoAxesCombined, ScanSearch, Presentation][i];
              return (
                <Link href={url} key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <ArrowRight />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="block wrap split">
        <Image
          src="/coast.webp"
          width={720}
          height={500}
          sizes="(max-width: 960px) 90vw, 45vw"
          alt="Illustration of the Mogadishu coastline"
        />
        <div>
          <div className="eyebrow">About ILEYS</div>
          <h2>Rooted in the Horn of Africa</h2>
          <p>
            Founded in Somalia in 2015, ILEYS brings local researchers and
            technical advisers together. From Mogadishu, we coordinate fieldwork
            across Somalia, Kenya, Ethiopia, South Sudan and Djibouti, including
            pastoralist corridors and communities affected by displacement.
          </p>
          <div className="actions">
            <Link href="/about">
              Our story <ArrowRight />
            </Link>
            <Link href="/regions">
              Regional footprint <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="block tint">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Training</div>
            <h2>Learn from field practitioners</h2>
            <p>
              Design a mobile survey, practise interviewing or build a dashboard
              using real datasets. We tailor workshops to your team and offer
              follow-up coaching in English, Somali and Kiswahili.
            </p>
            <Link href="/training">
              View training programmes <ArrowRight />
            </Link>
          </div>
          <Image
            src="/workshop.webp"
            width={720}
            height={500}
            alt="Illustration of a training workshop"
            sizes="(max-width: 960px) 90vw, 45vw"
          />
        </div>
      </section>
      <section className="block wrap split">
        <h2>Explore our work</h2>
        <div>
          {[
            ["Priority sectors", "/thematic-areas"],
            ["Our approach", "/approach"],
            ["Sample reports", "/work"],
            ["Partners & clients", "/partners"],
            ["Governance", "/governance"],
          ].map(([label, url]) => (
            <Link key={url} className="row" href={url}>
              {label}
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
