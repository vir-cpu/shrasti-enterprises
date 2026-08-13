import type { Metadata } from "next"
import { RouteContent } from "@/components/route-content"
export const metadata: Metadata = { title: "Plant Profile | Shrasti Enterprises", description: "Explore Shrasti Enterprises' Haridwar manufacturing facility, production controls, quality checks, and bulk dispatch capabilities.", alternates: { canonical: "/plant-profile" }, openGraph: { title: "Plant Profile | Shrasti Enterprises", description: "Manufacturing and quality controls from SIDCUL Haridwar." } }
export default function PlantProfilePage() { return <RouteContent page="plant" /> }
