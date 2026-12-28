import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { StructuredData } from "./structured-data";
import { Illustration } from "./illustration";
import { pages, type SitePath } from "@/lib/seo";

export function Page({
  label,
  title,
  intro,
  path,
  children,
  next = ["Contact us", "/contact"],
}: {
  label: string;
  title: string;
  intro: string;
  path: SitePath;
  children: React.ReactNode;
  next?: string[];
}) {
  const image = pages[path].image;
  return (
    <>
      <StructuredData path={path} />
      <section className={image === "coast" ? "banner" : "banner illustrated"}>
        {image === "coast" && (
          <Image
            className="scene"
            src={"/" + pages[path].image + ".webp"}
            fill
            alt=""
            preload
            sizes="100vw"
          />
        )}
        <div className="wrap">
          {image !== "coast" && <Illustration name={image} preload />}
          <div className="eyebrow">{label}</div>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </section>
      <div className="wrap content">
        {children}
        <div className="actions">
          <Link className="btn" href={next[1]}>
            {next[0]} <ArrowRight size={18} />
          </Link>
          <a href="/profile.pdf" download>
            Download company profile
          </a>
        </div>
      </div>
    </>
  );
}
export function List({
  title,
  items,
  fold = false,
}: {
  title: string;
  items: string[][];
  fold?: boolean;
}) {
  return (
    <section>
      <h2>{title}</h2>
      {items.map(([name, copy, id], i) =>
        fold ? (
          <details key={name}>
            <summary>
              {name}
              <Plus />
            </summary>
            <p>{copy}</p>
          </details>
        ) : (
          <article id={id} key={name}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <h3>{name}</h3>
            <p>{copy}</p>
          </article>
        ),
      )}
    </section>
  );
}

const figureSizes = {
  "institutional-guarantee": [1280, 720],
  region: [1662, 744],
  "training-pillars": [1781, 1072],
  "thematic-sectors": [1587, 1432],
  "delivery-cycle": [1690, 1133],
  "merl-methodology": [1780, 1354],
  governance: [1729, 1438],
  partners: [1745, 1251],
} as const;

export function Figure({
  name,
  alt,
}: {
  name: keyof typeof figureSizes;
  alt: string;
}) {
  const src = "/" + name + ".jpeg";
  const [width, height] = figureSizes[name];
  return (
    <figure className="figure">
      <a href={src} target="_blank" rel="noopener">
        <Image src={src} width={width} height={height} alt={alt} unoptimized />
        View full size ↗
      </a>
    </figure>
  );
}
