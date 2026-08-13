"use client"

import Link from "next/link"
import { useState } from "react"
import { InnerPageShell, InfoGrid, ctaStyle, bodyStyle, darkTokens } from "./inner-page-shell"

const products = ["BOPP Tapes", "Printed Tapes", "Stretch Films", "Strapping Rolls", "Shrink Sleeves", "LD Poly Bags", "LD Rolls", "Zipper Lock Bags", "Garbage Bags", "Measuring Caps", "Lock Ties"]
const routes = [
  { region: "Uttarakhand Hubs", centers: "SIDCUL Haridwar, Dehradun, Pantnagar", lead: "Within 12 Hours" },
  { region: "Delhi NCR", centers: "Delhi, Ghaziabad, Noida, Faridabad", lead: "1–2 Business Days" },
  { region: "North India", centers: "Punjab, Haryana, Rajasthan, Uttar Pradesh", lead: "2–4 Business Days" },
]

export function RouteContent({ page }: { page: "plant" | "materials" | "dispatch" | "quote" | "terms" }) {
  if (page === "plant") return <PlantPage />
  if (page === "materials") return <MaterialsPage />
  if (page === "dispatch") return <DispatchPage />
  if (page === "quote") return <QuotePage />
  return <TermsPage />
}

function PlantPage() {
  const items = [
    { title: "Haridwar Facility", body: "Our SIDCUL Haridwar plant is positioned close to regional industrial corridors and freight routes." },
    { title: "Production Process", body: "Film conversion, adhesive coating, slitting, printing, forming, and packing are coordinated for consistent bulk runs." },
    { title: "Quality Control", body: "Every production batch is checked against agreed specifications before release for dispatch." },
    { title: "Thickness Validation", body: "Micrometer checks validate film thickness and help maintain gauge consistency for automated packaging lines." },
    { title: "Slitting Tolerances", body: "Controlled slitting and roll handling support predictable dimensions across repeat orders." },
    { title: "Bulk Dispatch", body: "Production planning is aligned with order quantities, packaging requirements, and practical freight schedules." },
  ]
  return <InnerPageShell eyebrow="PLANT PROFILE · SIDCUL HARIDWAR" title="Manufacturing controls built for dependable bulk supply" intro="Shrasti Enterprises manufactures industrial packaging materials from its Haridwar facility, combining repeatable production controls with practical dispatch planning for North India."><InfoGrid items={items} /><p style={bodyStyle}>For procurement teams, the plant profile is a practical view of how a packaging order moves from specification to finished dispatch. Share your material, size, quantity, and application with the manufacturing team to confirm the right production route.</p><Link href="/get-a-quote" style={ctaStyle}>CONFIGURE A QUOTE →</Link></InnerPageShell>
}

function MaterialsPage() {
  return <InnerPageShell eyebrow="MATERIAL INDEX · INDUSTRIAL PACKAGING" title="Packaging materials for production, shipping, and distribution" intro="Browse tapes, films, bags, rolls, sleeves, and logistics materials available for bulk procurement."><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 14 }}>{products.map((product) => <article key={product} style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 22, background: "#FFF" }}><p style={{ color: darkTokens.gold, fontSize: 12, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 10px" }}>BULK SUPPLY</p><h2 style={{ color: darkTokens.navy, fontSize: 19, margin: 0 }}>{product}</h2><p style={{ ...bodyStyle, fontSize: 14, margin: "10px 0 0" }}>Specification-led industrial packaging material for repeat orders and distribution.</p></article>)}</div><div style={{ marginTop: 36 }}><Link href="/get-a-quote" style={ctaStyle}>REQUEST MATERIAL PRICING →</Link></div></InnerPageShell>
}

function DispatchPage() {
  const items = routes.map((route) => ({ title: route.region, body: `${route.centers}. Typical planning window: ${route.lead}.` }))
  return <InnerPageShell eyebrow="DISPATCH MAP · NORTH INDIA" title="Factory dispatch from SIDCUL Haridwar" intro="Operational freight planning from the Haridwar manufacturing facility to industrial buyers and distributors across North India. Transit windows are working estimates and depend on route, freight type, and order readiness."><InfoGrid items={items} /><p style={bodyStyle}>The dispatch team coordinates finished-goods readiness, packing format, and freight selection before release. Contact us with your delivery location and order profile for a practical dispatch discussion.</p><Link href="/get-a-quote" style={ctaStyle}>PLAN YOUR DISPATCH →</Link></InnerPageShell>
}

function QuotePage() {
  const [step, setStep] = useState(1)
  return <InnerPageShell eyebrow="COMMERCIAL RFQ CONFIGURATOR" title="Get factory-direct pricing for your next bulk order" intro="A focused quote path for bulk buyers, procurement teams, distributors, and industrial customers."><div style={{ border: "1px solid #E2E8F0", borderRadius: 16, padding: 28, background: "#FFF", maxWidth: 720 }}><p style={{ color: darkTokens.gold, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>STEP {step} OF 3</p><h2 style={{ color: darkTokens.navy }}>{step === 1 ? "Choose your material" : step === 2 ? "Share your order profile" : "Connect with the team"}</h2>{step === 1 && <select aria-label="Material" style={{ width: "100%", padding: 14 }}><option>BOPP Tapes</option>{products.slice(1).map((product) => <option key={product}>{product}</option>)}</select>}{step === 2 && <textarea aria-label="Order details" placeholder="Tell us size, quantity, application, and delivery location" style={{ width: "100%", minHeight: 130, padding: 14 }} />}{step === 3 && <p style={bodyStyle}>Call <a href="tel:+918449350005">+91 84493 50005</a> or email the team with your material specification and required quantity.</p>}<div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>{step > 1 ? <button onClick={() => setStep(step - 1)}>BACK</button> : <span />}{step < 3 ? <button onClick={() => setStep(step + 1)} style={{ ...ctaStyle, border: 0, cursor: "pointer" }}>CONTINUE →</button> : <a href="mailto:info@shrasti.com" style={ctaStyle}>EMAIL THE TEAM →</a>}</div></div></InnerPageShell>
}

function TermsPage() {
  const [open, setOpen] = useState<number | null>(0)
  const items = ["Product Specifications", "Payment Terms", "Dispatch and Transit", "Quality Claims", "Order Changes"]
  return <InnerPageShell eyebrow="LEGAL · TERMS & CONDITIONS" title="Clear terms for dependable commercial relationships" intro="These commercial principles help buyers and the Shrasti Enterprises team align on specifications, production, payment, dispatch, and quality review."><div style={{ display: "grid", gap: 10, maxWidth: 820 }}>{items.map((item, index) => <div key={item} style={{ border: "1px solid #E2E8F0", borderRadius: 10, background: "#FFF" }}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index} style={{ width: "100%", textAlign: "left", padding: 20, border: 0, background: "transparent", color: darkTokens.navy, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>{index + 1}. {item}<span style={{ float: "right", color: darkTokens.gold }}>{open === index ? "−" : "+"}</span></button>{open === index && <p style={{ ...bodyStyle, padding: "0 20px 20px", margin: 0, fontSize: 15 }}>Commercial terms are confirmed against the accepted quotation and agreed order specification. Contact the team before production if you need clarification.</p>}</div>)}</div></InnerPageShell>
}
