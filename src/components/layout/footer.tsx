"use client";
import Link from "next/link";
import { groups } from "./header";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <h3>ILEYS</h3>Research, Training and Consulting Company
            <br />
            Mogadishu, Somalia · Nairobi, Kenya
          </div>
          {[
            groups.slice(1, 2),
            groups.slice(2, 5),
            [...groups.slice(5), [["Contact us", "/contact"]]],
          ].map((list, i) => (
            <div key={i}>
              {list.flat().map(([label, url]) => (
                <Link key={url} href={url}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="end">
          © {new Date().getFullYear()} ILEYS{" "}
          <a href="mailto:ileys.rtcc@gmail.com">ileys.rtcc@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
