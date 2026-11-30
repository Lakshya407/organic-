import Image from "next/image"
import { ArrowRight, MessageCircle } from "lucide-react"
import { createAlliedInquiryUrl } from "@/lib/whatsapp"

export function ExportSourcingSections() {
  return (
    <>
      <section id="artisans" aria-labelledby="artisans-title" className="scroll-mt-24 border-y border-border bg-store-panel">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-14">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                src="/images/organic/rural-indian-block-printing.webp"
                alt="Illustration of an artisan pressing a carved wooden block onto patterned cotton in a rural Indian workshop"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-muted-foreground">Illustrative image of traditional Indian block printing</figcaption>
          </figure>
          <div>
            <h2 id="artisans-title" className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              The work of rural Indian artisans
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              A carved block gives a textile its repeating pattern. A woodcarver works with the grain to shape a tray or a small elephant. These are the skills behind the handmade traditions our export collection celebrates.
            </p>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Our approach to sustainability starts with reuse. Canvas totes are made to be carried again, and wooden trays are made to serve every day. Supporting rural craft helps keep those making skills in use.
            </p>
            <a href="#shop" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-semibold text-foreground hover:bg-store-pink focus-visible:outline-2 focus-visible:outline-ring">
              Browse the collection <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="allied" aria-labelledby="allied-title" className="scroll-mt-24 bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 rounded-xl border border-border bg-store-pink p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="allied-title" className="font-serif text-3xl font-bold tracking-tight text-foreground">
                Allied products
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                We’re open to all enquiries. Tell us what you’re sourcing, how much you need, and where it’s going. We’ll discuss availability, packaging, and a bulk quote.
              </p>
            </div>
            <a
              href={createAlliedInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-store-primary px-5 text-sm font-semibold text-store-primary-foreground hover:bg-store-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Ask about allied products
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
