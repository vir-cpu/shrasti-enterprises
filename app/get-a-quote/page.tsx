import type { Metadata } from "next"
import { RouteContent } from "@/components/route-content"
export const metadata: Metadata = { title: "Get a Quote | Shrasti Enterprises", description: "Configure a bulk packaging materials enquiry for factory-direct pricing from Shrasti Enterprises in Haridwar.", alternates: { canonical: "/get-a-quote" }, openGraph: { title: "Get a Quote | Shrasti Enterprises", description: "Request factory-direct packaging material pricing." } }
export default function GetAQuotePage() { return <RouteContent page="quote" /> }
