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
      priceRange: {
        minVariantPrice: { amount: "1299.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
              altText: "Classic Oxford Shirt - Front View",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
              altText: "Classic Oxford Shirt - Detail View",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L", "XL"] },
        { name: "Color", values: ["White", "Sky Blue", "Navy"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-1-1",
              title: "Size S / White",
              price: { amount: "1299.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "S" },
                { name: "Color", value: "White" },
              ],
            },
          },
          {
            node: {
              id: "inv-var-1-2",
              title: "Size M / White",
              price: { amount: "1299.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "M" },
                { name: "Color", value: "White" },
              ],
            },
          },
          {
            node: {
              id: "inv-var-1-3",
              title: "Size L / Sky Blue",
              price: { amount: "1299.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "L" },
                { name: "Color", value: "Sky Blue" },
              ],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-2",
      title: "Slim Fit Denim Jeans",
      handle: "slim-fit-denim-jeans",
      description: "Modern slim-fit jeans made with premium stretch denim. Features a dark indigo wash, 5-pocket styling, and durable reinforced stitching designed for all-day comfort.",
      tags: ["men", "jeans", "denim"],
      category: "men",
      priceRange: {
        minVariantPrice: { amount: "1799.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1542272604-780c36856842?auto=format&fit=crop&w=800&q=80",
              altText: "Slim Fit Denim Jeans",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
              altText: "Slim Fit Denim Jeans Detail",
            },
          },
        ],
      },
      options: [
        { name: "Waist", values: ["30", "32", "34", "36"] },
        { name: "Wash", values: ["Dark Indigo", "Washed Black"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-2-1",
              title: "30 / Dark Indigo",
              price: { amount: "1799.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Waist", value: "30" },
                { name: "Wash", value: "Dark Indigo" },
              ],
            },
          },
          {
            node: {
              id: "inv-var-2-2",
              title: "32 / Dark Indigo",
              price: { amount: "1799.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Waist", value: "32" },
                { name: "Wash", value: "Dark Indigo" },
              ],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-3",
      title: "White Leather Low-Top Sneakers",
      handle: "white-leather-sneakers",
      description: "Sleek low-top sneakers in clean full-grain calfskin leather. Cushioned footbed and durable rubber cupsole bring luxury comfort to your daily steps.",
      tags: ["men", "footwear", "shoes", "women"],
      category: "footwear",
      priceRange: {
        minVariantPrice: { amount: "2499.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
              altText: "White Leather Sneakers",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
              altText: "White Leather Sneakers Side",
            },
          },
        ],
      },
      options: [
        { name: "UK Size", values: ["7", "8", "9", "10"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-3-1",
              title: "UK 8",
              price: { amount: "2499.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "UK Size", value: "8" }],
            },
          },
          {
            node: {
              id: "inv-var-3-2",
              title: "UK 9",
              price: { amount: "2499.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "UK Size", value: "9" }],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-4",
      title: "Floral Summer Midi Dress",
      handle: "floral-summer-dress",
      description: "An airy midi dress adorned with vibrant botanical floral prints. Featuring a square neckline, subtle front slit, and elasticated waist for a flattering silhouette.",
      tags: ["women", "dresses"],
      category: "women",
      priceRange: {
        minVariantPrice: { amount: "1599.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
              altText: "Floral Summer Midi Dress",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
              altText: "Floral Summer Midi Dress Side",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["XS", "S", "M", "L"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-4-1",
              title: "Size S",
              price: { amount: "1599.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "Size", value: "S" }],
            },
          },
          {
            node: {
              id: "inv-var-4-2",
              title: "Size M",
              price: { amount: "1599.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "Size", value: "M" }],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-5",
      title: "Structured Leather Tote Bag",
      handle: "structured-leather-tote",
      description: "Crafted from Italian pebbled leather with polished gold hardware. Roomy main compartment fits up to a 15-inch laptop, with interior zip pockets to keep essentials organized.",
      tags: ["women", "accessories", "bags"],
      category: "accessories",
      priceRange: {
        minVariantPrice: { amount: "3499.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
              altText: "Structured Leather Tote Bag",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
              altText: "Structured Leather Tote Bag Interior",
            },
          },
        ],
      },
      options: [
        { name: "Color", values: ["Tan Brown", "Classic Black", "Cream"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-5-1",
              title: "Tan Brown",
              price: { amount: "3499.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "Color", value: "Tan Brown" }],
            },
          },
          {
            node: {
              id: "inv-var-5-2",
              title: "Classic Black",
              price: { amount: "3499.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "Color", value: "Classic Black" }],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-6",
      title: "Cozy Ribbed Knit Sweater",
      handle: "cozy-ribbed-knit-sweater",
      description: "Ultra-soft cashmere-blend sweater featuring textured vertical ribbing, a relaxed crewneck, and drop shoulders for effortless warmth and style.",
      tags: ["women", "outerwear", "sweaters"],
      category: "outerwear",
      priceRange: {
        minVariantPrice: { amount: "1899.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",
              altText: "Cozy Ribbed Knit Sweater",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
              altText: "Cozy Ribbed Knit Sweater Close Up",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L"] },
        { name: "Color", values: ["Oatmeal", "Beige", "Charcoal"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-6-1",
              title: "S / Oatmeal",
              price: { amount: "1899.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "S" },
                { name: "Color", value: "Oatmeal" },
              ],
            },
          },
          {
            node: {
              id: "inv-var-6-2",
              title: "M / Oatmeal",
              price: { amount: "1899.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "M" },
                { name: "Color", value: "Oatmeal" },
              ],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-7",
      title: "Tailored Italian Wool Blazer",
      handle: "tailored-wool-blazer",
      description: "Sophisticated single-breasted blazer expertly tailored in Italian virgin wool. Horn button closure, fully lined, with notched lapels and flap pockets.",
      tags: ["men", "outerwear", "blazer", "formal"],
      category: "outerwear",
      priceRange: {
        minVariantPrice: { amount: "4499.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
              altText: "Tailored Wool Blazer",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
              altText: "Tailored Wool Blazer Fit",
            },
          },
        ],
      },
      options: [
        { name: "Chest Size", values: ["38", "40", "42", "44"] },
        { name: "Color", values: ["Charcoal Grey", "Midnight Navy"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-7-1",
              title: "40 / Midnight Navy",
              price: { amount: "4499.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Chest Size", value: "40" },
                { name: "Color", value: "Midnight Navy" },
              ],
            },
          },
          {
            node: {
              id: "inv-var-7-2",
              title: "42 / Charcoal Grey",
              price: { amount: "4499.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Chest Size", value: "42" },
                { name: "Color", value: "Charcoal Grey" },
              ],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-8",
      title: "Vintage Graphic Oversized Tee",
      handle: "vintage-graphic-oversized-tee",
      description: "Heavyweight 240 GSM organic cotton t-shirt with a vintage acid-washed finish. Drop shoulder cut with retro retro typography print on front and back.",
      tags: ["men", "women", "t-shirts", "streetwear"],
      category: "men",
      priceRange: {
        minVariantPrice: { amount: "999.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
              altText: "Vintage Graphic Oversized Tee",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
              altText: "Vintage Graphic Oversized Tee Back",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L", "XL"] },
        { name: "Color", values: ["Washed Black", "Vintage Olive"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-8-1",
              title: "M / Washed Black",
              price: { amount: "999.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "M" },
                { name: "Color", value: "Washed Black" },
              ],
            },
          },
          {
            node: {
              id: "inv-var-8-2",
              title: "L / Washed Black",
              price: { amount: "999.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "L" },
                { name: "Color", value: "Washed Black" },
              ],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-9",
      title: "High-Waisted Wide Leg Linen Trousers",
      handle: "high-waisted-wide-leg-trousers",
      description: "Effortlessly chic high-waisted trousers woven in pure linen. Tailored front pleats, elastic back waistband, and side slant pockets offer relaxed elegance.",
      tags: ["women", "trousers", "pants"],
      category: "women",
      priceRange: {
        minVariantPrice: { amount: "2299.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
              altText: "High-Waisted Wide Leg Linen Trousers",
            },
          },
          {
            node: {
              url: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=800&q=80",
              altText: "Linen Trousers Detail",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["XS", "S", "M", "L"] },
        { name: "Color", values: ["Natural Beige", "Crisp White"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-9-1",
              title: "S / Natural Beige",
              price: { amount: "2299.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "S" },
                { name: "Color", value: "Natural Beige" },
              ],
            },
          },
          {
            node: {
              id: "inv-var-9-2",
              title: "M / Natural Beige",
              price: { amount: "2299.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "M" },
                { name: "Color", value: "Natural Beige" },
              ],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-10",
      title: "Classic Double-Breasted Trench Coat",
      handle: "classic-trench-coat",
      description: "Iconic double-breasted trench coat tailored in water-repellent cotton gabardine. Features storm flaps, removable waist belt, and signature check lining.",
      tags: ["women", "outerwear", "coats"],
      category: "outerwear",
      priceRange: {
        minVariantPrice: { amount: "4999.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80",
              altText: "Classic Trench Coat",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L"] },
        { name: "Color", values: ["Camel", "Black"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-10-1",
              title: "S / Camel",
              price: { amount: "4999.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "S" },
                { name: "Color", value: "Camel" },
              ],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-11",
      title: "Minimalist Leather Chronograph Watch",
      handle: "minimalist-leather-chronograph-watch",
      description: "Precision Japanese quartz movement housed in a sleek 40mm stainless steel case with scratch-resistant sapphire crystal glass and genuine Italian calf leather strap.",
      tags: ["men", "accessories", "watches"],
      category: "accessories",
      priceRange: {
        minVariantPrice: { amount: "3299.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
              altText: "Minimalist Leather Watch",
            },
          },
        ],
      },
      options: [
        { name: "Strap Color", values: ["Brown Leather", "Black Leather"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-11-1",
              title: "Brown Leather",
              price: { amount: "3299.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "Strap Color", value: "Brown Leather" }],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-12",
      title: "Handcrafted Suede Ankle Boots",
      handle: "suede-ankle-boots",
      description: "Artisanal ankle boots crafted from buttery soft Italian suede. Features a comfortable 2.5-inch block heel, pointed toe, and side zip closure.",
      tags: ["women", "footwear", "boots"],
      category: "footwear",
      priceRange: {
        minVariantPrice: { amount: "2999.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
              altText: "Suede Ankle Boots",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["36", "37", "38", "39"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-12-1",
              title: "Size 37",
              price: { amount: "2999.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "Size", value: "37" }],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-13",
      title: "Urban Utility Tactical Cargo Pants",
      handle: "urban-utility-cargo-pants",
      description: "Durable cotton-twill cargo trousers with tactical 3D side pockets, elastic drawstring cuffs, and reinforced knee panels.",
      tags: ["men", "pants", "cargo"],
      category: "men",
      priceRange: {
        minVariantPrice: { amount: "2199.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
              altText: "Urban Utility Tactical Cargo Pants",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["30", "32", "34"] },
        { name: "Color", values: ["Tactical Green", "Matte Black"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-13-1",
              title: "32 / Tactical Green",
              price: { amount: "2199.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "32" },
                { name: "Color", value: "Tactical Green" },
              ],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-14",
      title: "Polarized Cat-Eye Sunglasses",
      handle: "polarized-cat-eye-sunglasses",
      description: "Vintage-inspired cat-eye sunglasses with hand-polished acetate frames and UV400 anti-glare polarized lenses.",
      tags: ["women", "accessories", "sunglasses"],
      category: "accessories",
      priceRange: {
        minVariantPrice: { amount: "1199.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
              altText: "Polarized Cat-Eye Sunglasses",
            },
          },
        ],
      },
      options: [
        { name: "Frame Color", values: ["Tortoiseshell", "Glossy Black"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-14-1",
              title: "Tortoiseshell",
              price: { amount: "1199.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "Frame Color", value: "Tortoiseshell" }],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-15",
      title: "Water-Resistant Canvas Backpack",
      handle: "minimalist-canvas-backpack",
      description: "Durable high-density wax-coated canvas backpack featuring padded 15.6 inch laptop compartment, antique brass hardware, and magnetic snap closure.",
      tags: ["accessories", "bags"],
      category: "accessories",
      priceRange: {
        minVariantPrice: { amount: "2799.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
              altText: "Water-Resistant Canvas Backpack",
            },
          },
        ],
      },
      options: [
        { name: "Color", values: ["Olive Green", "Charcoal Gray"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-15-1",
              title: "Olive Green",
              price: { amount: "2799.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [{ name: "Color", value: "Olive Green" }],
            },
          },
        ],
      },
    },
  },
  {
    node: {
      id: "inv-prod-16",
      title: "Luxe Silk Satin Wrap Blouse",
      handle: "silk-satin-wrap-top",
      description: "Elegant wrap blouse crafted in smooth silk-satin with romantic bishop sleeves and adjustable waist tie fastening.",
      tags: ["women", "tops"],
      category: "women",
      priceRange: {
        minVariantPrice: { amount: "1699.00", currencyCode: "INR" },
      },
      images: {
        edges: [
          {
            node: {
              url: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=800&q=80",
              altText: "Silk Satin Wrap Blouse",
            },
          },
        ],
      },
      options: [
        { name: "Size", values: ["S", "M", "L"] },
        { name: "Color", values: ["Champagne Gold", "Emerald Green"] },
      ],
      variants: {
        edges: [
          {
            node: {
              id: "inv-var-16-1",
              title: "S / Champagne Gold",
              price: { amount: "1699.00", currencyCode: "INR" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "S" },
                { name: "Color", value: "Champagne Gold" },
              ],
            },
          },
        ],
      },
    },
  },
];
