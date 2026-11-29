"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "./Mark";
import { USE_CASE_NAV } from "@/lib/nav";

type L = [string, string];
type Item = { label: string; href?: string; links?: L[] };

// Main navigation. Dropdown groups match the footer columns (2026-11-29).
export const NAV: Item[] = [
  { label: "AI implementation", href: "/ai-implementation", links: [["/training", "Training"], ["/ai-implementation#agents", "Agents"], ["/ai-implementation#software", "Custom software"], ["/ai-officer", "AI Officer"], ["/free-build", "Free build"], ["/pricing", "Pricing"]] },
  { label: "How we work", href: "/how-we-work" },
  { label: "Industries", href: "/use-cases", links: [...USE_CASE_NAV.map((u): L => [`/use-cases/${u.slug}`, u.label]), ["/use-cases", "All industries"]] },
  { label: "Resources", links: [["/guides/how-to-implement-ai", "How to implement AI"], ["/guides/ai-implementation-cost", "What AI implementation costs"], ["/guides/ai-usage-policy-template", "AI usage policy starter"], ["/guides/choose-an-ai-partner", "How to choose an AI partner"], ["/why-ai", "Why AI"], ["/assessment", "AI Readiness Score"]] },
  { label: "Company", links: [["/case-studies", "Results"], ["/about", "About"], ["/contact", "Contact"]] },
  { label: "Security", href: "/security" },
];

const base = (h: string) => h.split("#")[0];
const isOn = (path: string, it: Item) =>
  (it.href && path.startsWith(it.href)) || (it.links ?? []).some(([h]) => base(h) !== "/use-cases" && path.startsWith(base(h)));

export function NvNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);
  useEffect(() => { setDrop(null); setOpen(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDrop(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`top${solid || open ? " solid" : ""}`} id="top">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Novum AI home" onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav aria-label="Main">
          {NAV.map((it) => {
            const cur = isOn(path, it) ? "page" : undefined;
            if (!it.links) return <Link key={it.label} href={it.href!} aria-current={cur}>{it.label}</Link>;
            const shown = drop === it.label;
            return (
              <div key={it.label} className={`dd${shown ? " on" : ""}`} onMouseEnter={() => setDrop(it.label)} onMouseLeave={() => setDrop(null)}
                onFocus={() => setDrop(it.label)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDrop(null); }}>
                {it.href
                  ? <Link className="ddt" href={it.href} aria-expanded={shown} aria-current={cur}>{it.label}<i aria-hidden="true" /></Link>
                  : <button type="button" className="ddt" aria-expanded={shown} aria-current={cur} onClick={() => setDrop(it.label)}>{it.label}<i aria-hidden="true" /></button>}
                <div className="ddp" hidden={!shown}>
                  <ul>
                    {it.links.map(([h, l]) => <li key={h}><Link href={h} onClick={() => setDrop(null)}>{l}</Link></li>)}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>
        <div className="tr">
          <Link className="pill" href="/contact">Start a conversation</Link>
          <button className="burger" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}><i /><i /></button>
        </div>
      </div>
      <div className="sheet" hidden={!open}>
        {NAV.map((it) => it.links ? (
          <div key={it.label} className="sg">
            <span className="meta">{it.label}</span>
            {it.links.map(([h, l]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{l}</Link>)}
          </div>
        ) : <Link key={it.label} className="sl" href={it.href!} onClick={() => setOpen(false)}>{it.label}</Link>)}
        <Link className="sl" href="/contact" onClick={() => setOpen(false)}>Start a conversation</Link>
      </div>
    </header>
  );
}
