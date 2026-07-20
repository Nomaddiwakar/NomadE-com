import { ShopifyProduct } from "@/lib/shopify";

export interface ExtendedShopifyProduct extends ShopifyProduct {
  node: ShopifyProduct["node"] & {
    tags?: string[];
    category?: string;
  };
}

export const INVENTORY_PRODUCTS: ExtendedShopifyProduct[] = [
  {
    node: {
      id: "inv-prod-1",
      title: "Classic Oxford Shirt",
      handle: "classic-oxford-shirt",
      description: "A timeless button-down shirt crafted from 100% breathable organic Oxford cotton. Perfect for both formal occasions and smart-casual everyday wear. Features a subtle chest pocket and buttoned cuffs.",
      tags: ["men", "shirts", "formal"],
      category: "men",
      priceRange: { minVariantPrice: { amount: "1299.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80", altText: "Classic Oxford Shirt" } },
          { node: { url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80", altText: "Detail View" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L", "XL"] },
        { name: "Color", values: ["White", "Sky Blue", "Navy"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-1-1", title: "S / White", price: { amount: "1299.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "S" }, { name: "Color", value: "White" }] } },
          { node: { id: "inv-var-1-2", title: "M / White", price: { amount: "1299.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "M" }, { name: "Color", value: "White" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-2",
      title: "Slim Fit Denim Jeans",
      handle: "slim-fit-denim-jeans",
      description: "Modern slim-fit jeans made with premium stretch denim. Features a dark indigo wash, 5-pocket styling, and durable reinforced stitching.",
      tags: ["men", "jeans", "denim"],
      category: "men",
      priceRange: { minVariantPrice: { amount: "1799.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1542272604-780c36856842?auto=format&fit=crop&w=800&q=80", altText: "Slim Fit Denim Jeans" } },
        ],
      },
      options: [
        { name: "Waist", values: ["30", "32", "34", "36"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-2-1", title: "32", price: { amount: "1799.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Waist", value: "32" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-3",
      title: "White Leather Low-Top Sneakers",
      handle: "white-leather-sneakers",
      description: "Sleek low-top sneakers in clean full-grain calfskin leather with cushioned footbed and durable rubber cupsole.",
      tags: ["men", "footwear", "shoes", "women"],
      category: "footwear",
      priceRange: { minVariantPrice: { amount: "2499.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80", altText: "White Leather Sneakers" } },
        ],
      },
      options: [
        { name: "UK Size", values: ["7", "8", "9", "10"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-3-1", title: "UK 8", price: { amount: "2499.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "UK Size", value: "8" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-4",
      title: "Floral Summer Midi Dress",
      handle: "floral-summer-dress",
      description: "An airy midi dress adorned with botanical floral prints, a flattering square neckline, and elasticated waist.",
      tags: ["women", "dresses"],
      category: "women",
      priceRange: { minVariantPrice: { amount: "1599.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80", altText: "Floral Summer Midi Dress" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-4-1", title: "S", price: { amount: "1599.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "S" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-5",
      title: "Structured Leather Tote Bag",
      handle: "structured-leather-tote",
      description: "Italian pebbled leather tote with gold hardware. Spacious interior fits up to a 15-inch laptop.",
      tags: ["women", "accessories", "bags"],
      category: "accessories",
      priceRange: { minVariantPrice: { amount: "3499.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80", altText: "Structured Leather Tote" } },
        ],
      },
      options: [
        { name: "Color", values: ["Tan Brown", "Classic Black"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-5-1", title: "Tan Brown", price: { amount: "3499.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Color", value: "Tan Brown" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-6",
      title: "Cozy Ribbed Knit Sweater",
      handle: "cozy-ribbed-knit-sweater",
      description: "Soft cashmere-blend ribbed sweater featuring a relaxed crewneck and dropped shoulders.",
      tags: ["women", "outerwear", "sweaters"],
      category: "outerwear",
      priceRange: { minVariantPrice: { amount: "1899.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80", altText: "Cozy Ribbed Knit Sweater" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-6-1", title: "M", price: { amount: "1899.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "M" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-7",
      title: "Tailored Italian Wool Blazer",
      handle: "tailored-wool-blazer",
      description: "Sophisticated single-breasted blazer expertly tailored in Italian virgin wool blend.",
      tags: ["men", "outerwear", "blazer"],
      category: "outerwear",
      priceRange: { minVariantPrice: { amount: "4499.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80", altText: "Tailored Wool Blazer" } },
        ],
      },
      options: [
        { name: "Chest Size", values: ["40", "42"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-7-1", title: "40", price: { amount: "4499.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Chest Size", value: "40" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-8",
      title: "Vintage Graphic Oversized Tee",
      handle: "vintage-graphic-oversized-tee",
      description: "Heavyweight 240 GSM organic cotton t-shirt with a vintage acid-washed finish and drop shoulder fit.",
      tags: ["men", "women", "t-shirts"],
      category: "men",
      priceRange: { minVariantPrice: { amount: "999.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80", altText: "Vintage Graphic Tee" } },
        ],
      },
      options: [
        { name: "Size", values: ["M", "L", "XL"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-8-1", title: "M", price: { amount: "999.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "M" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-9",
      title: "High-Waisted Wide Leg Linen Trousers",
      handle: "high-waisted-wide-leg-trousers",
      description: "High-waisted trousers woven in pure linen with front pleats and relaxed silhouette.",
      tags: ["women", "trousers"],
      category: "women",
      priceRange: { minVariantPrice: { amount: "2299.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80", altText: "High-Waisted Trousers" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-9-1", title: "S", price: { amount: "2299.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "S" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-10",
      title: "Classic Double-Breasted Trench Coat",
      handle: "classic-trench-coat",
      description: "Double-breasted trench coat tailored in water-repellent cotton gabardine with removable belt.",
      tags: ["women", "outerwear"],
      category: "outerwear",
      priceRange: { minVariantPrice: { amount: "4999.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80", altText: "Classic Trench Coat" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-10-1", title: "S", price: { amount: "4999.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "S" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-11",
      title: "Minimalist Leather Chronograph Watch",
      handle: "minimalist-leather-chronograph-watch",
      description: "Japanese quartz movement in a 40mm stainless steel case with scratch-resistant sapphire crystal glass.",
      tags: ["men", "accessories", "watches"],
      category: "accessories",
      priceRange: { minVariantPrice: { amount: "3299.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80", altText: "Minimalist Leather Watch" } },
        ],
      },
      options: [
        { name: "Color", values: ["Brown Leather"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-11-1", title: "Brown Leather", price: { amount: "3299.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Color", value: "Brown Leather" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-12",
      title: "Handcrafted Suede Ankle Boots",
      handle: "suede-ankle-boots",
      description: "Artisanal ankle boots crafted from Italian suede with 2.5-inch block heel and side zip.",
      tags: ["women", "footwear"],
      category: "footwear",
      priceRange: { minVariantPrice: { amount: "2999.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80", altText: "Suede Ankle Boots" } },
        ],
      },
      options: [
        { name: "Size", values: ["37", "38"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-12-1", title: "37", price: { amount: "2999.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "37" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-13",
      title: "Urban Utility Tactical Cargo Pants",
      handle: "urban-utility-cargo-pants",
      description: "Cotton-twill cargo trousers with 3D side pockets and elastic drawstring cuffs.",
      tags: ["men", "pants"],
      category: "men",
      priceRange: { minVariantPrice: { amount: "2199.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80", altText: "Tactical Cargo Pants" } },
        ],
      },
      options: [
        { name: "Size", values: ["32", "34"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-13-1", title: "32", price: { amount: "2199.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "32" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-14",
      title: "Polarized Cat-Eye Sunglasses",
      handle: "polarized-cat-eye-sunglasses",
      description: "Cat-eye sunglasses with polished acetate frames and UV400 anti-glare polarized lenses.",
      tags: ["women", "accessories"],
      category: "accessories",
      priceRange: { minVariantPrice: { amount: "1199.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", altText: "Cat-Eye Sunglasses" } },
        ],
      },
      options: [
        { name: "Frame", values: ["Tortoiseshell"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-14-1", title: "Tortoiseshell", price: { amount: "1199.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Frame", value: "Tortoiseshell" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-15",
      title: "Water-Resistant Canvas Backpack",
      handle: "minimalist-canvas-backpack",
      description: "Wax-coated canvas backpack with padded 15.6 inch laptop sleeve and magnetic snap closure.",
      tags: ["accessories", "bags"],
      category: "accessories",
      priceRange: { minVariantPrice: { amount: "2799.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80", altText: "Canvas Backpack" } },
        ],
      },
      options: [
        { name: "Color", values: ["Olive Green"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-15-1", title: "Olive Green", price: { amount: "2799.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Color", value: "Olive Green" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-16",
      title: "Luxe Silk Satin Wrap Blouse",
      handle: "silk-satin-wrap-top",
      description: "Wrap blouse crafted in smooth silk-satin with bishop sleeves and waist tie fastening.",
      tags: ["women", "tops"],
      category: "women",
      priceRange: { minVariantPrice: { amount: "1699.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=800&q=80", altText: "Silk Satin Wrap Blouse" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-16-1", title: "S", price: { amount: "1699.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "S" }] } },
        ],
      },
    },
  },
  // NEW INVENTORY EXPANSIONS (Items 17 to 28)
  {
    node: {
      id: "inv-prod-17",
      title: "Seamless High-Waist Activewear Set",
      handle: "activewear-leggings-set",
      description: "Performance ribbed 4-way stretch activewear set including squat-proof high-waist leggings and supportive sports bra.",
      tags: ["women", "activewear", "gym"],
      category: "activewear",
      priceRange: { minVariantPrice: { amount: "2199.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80", altText: "Activewear Set" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L"] },
        { name: "Color", values: ["Slate Blue", "Sage Green"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-17-1", title: "S / Slate Blue", price: { amount: "2199.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "S" }, { name: "Color", value: "Slate Blue" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-18",
      title: "Royal Banarasi Silk Kurta Set",
      handle: "royal-silk-kurta-set",
      description: "Traditional hand-woven Banarasi raw silk kurta with intricate gold zari embroidery and matching churidar trousers.",
      tags: ["men", "ethnic", "festive"],
      category: "ethnic",
      priceRange: { minVariantPrice: { amount: "3999.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80", altText: "Royal Silk Kurta Set" } },
        ],
      },
      options: [
        { name: "Size", values: ["M", "L", "XL"] },
        { name: "Color", values: ["Royal Blue", "Maroon Zari"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-18-1", title: "L / Royal Blue", price: { amount: "3999.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "L" }, { name: "Color", value: "Royal Blue" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-19",
      title: "Embroidered Chanderi Anarkali Suit",
      handle: "embroidered-anarkali-suit",
      description: "Graceful floor-length Chanderi silk Anarkali gown adorned with floral Gota Patti work, matching dupatta and leggings.",
      tags: ["women", "ethnic", "festive"],
      category: "ethnic",
      priceRange: { minVariantPrice: { amount: "4499.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80", altText: "Embroidered Anarkali Suit" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-19-1", title: "M", price: { amount: "4499.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "M" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-20",
      title: "Vintage Denim Trucker Jacket",
      handle: "classic-denim-trucker-jacket",
      description: "Heavyweight 14oz rigid cotton denim trucker jacket with shank buttons and chest flap pockets.",
      tags: ["men", "women", "outerwear", "denim"],
      category: "outerwear",
      priceRange: { minVariantPrice: { amount: "2899.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80", altText: "Denim Trucker Jacket" } },
        ],
      },
      options: [
        { name: "Size", values: ["M", "L"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-20-1", title: "L", price: { amount: "2899.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "L" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-21",
      title: "Pro-Performance Cushion Running Shoes",
      handle: "pro-performance-running-shoes",
      description: "Engineered breathable mesh running sneakers with responsive nitrogen-infused foam midsole and High-Grip Rubber traction outsoles.",
      tags: ["men", "women", "footwear", "activewear"],
      category: "footwear",
      priceRange: { minVariantPrice: { amount: "3199.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80", altText: "Running Shoes" } },
        ],
      },
      options: [
        { name: "UK Size", values: ["7", "8", "9", "10"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-21-1", title: "UK 9", price: { amount: "3199.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "UK Size", value: "9" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-22",
      title: "Genuine Full-Grain Italian Leather Belt",
      handle: "genuine-leather-belt",
      description: "Solid full-grain Italian leather dress belt with handcrafted brushed nickel buckle closure.",
      tags: ["men", "accessories"],
      category: "accessories",
      priceRange: { minVariantPrice: { amount: "999.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80", altText: "Leather Belt" } },
        ],
      },
      options: [
        { name: "Waist Size", values: ["32", "34", "36"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-22-1", title: "34", price: { amount: "999.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Waist Size", value: "34" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-23",
      title: "Heavyweight Fleece Pullover Hoodie",
      handle: "heavyweight-fleece-hoodie",
      description: "Ultra-cozy 380 GSM fleece-lined oversized hoodie with double-layered hood and kangaroo front pocket.",
      tags: ["men", "outerwear"],
      category: "outerwear",
      priceRange: { minVariantPrice: { amount: "1899.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80", altText: "Fleece Hoodie" } },
        ],
      },
      options: [
        { name: "Size", values: ["M", "L", "XL"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-23-1", title: "M", price: { amount: "1899.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "M" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-24",
      title: "Satin Slip Evening Midi Skirt",
      handle: "satin-slip-evening-skirt",
      description: "Bias-cut silky satin midi skirt with smooth elastic waistband for fluid movement.",
      tags: ["women", "skirts"],
      category: "women",
      priceRange: { minVariantPrice: { amount: "1499.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80", altText: "Satin Midi Skirt" } },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-24-1", title: "S", price: { amount: "1499.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "S" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-25",
      title: "Classic Gold Aviator Sunglasses",
      handle: "polarized-aviator-sunglasses",
      description: "Timeless teardrop aviator frame in 18k gold-tone stainless steel with dark polarized UV400 lenses.",
      tags: ["accessories", "sunglasses"],
      category: "accessories",
      priceRange: { minVariantPrice: { amount: "1399.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80", altText: "Aviator Sunglasses" } },
        ],
      },
      options: [
        { name: "Frame Color", values: ["Gold"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-25-1", title: "Gold", price: { amount: "1399.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Frame Color", value: "Gold" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-26",
      title: "Quick-Dry Mesh Athletic Shorts",
      handle: "mesh-training-shorts",
      description: "Lightweight quick-dry training shorts with built-in compression liner and zipper key pocket.",
      tags: ["men", "activewear"],
      category: "activewear",
      priceRange: { minVariantPrice: { amount: "899.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80", altText: "Athletic Shorts" } },
        ],
      },
      options: [
        { name: "Size", values: ["M", "L", "XL"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-26-1", title: "L", price: { amount: "899.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Size", value: "L" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-27",
      title: "Handwoven Pure Cashmere Stole",
      handle: "cashmere-pashmina-stole",
      description: "Luxurious ultra-fine Kashmiri cashmere wool wrap hand-loomed with classic fringe trim.",
      tags: ["women", "accessories"],
      category: "accessories",
      priceRange: { minVariantPrice: { amount: "2699.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80", altText: "Cashmere Stole" } },
        ],
      },
      options: [
        { name: "Color", values: ["Ivory White", "Camel Warm"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-27-1", title: "Ivory White", price: { amount: "2699.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Color", value: "Ivory White" }] } },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-28",
      title: "Minimalist Slim Leather Card Holder",
      handle: "minimalist-leather-card-holder",
      description: "Ultra-thin RFID-blocking genuine leather front-pocket wallet holding up to 6 cards.",
      tags: ["men", "women", "accessories"],
      category: "accessories",
      priceRange: { minVariantPrice: { amount: "799.00", currencyCode: "INR" } },
      images: {
        edges: [
          { node: { url: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80", altText: "Leather Card Holder" } },
        ],
      },
      options: [
        { name: "Color", values: ["Charcoal Black"] },
      ],
      variants: {
        edges: [
          { node: { id: "inv-var-28-1", title: "Charcoal Black", price: { amount: "799.00", currencyCode: "INR" }, availableForSale: true, selectedOptions: [{ name: "Color", value: "Charcoal Black" }] } },
        ],
      },
    },
  },
];
