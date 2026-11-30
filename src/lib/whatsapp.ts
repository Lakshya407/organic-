import { organicStoreConfig } from "@/lib/organic-config"
import type { StorefrontProduct } from "@/data/products"

function createWhatsAppUrl(message: string): string {
  return `/api/whatsapp?text=${encodeURIComponent(message)}`
}

export function createProductQuoteUrl(product: StorefrontProduct): string {
  const message = [
    "Hello! I’d like a bulk export quote from " + organicStoreConfig.name + ".",
    "",
    "Product: " + product.name,
    "Pack size: " + product.packSize,
    "Estimated quantity: ",
    "Destination country: ",
    "Packaging or other requirements: ",
    "",
    "Please share availability, lead time, and a quote.",
  ].join("\n")

  return createWhatsAppUrl(message)
}

export function createAlliedInquiryUrl(): string {
  return createWhatsAppUrl(
    "Hello! I’d like to enquire about allied products for export.\n\nProduct or requirement: \nEstimated quantity: \nDestination country: "
  )
}

export function createInquiryUrl(): string {
  return createWhatsAppUrl(
    `Hello! I’d like to discuss a bulk export enquiry with ${organicStoreConfig.name}.`
  )
}
