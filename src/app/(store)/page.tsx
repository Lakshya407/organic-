import type { Metadata } from "next"
import { OrganicStorefront } from "@/components/storefront/organic-storefront"
import { organicStoreConfig } from "@/lib/organic-config"

export const metadata: Metadata = {
  title: `${organicStoreConfig.name} — ${organicStoreConfig.tagline}`,
  description:
    "Explore Indian textiles, reusable canvas totes, wooden gifts, snacks, and kitchen spices for export. Contact Nature’s Basket for a bulk quote.",
  alternates: { canonical: "/" },
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q } = await searchParams
  const query = typeof q === "string" ? q : ""
  return <OrganicStorefront key={query} initialQuery={query} />
}
