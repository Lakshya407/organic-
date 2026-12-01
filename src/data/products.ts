export interface StorefrontProduct {
  id: string
  name: string
  category: string
  packSize: string
  description: string
  image: string
  imageAlt: string
  detailImage?: { src: string; alt: string }
  details: string[]
}

export const products: StorefrontProduct[] = [
  {
    id: "organic-turmeric",
    name: "Organic Turmeric",
    category: "Kitchen Spices",
    packSize: "250 g",
    description: "Ground turmeric for curries, dals, and everyday cooking.",
    image: "/images/organic/organic-turmeric.webp",
    imageAlt: "A 250 g pouch with ground turmeric and turmeric roots",
    details: ["Ground turmeric powder", "Store in a cool, dry place"],
  },
  {
    id: "dohars-quilted-blankets",
    name: "Dohars & Quilted Blankets",
    category: "Home Textiles",
    packSize: "1 piece",
    description: "Lightweight dohars and quilted blankets for layering.",
    image: "/images/organic/dohars-quilted-blankets.webp",
    imageAlt: "Folded dohars and a blanket with visible quilting",
    details: ["Choose a dohar or quilted blanket", "Ask about available sizes and patterns"],
  },
  {
    id: "block-printed-bedsheets-curtains",
    name: "Block-Printed Bedsheets & Curtains",
    category: "Home Textiles",
    packSize: "1 piece",
    description: "Indian block-printed textiles with repeating motifs for beds and windows.",
    image: "/images/organic/block-printed-bedsheets-curtains.webp",
    imageAlt: "Block-printed bedding beside patterned curtains",
    details: ["Choose a bedsheet or curtain", "Ask about available prints and dimensions"],
  },
  {
    id: "wooden-trays-bowls-boxes",
    name: "Wooden Trays, Bowls & Boxes",
    category: "Wooden Homeware",
    packSize: "1 piece",
    description: "Handcrafted wooden trays, bowls, and lidded boxes that showcase the natural grain.",
    image: "/images/organic/wooden-trays-bowls-boxes.webp",
    imageAlt: "A wooden tray, nested wooden bowls, and a lidded wooden box",
    detailImage: { src: "/images/organic/handcrafted-wooden-trays.webp", alt: "Two handcrafted wooden serving trays with visible wood grain" },
    details: ["Choose a tray, bowl, or box", "Ask about available finishes and dimensions"],
  },
  {
    id: "dry-fruit-laddoos-bites",
    name: "Dry Fruit Laddoos & Bites",
    category: "Snacks",
    packSize: "1 pack",
    description: "Dry fruit laddoos and bite-sized treats for sharing or snacking.",
    image: "/images/organic/dry-fruit-laddoos-bites.webp",
    imageAlt: "Dry fruit laddoos and bite-sized treats on a ceramic plate",
    details: ["Choose laddoos or bites", "Ask about ingredients, allergens, and pack weight"],
  },
  {
    id: "canvas-tote-bags",
    name: "Sustainable Canvas Tote Bags",
    category: "Reusable Bags",
    packSize: "1 piece",
    description: "Reusable canvas totes for everyday carry, retail, and gifting. Designed to be used again and again.",
    image: "/images/organic/canvas-tote-bags.webp",
    imageAlt: "Two natural canvas totes, one plain and one with a block-printed motif",
    details: ["Ask about plain and block-printed styles", "Share preferred dimensions, artwork, and quantities for bulk enquiries"],
  },
  {
    id: "hand-carved-wooden-elephants",
    name: "Hand-Carved Wooden Elephants",
    category: "Gifting",
    packSize: "1 piece",
    description: "Decorative wooden elephants inspired by Indian carving traditions, suited to gifting and home displays.",
    image: "/images/organic/hand-carved-wooden-elephants.webp",
    imageAlt: "Hand-carved wooden elephant figurines with floral detailing",
    details: ["Ask about sizes, finishes, and other wooden gifts", "Share gift packaging requirements with your enquiry"],
  },
]

export const productCategories = [...new Set(products.map((product) => product.category))]
