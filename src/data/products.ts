import { Product, Testimonial, StoreConfig } from '../types';

export const INITIAL_STORE_CONFIG: StoreConfig = {
  storeName: "SoleCraft Outlet",
  whatsappNumber: "919876543210",
  phoneDisplay: "+91 98765 43210",
  email: "orders@solecraftoutlet.com",
  address: "Shop #14-B, Leather & Fashion Hub, Commercial Street",
  city: "Bangalore, Karnataka 560001",
  openingHours: "Mon - Sat: 10:00 AM - 9:00 PM | Sun: 11:00 AM - 8:00 PM",
  googleMapsUrl: "https://maps.google.com"
};

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Artisan Full-Grain Italian Oxford",
    brand: "SoleCraft Signature",
    category: "leather",
    price: 3499,
    originalPrice: 6999,
    discountBadge: "50% OFF - Outlet Special",
    isLeather: true,
    rating: 4.9,
    reviewCount: 48,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colors: ["Dark Amber", "Espresso Black"],
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    description: "Handcrafted from 100% genuine full-grain Italian leather with a natural patina finish. Features Goodyear welted soles, cushioned orthotic memory foam insoles, and hand-stitched detailing.",
    features: [
      "100% Genuine Full-Grain Calfskin Leather",
      "Hand-burnished finish",
      "Goodyear Welt Construction for high durability",
      "Breathable leather lining with cushioned sole"
    ],
    material: "100% Full Grain Leather",
    inStock: true
  },
  {
    id: "prod-2",
    name: "Handstitched Leather Chelsea Boots",
    brand: "Royal Leather Co.",
    category: "leather",
    price: 3999,
    originalPrice: 7999,
    discountBadge: "50% OFF",
    isLeather: true,
    rating: 4.8,
    reviewCount: 36,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["Cognac Tan", "Charcoal Black"],
    image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80",
    description: "Versatile handcrafted genuine leather Chelsea boots with elastic side gores and tab pulls for effortless wear. Built to withstand daily wear while aging gracefully.",
    features: [
      "Premium Aniline Genuine Leather",
      "Flexi-fit elastic side panels",
      "Anti-skid rubber sole with genuine leather heel",
      "Ergonomic arch support"
    ],
    material: "Genuine Crust Leather",
    inStock: true
  },
  {
    id: "prod-3",
    name: "Classic Heritage Leather Penny Loafer",
    brand: "SoleCraft Signature",
    category: "leather",
    price: 2899,
    originalPrice: 5499,
    discountBadge: "47% OFF",
    isLeather: true,
    rating: 4.9,
    reviewCount: 52,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["Mahogany Brown", "Tan Leather"],
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
    description: "Timeless penny loafer crafted from supple genuine leather. Ideal for modern casual and formal attire with slip-on comfort and heel pad cushioning.",
    features: [
      "Supple genuine cowhide leather",
      "Soft padded leather footbed",
      "Hand-stitched moccasin toe seam",
      "Durable lightweight rubber outsole"
    ],
    material: "100% Genuine Leather",
    inStock: true
  },
  {
    id: "prod-4",
    name: "Executive Wingtip Leather Brogues",
    brand: "Oxford & Co.",
    category: "leather",
    price: 3299,
    originalPrice: 6499,
    discountBadge: "Best Seller",
    isLeather: true,
    rating: 5.0,
    reviewCount: 64,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colors: ["Chestnut Brown", "Burnished Tan"],
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    description: "Distinguished wingtip brogues featuring intricate punch-hole detailing and a rich chestnut leather polish. Designed for executive sophistication and long-lasting durability.",
    features: [
      "Selected full grain leather upper",
      "Traditional laser brogue perforation pattern",
      "Sweat-absorbent leather sock lining",
      "Reinforced heel cap"
    ],
    material: "100% Genuine Full Grain Leather",
    inStock: true
  },
  {
    id: "prod-5",
    name: "Handcrafted Driving Leather Moccasins",
    brand: "Royal Leather Co.",
    category: "leather",
    price: 2499,
    originalPrice: 4999,
    discountBadge: "50% OFF",
    isLeather: true,
    rating: 4.7,
    reviewCount: 29,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["Tan Brown", "Navy Suede"],
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-soft flexible leather driving shoes with pebbled rubber grip soles. Provides supreme comfort for long drives and weekend strolls.",
    features: [
      "Butter-soft genuine nappa leather",
      "Pebble rubber driver tread outsole",
      "360-degree tie detail",
      "Unlined supple interior for barefoot feel"
    ],
    material: "Nappa Leather",
    inStock: true
  },
  {
    id: "prod-6",
    name: "Double Monk Strap Italian Leather Shoes",
    brand: "SoleCraft Signature",
    category: "leather",
    price: 3699,
    originalPrice: 7299,
    discountBadge: "Outlet Exclusive",
    isLeather: true,
    rating: 4.9,
    reviewCount: 41,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colors: ["Espresso Black", "Oxblood Tan"],
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    description: "Sleek double monk strap footwear with dual brass metal buckles. Hand-polished to a mirror shine, ideal for modern gentlemen seeking a statement shoe.",
    features: [
      "100% Genuine Italian leather",
      "Rust-resistant brass buckles",
      "Leather-stacked heel",
      "Double density cushioned sole"
    ],
    material: "Full Grain Leather",
    inStock: true
  },
  {
    id: "prod-7",
    name: "Nike Air Max Style Pro Runners",
    brand: "Nike Outlet Original",
    category: "branded",
    price: 2999,
    originalPrice: 5999,
    discountBadge: "50% OFF - Hot Deal",
    isLeather: false,
    rating: 4.8,
    reviewCount: 89,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colors: ["Crimson Red & White", "Black & Silver"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description: "High-performance air-cushioned running sneakers with breathable flyknit mesh and energy return midsoles. Authentic branded footwear sourced directly from clearance inventory.",
    features: [
      "Responsive Air Cushion Unit in heel",
      "Breathable engineered mesh upper",
      "High-traction rubber outsole",
      "Lightweight foam midsole"
    ],
    material: "Engineered Mesh & Rubber",
    inStock: true
  },
  {
    id: "prod-8",
    name: "Adidas Ultra-Boost Response Trainers",
    brand: "Adidas Outlet Stock",
    category: "branded",
    price: 3199,
    originalPrice: 6499,
    discountBadge: "50% OFF",
    isLeather: false,
    rating: 4.9,
    reviewCount: 72,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["Steel Blue & Charcoal", "Triple White"],
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    description: "Iconic boost cushioning sneakers engineered for maximum energy return and street comfort. Perfect for workouts, daily running, or athleisure styling.",
    features: [
      "Boost technology midsole for shock absorption",
      "Primeknit stretchy foot hugger upper",
      "Continental rubber grip outsole",
      "Padded collar and tongue"
    ],
    material: "Synthetic Knit & Boost Foam",
    inStock: true
  },
  {
    id: "prod-9",
    name: "Puma Heritage Classic Street Sneaker",
    brand: "Puma Authentic",
    category: "branded",
    price: 2199,
    originalPrice: 4299,
    discountBadge: "48% OFF",
    isLeather: false,
    rating: 4.7,
    reviewCount: 56,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colors: ["Vintage White & Navy", "Black & Gum"],
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    description: "Classic court-inspired street sneakers featuring smooth finish synthetic upper and iconic formstrip side logo. Durable vulcanized rubber sole.",
    features: [
      "Iconic side stripe branding",
      "Reinforced toe box",
      "Non-marking rubber tread",
      "SoftFoam+ comfort sockliner"
    ],
    material: "Leatherette & Rubber",
    inStock: true
  },
  {
    id: "prod-10",
    name: "New Balance All-Day Comfort Athletics",
    brand: "New Balance Outlet",
    category: "branded",
    price: 2799,
    originalPrice: 5499,
    discountBadge: "49% OFF",
    isLeather: false,
    rating: 4.8,
    reviewCount: 63,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["Slate Grey & Blue", "Navy & Orange"],
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=80",
    description: "Suede-accented retro running sneakers with ENCAP midsole technology for all-day arch stability and cushioning.",
    features: [
      "Suede and mesh combination upper",
      "ENCAP midsole cushioning",
      "Durable rubber outsole",
      "Padded tongue with brand emblem"
    ],
    material: "Suede Leather & Mesh",
    inStock: true
  },
  {
    id: "prod-11",
    name: "Chunky Urban Designer High-Street Sneakers",
    brand: "Urban Street Lab",
    category: "branded",
    price: 2399,
    originalPrice: 4999,
    discountBadge: "52% OFF",
    isLeather: false,
    rating: 4.6,
    reviewCount: 38,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colors: ["Sand & Slate", "All Black"],
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    description: "Bold chunky-sole streetwear sneakers with multi-textured paneling. Unbeatable style statement for modern casual wear.",
    features: [
      "Multi-layered synthetic and mesh panels",
      "Sculpted thick platform sole",
      "Heel tab pull for easy wear",
      "Cushioned impact-absorbing footbed"
    ],
    material: "Mesh & High-Density PU",
    inStock: true
  },
  {
    id: "prod-12",
    name: "All-Terrain Trail Tough Outdoor Shoes",
    brand: "Outdoor Pro Stock",
    category: "branded",
    price: 2699,
    originalPrice: 5299,
    discountBadge: "49% OFF",
    isLeather: false,
    rating: 4.9,
    reviewCount: 44,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["Forest Green & Tan", "Charcoal & Yellow"],
    image: "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=800&q=80",
    description: "Rugged waterproof outdoor trail shoes built for trekking, rough terrains, and active weekends with lugged traction soles.",
    features: [
      "Water-resistant upper lining",
      "Deep-lugged rubber grip sole",
      "Toe cap impact guard",
      "Quick-lace speed eyelets"
    ],
    material: "Ripstop Nylon & Molded Rubber",
    inStock: true
  }
];

export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    name: "Vikram Malhotra",
    city: "Bangalore",
    rating: 5,
    comment: "Bought the Italian Full-Grain Leather Oxfords on WhatsApp. Received the shoe in 2 days and the leather quality is 100% genuine! Super soft interior and unbelievable price compared to showroom rates.",
    shoePurchased: "Artisan Full-Grain Italian Oxford",
    date: "July 24, 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev-2",
    name: "Ananya Sharma",
    city: "Mumbai",
    rating: 5,
    comment: "Ordered Nike Air Max Sneakers via WhatsApp. The response was immediate, they verified size options, and sent live video photos of the shoe before packing. Very trustworthy outlet!",
    shoePurchased: "Nike Air Max Style Pro Runners",
    date: "July 18, 2026",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev-3",
    name: "Rahul Verma",
    city: "Delhi NCR",
    rating: 5,
    comment: "The Leather Chelsea Boots are an absolute masterpiece. Smells like authentic rich leather and fits like a glove. Will definitely order again!",
    shoePurchased: "Handstitched Leather Chelsea Boots",
    date: "July 11, 2026",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  }
];
