import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";

export function Page({
  label,
  title,
  intro,
  photo = "field",
  children,
  next = ["Contact us", "/contact"],
}: {
  label: string;
  title: string;
  intro: string;
  photo?: string;
  children: React.ReactNode;
  next?: string[];
}) {
  return (
    <>
      <section className="banner">
        <Image
          className="scene"
          src={"/" + photo + ".webp"}
          fill
          alt=""
          priority
          unoptimized
        />
        <div className="wrap">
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
export function Figure({ name, alt }: { name: string; alt: string }) {
  const src = "/" + name + ".jpeg";
  return (
    <a className="figure" href={src} target="_blank" rel="noopener">
      <Image src={src} width={1600} height={900} alt={alt} unoptimized />
      View full size ↗
    </a>
  );
}
