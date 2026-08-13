import type { Metadata } from "next"
import { RouteContent } from "@/components/route-content"
export const metadata: Metadata = { title: "Material Index | Shrasti Enterprises", description: "Browse industrial packaging materials including BOPP tapes, stretch films, bags, sleeves, rolls, and logistics products.", alternates: { canonical: "/material-index" }, openGraph: { title: "Material Index | Shrasti Enterprises", description: "Industrial packaging materials for bulk procurement." } }
export default function MaterialIndexPage() { return <RouteContent page="materials" /> }
