"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

const gold = "#D4AF37"
const goldLight = "#F2C94C"
const navy = "#0B1F3A"
const ink = "#111827"
const muted = "#5B6472"

export type InnerPageProps = {
  eyebrow: string
  title: string
  intro: string
  children: React.ReactNode
}

const links = [
  ["Plant Profile", "/plant-profile"],
  ["Material Index", "/material-index"],
  ["Dispatch Map", "/dispatch-map"],
  ["Get a Quote", "/get-a-quote"],
  ["Terms & Conditions", "/terms-and-conditions"],
]

export function InnerPageShell({ eyebrow, title, intro, children }: InnerPageProps) {
  const [dark, setDark] = useState(false)
  const bg = dark ? "#070B12" : "#F7F8FA"
  const surface = dark ? "#0E1623" : "#FFFFFF"
  const text = dark ? "#F8FAFC" : ink
  const body = dark ? "#C7D0DC" : muted

  return <div style={{ minHeight: "100vh", background: bg, color: text, fontFamily: "Arial, sans-serif" }}>
    <header style={{ background: dark ? "#05070B" : "#0A0A0A", position: "sticky", top: 0, zIndex: 10 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", minHeight: 72, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <Link href="/" aria-label="Shrasti Enterprises home"><Image src="/shrasti-enterprises-logo.png" alt="Shrasti Enterprises" width={92} height={58} style={{ objectFit: "contain" }} /></Link>
        <nav className="inner-nav" aria-label="Primary navigation">{links.map(([label, href]) => <Link key={href} href={href} style={{ color: "#D1D5DB", fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", textDecoration: "none" }}>{label}</Link>)}</nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}><button onClick={() => setDark(!dark)} aria-label="Toggle color theme" style={{ background: "transparent", border: "1px solid #59616C", color: "#FFF", borderRadius: 8, padding: "8px 10px", cursor: "pointer" }}>{dark ? "Light" : "Dark"}</button><Link href="/get-a-quote" style={{ background: goldLight, color: navy, borderRadius: 10, padding: "12px 18px", fontSize: 12, fontWeight: 800, textDecoration: "none" }}>REQUEST QUOTE</Link></div>
      </div>
    </header>
    <main>
      <section style={{ padding: "clamp(72px, 10vw, 128px) 24px 64px", background: dark ? "linear-gradient(135deg, #0B1F3A, #070B12)" : "linear-gradient(135deg, #FFFFFF, #F1F4F7)", borderBottom: `1px solid ${dark ? "#243247" : "#E2E8F0"}` }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}><p style={{ color: gold, fontSize: 12, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 18 }}>{eyebrow}</p><h1 style={{ maxWidth: 820, fontSize: "clamp(38px, 6vw, 74px)", lineHeight: 1.05, letterSpacing: "-0.04em", margin: 0, color: text }}>{title}</h1><p style={{ maxWidth: 700, color: body, fontSize: 18, lineHeight: 1.7, margin: "24px 0 0" }}>{intro}</p></div>
      </section>
      <section style={{ maxWidth: 1040, margin: "0 auto", padding: "64px 24px 96px" }}>{children}</section>
    </main>
    <footer style={{ background: dark ? "#05070B" : navy, color: "#D1D5DB", padding: "42px 24px" }}><div style={{ maxWidth: 1040, margin: "0 auto", display: "flex", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}><div><strong style={{ color: "#FFF" }}>SHRASTI ENTERPRISES</strong><p style={{ maxWidth: 380, lineHeight: 1.6, fontSize: 14 }}>Industrial packaging materials manufactured and dispatched from SIDCUL Haridwar.</p></div><div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>{links.slice(0, 4).map(([label, href]) => <Link key={href} href={href} style={{ color: "#D1D5DB", textDecoration: "none", fontSize: 13 }}>{label}</Link>)}</div></div></footer>
    <style>{`.inner-nav{display:flex;gap:22px;align-items:center}@media(max-width:900px){.inner-nav{display:none}}`}</style>
  </div>
}

export function InfoGrid({ items, dark = false }: { items: { title: string; body: string }[]; dark?: boolean }) {
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18 }}>{items.map((item) => <article key={item.title} style={{ background: dark ? "#142033" : "#FFF", border: `1px solid ${dark ? "#263B56" : "#E2E8F0"}`, borderRadius: 14, padding: 24 }}><h2 style={{ color: gold, fontSize: 20, margin: "0 0 10px" }}>{item.title}</h2><p style={{ color: dark ? "#CBD5E1" : muted, lineHeight: 1.7, margin: 0 }}>{item.body}</p></article>)}</div>
}

export const ctaStyle = { display: "inline-flex", background: `linear-gradient(135deg, ${gold}, ${goldLight})`, color: navy, padding: "14px 22px", borderRadius: 10, fontWeight: 800, textDecoration: "none", fontSize: 13, letterSpacing: "0.04em" }

export const bodyStyle = { color: muted, fontSize: 17, lineHeight: 1.8, maxWidth: 760 }

export const darkTokens = { gold, goldLight, navy }
