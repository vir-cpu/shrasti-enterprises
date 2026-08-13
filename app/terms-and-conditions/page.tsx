import type { Metadata } from "next"
import { RouteContent } from "@/components/route-content"
export const metadata: Metadata = { title: "Terms & Conditions | Shrasti Enterprises", description: "Review the commercial terms that guide specifications, payment, dispatch, and quality claims at Shrasti Enterprises.", alternates: { canonical: "/terms-and-conditions" }, openGraph: { title: "Terms & Conditions | Shrasti Enterprises", description: "Commercial terms for Shrasti Enterprises orders." } }
export default function TermsPage() { return <RouteContent page="terms" /> }
