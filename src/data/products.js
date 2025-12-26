// src/data/products.js - Updated with Naira prices
const products = [
  // Female Hair Attachments
  {
    id: 1,
    name: "Brazilian Straight Hair Bundle",
    description: "Premium 100% Brazilian straight hair bundle, 3 pieces set",
    price: 224985, // 149.99 USD converted to Naira
    originalPrice: 299985, // 199.99 USD
    image: "https://images.unsplash.com/photo-1595359875772-3cae0a78442c?w=400&h=400&fit=crop",
    category: "female-hair-attachments",
    subcategory: "brazilian",
    rating: 4.9,
    reviews: 234,
    inStock: true,
    features: ["100% Brazilian Hair", "3 Pieces Set", "Silky Straight"],
    tags: ["Premium", "Natural", "Bundle"],
    length: "20-24-26 inches"
  },
  {
    id: 2,
    name: "Peruvian Curly Clip-ins",
    description: "Natural Peruvian curly clip-in hair extensions",
    price: 134985, // 89.99 USD
    originalPrice: 179985, // 119.99 USD
    image: "https://images.unsplash.com/photo-1591071476141-d91c8892e02e?w=400&h=400&fit=crop",
    category: "female-hair-attachments",
    subcategory: "peruvian",
    rating: 4.7,
    reviews: 187,
    inStock: true,
    features: ["100% Peruvian Hair", "Clip-in Style", "Natural Curls"],
    tags: ["Clip-in", "Curly", "Easy Install"],
    length: "20 inches"
  },
  {
    id: 3,
    name: "Malaysian Body Wave Weave",
    description: "Luxury Malaysian body wave hair weave, 4 bundles",
    price: 299985, // 199.99 USD
    originalPrice: 389985, // 259.99 USD
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    category: "female-hair-attachments",
    subcategory: "malaysian",
    rating: 4.8,
    reviews: 156,
    inStock: true,
    features: ["100% Malaysian Hair", "4 Bundles", "Body Wave"],
    tags: ["Luxury", "Natural", "Wave"],
    length: "18-20-22-24 inches"
  },
  {
    id: 4,
    name: "Indian Straight Closure",
    description: "Virgin Indian straight hair with frontal closure",
    price: 194985, // 129.99 USD
    originalPrice: 254985, // 169.99 USD
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop",
    category: "female-hair-attachments",
    subcategory: "indian",
    rating: 4.9,
    reviews: 198,
    inStock: true,
    features: ["Virgin Indian Hair", "4x4 Closure", "Straight Texture"],
    tags: ["Virgin", "Closure", "Straight"],
    length: "18-22 inches"
  },

  // Female Wigs
  {
    id: 5,
    name: "Lace Front Human Hair Wig",
    description: "HD lace front wig with baby hair, 100% human hair",
    price: 449985, // 299.99 USD
    originalPrice: 599985, // 399.99 USD
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    category: "female-wigs",
    subcategory: "lace-front",
    rating: 4.9,
    reviews: 312,
    inStock: true,
    features: ["HD Lace", "100% Human Hair", "Pre-plucked"],
    tags: ["Lace Front", "Natural", "Undetectable"],
    length: "24 inches"
  },
  {
    id: 6,
    name: "U-Part Wig Natural Wave",
    description: "U-part wig with natural wave pattern, easy to install",
    price: 269985, // 179.99 USD
    originalPrice: 359985, // 239.99 USD
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=400&fit=crop",
    category: "female-wigs",
    subcategory: "u-part",
    rating: 4.6,
    reviews: 134,
    inStock: true,
    features: ["U-Part Design", "Natural Wave", "Easy Installation"],
    tags: ["U-Part", "Wave", "Easy"],
    length: "22 inches"
  },
  {
    id: 7,
    name: "Bob Wig Synthetic",
    description: "Short bob wig, heat resistant synthetic fiber",
    price: 89985, // 59.99 USD
    originalPrice: 119985, // 79.99 USD
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=400&fit=crop",
    category: "female-wigs",
    subcategory: "bob",
    rating: 4.5,
    reviews: 89,
    inStock: true,
    features: ["Heat Resistant", "Bob Style", "Synthetic"],
    tags: ["Bob", "Short", "Synthetic"],
    length: "14 inches"
  },
  {
    id: 8,
    name: "360 Lace Frontal Wig",
    description: "Full 360 lace frontal wig, versatile styling options",
    price: 524985, // 349.99 USD
    originalPrice: 674985, // 449.99 USD
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop",
    category: "female-wigs",
    subcategory: "360-lace",
    rating: 4.8,
    reviews: 267,
    inStock: true,
    features: ["360 Lace", "Versatile Styling", "Human Hair"],
    tags: ["360 Lace", "Versatile", "Premium"],
    length: "26 inches"
  },

  // Hair Creams
  {
    id: 9,
    name: "Moisturizing Hair Cream",
    description: "Daily moisturizing cream for all hair types",
    price: 37485, // 24.99 USD
    originalPrice: 52485, // 34.99 USD
    image: "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=400&h=400&fit=crop",
    category: "hair-creams",
    subcategory: "moisturizing",
    rating: 4.7,
    reviews: 178,
    inStock: true,
    features: ["All Hair Types", "Daily Use", "Moisturizing"],
    tags: ["Moisture", "Daily", "Light"],
    size: "250ml"
  },
  {
    id: 10,
    name: "Define & Shine Curl Cream",
    description: "Defines curls while adding brilliant shine",
    price: 44985, // 29.99 USD
    originalPrice: 59985, // 39.99 USD
    image: "https://images.unsplash.com/photo-1596703923338-48f1c07e4f2e?w=400&h=400&fit=crop",
    category: "hair-creams",
    subcategory: "curl",
    rating: 4.8,
    reviews: 223,
    inStock: true,
    features: ["Curl Definition", "Adds Shine", "Frizz Control"],
    tags: ["Curl", "Shine", "Definition"],
    size: "200ml"
  },
  {
    id: 11,
    name: "Argan Oil Hair Cream",
    description: "Rich cream infused with pure argan oil",
    price: 52485, // 34.99 USD
    originalPrice: 67485, // 44.99 USD
    image: "https://images.unsplash.com/photo-1629198720832-9c833b08d0f4?w=400&h=400&fit=crop",
    category: "hair-creams",
    subcategory: "argan-oil",
    rating: 4.9,
    reviews: 189,
    inStock: true,
    features: ["Pure Argan Oil", "Deep Nourishment", "Repairing"],
    tags: ["Argan Oil", "Nourishing", "Repair"],
    size: "300ml"
  },
  {
    id: 12,
    name: "Leave-in Conditioner Cream",
    description: "Lightweight leave-in conditioner for daily use",
    price: 29985, // 19.99 USD
    originalPrice: 44985, // 29.99 USD
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    category: "hair-creams",
    subcategory: "leave-in",
    rating: 4.6,
    reviews: 145,
    inStock: true,
    features: ["Leave-in Formula", "Lightweight", "Detangles"],
    tags: ["Leave-in", "Light", "Conditioner"],
    size: "200ml"
  },

  // Hair Dryers
  {
    id: 13,
    name: "Professional Ionic Hair Dryer",
    description: "High-speed ionic hair dryer with ceramic technology",
    price: 194985, // 129.99 USD
    originalPrice: 254985, // 169.99 USD
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop",
    category: "hair-dryers",
    subcategory: "ionic",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    features: ["Ionic Technology", "3 Heat Settings", "Ceramic Heating"],
    tags: ["Professional", "Ionic", "Fast"],
    wattage: "2000W"
  },
  {
    id: 14,
    name: "Travel Hair Dryer Compact",
    description: "Compact hair dryer perfect for travel",
    price: 74985, // 49.99 USD
    originalPrice: 104985, // 69.99 USD
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&h=400&fit=crop",
    category: "hair-dryers",
    subcategory: "travel",
    rating: 4.5,
    reviews: 97,
    inStock: true,
    features: ["Compact Design", "Dual Voltage", "Foldable Handle"],
    tags: ["Travel", "Compact", "Portable"],
    wattage: "1600W"
  },
  {
    id: 15,
    name: "Ceramic Tourmaline Dryer",
    description: "Ceramic and tourmaline hair dryer for frizz-free results",
    price: 134985, // 89.99 USD
    originalPrice: 179985, // 119.99 USD
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=400&h=400&fit=crop",
    category: "hair-dryers",
    subcategory: "ceramic",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    features: ["Ceramic", "Tourmaline", "Frizz Control"],
    tags: ["Ceramic", "Tourmaline", "Frizz-free"],
    wattage: "1875W"
  },
  {
    id: 16,
    name: "Professional Salon Dryer",
    description: "Heavy-duty salon quality hair dryer",
    price: 239985, // 159.99 USD
    originalPrice: 299985, // 199.99 USD
    image: "https://images.unsplash.com/photo-1560743173-567a3b5658b1?w=400&h=400&fit=crop",
    category: "hair-dryers",
    subcategory: "salon",
    rating: 4.9,
    reviews: 89,
    inStock: true,
    features: ["Professional Grade", "Long Cord", "Cool Shot"],
    tags: ["Professional", "Salon", "Heavy-duty"],
    wattage: "2200W"
  },

  // Hair Oils
  {
    id: 17,
    name: "Pure Argan Oil Treatment",
    description: "100% pure argan oil for hair and scalp treatment",
    price: 59985, // 39.99 USD
    originalPrice: 74985, // 49.99 USD
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=400&h=400&fit=crop",
    category: "hair-oils",
    subcategory: "argan",
    rating: 4.9,
    reviews: 312,
    inStock: true,
    features: ["100% Pure", "Cold Pressed", "Multipurpose"],
    tags: ["Argan", "Pure", "Treatment"],
    size: "100ml"
  },
  {
    id: 18,
    name: "Jojoba Growth Oil",
    description: "Jojoba oil blend for hair growth and strength",
    price: 44985, // 29.99 USD
    originalPrice: 59985, // 39.99 USD
    image: "https://images.unsplash.com/photo-1596703923338-48f1c07e4f2e?w=400&h=400&fit=crop",
    category: "hair-oils",
    subcategory: "jojoba",
    rating: 4.7,
    reviews: 189,
    inStock: true,
    features: ["Promotes Growth", "Strengthens", "Lightweight"],
    tags: ["Growth", "Jojoba", "Light"],
    size: "120ml"
  },
  {
    id: 19,
    name: "Coconut Hair Oil",
    description: "Organic coconut oil for deep conditioning",
    price: 37485, // 24.99 USD
    originalPrice: 52485, // 34.99 USD
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
    category: "hair-oils",
    subcategory: "coconut",
    rating: 4.8,
    reviews: 267,
    inStock: true,
    features: ["Organic Coconut", "Deep Condition", "Heat Protectant"],
    tags: ["Coconut", "Organic", "Conditioning"],
    size: "200ml"
  },
  {
    id: 20,
    name: "Castor Oil Growth Serum",
    description: "Castor oil blend for thickening and growth",
    price: 52485, // 34.99 USD
    originalPrice: 67485, // 44.99 USD
    image: "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=400&h=400&fit=crop",
    category: "hair-oils",
    subcategory: "castor",
    rating: 4.6,
    reviews: 178,
    inStock: true,
    features: ["Promotes Thickness", "Strengthens Roots", "Growth Serum"],
    tags: ["Castor", "Growth", "Thickening"],
    size: "150ml"
  },

  // Shampoos
  {
    id: 21,
    name: "Sulfate-Free Shampoo",
    description: "Gentle sulfate-free shampoo for daily use",
    price: 29985, // 19.99 USD
    originalPrice: 44985, // 29.99 USD
    image: "https://images.unsplash.com/photo-1523294587484-bae93cc91f88?w=400&h=400&fit=crop",
    category: "shampoos",
    subcategory: "sulfate-free",
    rating: 4.8,
    reviews: 312,
    inStock: true,
    features: ["Sulfate Free", "Gentle Cleanse", "All Hair Types"],
    tags: ["Sulfate-free", "Gentle", "Daily"],
    size: "400ml"
  },
  {
    id: 22,
    name: "Volumizing Shampoo",
    description: "Adds volume and body to fine hair",
    price: 37485, // 24.99 USD
    originalPrice: 52485, // 34.99 USD
    image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400&h=400&fit=crop",
    category: "shampoos",
    subcategory: "volumizing",
    rating: 4.7,
    reviews: 189,
    inStock: true,
    features: ["Adds Volume", "Lightweight", "Fine Hair"],
    tags: ["Volume", "Light", "Fine Hair"],
    size: "350ml"
  },
  {
    id: 23,
    name: "Moisture Repair Shampoo",
    description: "Repairs and moisturizes dry, damaged hair",
    price: 44985, // 29.99 USD
    originalPrice: 59985, // 39.99 USD
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    category: "shampoos",
    subcategory: "repair",
    rating: 4.9,
    reviews: 267,
    inStock: true,
    features: ["Repairs Damage", "Deep Moisture", "Keratin Infused"],
    tags: ["Repair", "Moisture", "Damage"],
    size: "500ml"
  },
  {
    id: 24,
    name: "Color Protect Shampoo",
    description: "Protects color-treated hair from fading",
    price: 41985, // 27.99 USD
    originalPrice: 56985, // 37.99 USD
    image: "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=400&h=400&fit=crop",
    category: "shampoos",
    subcategory: "color-protect",
    rating: 4.6,
    reviews: 178,
    inStock: true,
    features: ["Color Protection", "UV Filter", "Sulfate Free"],
    tags: ["Color Protect", "UV Filter", "Treated Hair"],
    size: "400ml"
  }
];

export default products;