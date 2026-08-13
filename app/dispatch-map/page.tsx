import type { Metadata } from "next"
import { RouteContent } from "@/components/route-content"
export const metadata: Metadata = { title: "Dispatch Map | Shrasti Enterprises", description: "Understand factory dispatch planning from SIDCUL Haridwar to Uttarakhand, Delhi NCR, and North India.", alternates: { canonical: "/dispatch-map" }, openGraph: { title: "Dispatch Map | Shrasti Enterprises", description: "Operational dispatch planning from Haridwar." } }
export default function DispatchMapPage() { return <RouteContent page="dispatch" /> }
