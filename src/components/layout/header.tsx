"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
export const groups = [
  [["Home", "/"]],
  [
    ["About us", "/about"],
    ["Regional footprint", "/regions"],
    ["Governance", "/governance"],
  ],
  [
    ["Services", "/services"],
    ["Training", "/training"],
  ],
  [["Sectors", "/thematic-areas"]],
  [["Our approach", "/approach"]],
  [
    ["Our work", "/work"],
    ["Partners & clients", "/partners"],
  ],
];
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  function close() {
    setOpen(false);
    setActive("");
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={close}>
          <Image src="/sun.png" width={54} height={54} alt="" />
          <span>
            ILEYS<small>Research, Training & Consulting</small>
          </span>
        </Link>
        <nav className={open ? "opened" : ""} aria-label="Main">
          {groups.map((group) => {
            const [label, url] = group[0];
            return (
              <div
                key={url}
                className={group.some(([, u]) => u === path) ? "current" : ""}
                onMouseLeave={() => setActive("")}
              >
                <Link onClick={close} href={url}>
                  {label}
                </Link>
                {group.length > 1 && (
                  <>
                    <button
                      aria-expanded={active === url}
                      aria-label={label + " submenu"}
                      onClick={() => setActive(active === url ? "" : url)}
                    >
                      <ChevronDown size={15} />
                    </button>
                    {active === url && (
                      <div className="submenu">
                        {group.map(([name, u]) => (
                          <Link key={u} href={u} onClick={close}>
                            {name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </nav>
        <Link className="btn navy" href="/contact" onClick={close}>
          Contact us <ArrowUpRight size={18} />
        </Link>
        <button
          className="toggle"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
