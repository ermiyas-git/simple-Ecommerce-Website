export const products = [
  {
    id: 1,
    name: "Classic Black Bonda",
    price: 1200,
    originalPrice: 1500,
    image: "/images/bonda1.jpg",
    images: ["/images/bonda1.jpg", "/images/bonda2.jpg"],
    category: "men",
    description: "High-quality black Bonda designed for daily campus wear. Made with premium cotton blend, durable stitching, and modern fit suitable for all seasons.",
    features: ["Premium Cotton", "Durable Stitching", "Modern Fit", "All Season"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Gray"],
    stock: 15,
    rating: 4.5
  },
  {
    id: 2,
    name: "Traditional Brown Bonda",
    price: 1350,
    originalPrice: 1600,
    image: "/images/bonda2.jpg",
    images: ["/images/bonda2.jpg", "/images/bonda3.jpg"],
    category: "men",
    description: "Authentic Ethiopian brown Bonda with traditional patterns. Perfect for cultural events and campus gatherings.",
    features: ["Traditional Pattern", "Soft Fabric", "Ethnic Design", "Comfort Fit"],
    sizes: ["M", "L", "XL"],
    colors: ["Brown", "Beige"],
    stock: 8,
    rating: 4.7
  },
  {
    id: 3,
    name: "Modern Women's Bonda",
    price: 1250,
    originalPrice: 1450,
    image: "/images/bonda3.jpg",
    images: ["/images/bonda3.jpg", "/images/bonda1.jpg"],
    category: "women",
    description: "Contemporary Bonda design for women with elegant embroidery. Combines tradition with modern fashion.",
    features: ["Embroidery Detail", "Lightweight", "Modern Cut", "Easy Care"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Cream", "Light Blue"],
    stock: 12,
    rating: 4.8
  },
  {
    id: 4,
    name: "Unisex Campus Bonda",
    price: 1100,
    originalPrice: 1300,
    image: "/images/bonda1.jpg",
    images: ["/images/bonda1.jpg", "/images/bonda2.jpg"],
    category: "unisex",
    description: "Versatile unisex Bonda perfect for everyday campus life. Comfortable and stylish for all students.",
    features: ["Unisex Design", "Comfortable", "Easy Wash", "Quick Dry"],
    sizes: ["S", "M", "L"],
    colors: ["Gray", "Navy", "Olive"],
    stock: 20,
    rating: 4.3
  },
  {
    id: 5,
    name: "Premium Fit Bonda",
    price: 1450,
    originalPrice: 1800,
    image: "/images/bonda2.jpg",
    images: ["/images/bonda2.jpg", "/images/bonda3.jpg"],
    category: "men",
    description: "Premium quality Bonda with perfect fit and enhanced durability for long-lasting wear.",
    features: ["Premium Fabric", "Enhanced Fit", "Long Lasting", "Wrinkle Resistant"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Charcoal", "Dark Brown"],
    stock: 6,
    rating: 4.9
  },
  {
    id: 6,
    name: "Student Special Bonda",
    price: 950,
    originalPrice: 1200,
    image: "/images/bonda3.jpg",
    images: ["/images/bonda3.jpg", "/images/bonda1.jpg"],
    category: "unisex",
    description: "Budget-friendly Bonda designed specifically for students. Great quality at an affordable price.",
    features: ["Budget Friendly", "Student Special", "Lightweight", "Easy Maintenance"],
    sizes: ["S", "M", "L"],
    colors: ["Blue", "Gray", "White"],
    stock: 25,
    rating: 4.2
  }
]

export const categories = [
  { id: "all", name: "All Products", count: products.length },
  { id: "men", name: "Men's Bonda", count: products.filter(p => p.category === "men").length },
  { id: "women", name: "Women's Bonda", count: products.filter(p => p.category === "women").length },
  { id: "unisex", name: "Unisex Collection", count: products.filter(p => p.category === "unisex").length }
]