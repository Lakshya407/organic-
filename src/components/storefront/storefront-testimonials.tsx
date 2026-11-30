import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Demo customer A",
    product: "Organic Turmeric",
    quote: "The 250 g size fits neatly in my pantry, and the product page made it easy to find.",
  },
  {
    name: "Demo customer B",
    product: "Block-Printed Bedsheets & Curtains",
    quote: "Seeing the bedding and curtains together helped me picture the print in my room.",
  },
  {
    name: "Demo customer C",
    product: "Wooden Trays, Bowls & Boxes",
    quote: "I could browse the wooden pieces and ask about sizing directly on WhatsApp.",
  },
]

export function StorefrontTestimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="scroll-mt-24 border-y border-border bg-store-pink py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="testimonials-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Demo testimonials
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Fictional examples for this storefront preview.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map(({ name, product, quote }) => (
            <figure key={name} className="flex flex-col rounded-xl border border-border bg-card p-6">
              <Quote className="mb-4 size-5 text-store-link" aria-hidden="true" />
              <blockquote className="flex-1 text-base leading-relaxed text-foreground">{quote}</blockquote>
              <figcaption className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                <span className="block font-semibold text-foreground">{name}</span>
                {product}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
