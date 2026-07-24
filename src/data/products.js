const products = [
  {
    id: 1,
    name: "Premium Floral Kurti",
    category: "Women",
    badge: "SALE",
    price: 1499,
    oldPrice: 1999,
    rating: 4.8,
    reviews: 124,
    description:
      "Premium breathable cotton kurti perfect for everyday elegance and festive occasions.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#000000", "#ffffff", "#ef4444", "#3b82f6"],
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
  },

  {
    id: 2,
    name: "Elegant Cotton Saree",
    category: "Women",
    badge: "TRENDING",
    price: 2599,
    oldPrice: 3299,
    rating: 4.9,
    reviews: 214,
    description:
      "Beautiful cotton saree with premium embroidery for festive celebrations.",
    sizes: ["Free Size"],
    colors: ["#ef4444", "#fbbf24", "#000000"],
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
  },

  {
    id: 3,
    name: "Summer Maxi Dress",
    category: "Women",
    badge: "NEW",
    price: 1899,
    oldPrice: 2399,
    rating: 4.7,
    reviews: 95,
    description:
      "Soft and lightweight maxi dress designed for summer comfort.",
    sizes: ["S", "M", "L"],
    colors: ["#ffffff", "#3b82f6", "#ec4899"],
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800",
  },

  {
    id: 4,
    name: "Denim Jacket",
    category: "Women",
    badge: "HOT",
    price: 2299,
    oldPrice: 2999,
    rating: 4.8,
    reviews: 147,
    description:
      "Stylish denim jacket with a modern slim fit for all seasons.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#1d4ed8"],
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800",
  },

  {
    id: 5,
    name: "Men's Casual Shirt",
    category: "Men",
    badge: "SALE",
    price: 999,
    oldPrice: 1499,
    rating: 4.6,
    reviews: 88,
    description:
      "Premium cotton casual shirt with a comfortable regular fit.",
    sizes: ["M", "L", "XL"],
    colors: ["#ffffff", "#000000", "#3b82f6"],
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800",
  },

  {
    id: 6,
    name: "Polo T-Shirt",
    category: "Men",
    badge: "POPULAR",
    price: 899,
    oldPrice: 1199,
    rating: 4.5,
    reviews: 102,
    description:
      "Classic polo t-shirt with breathable premium fabric.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#000000", "#ffffff", "#10b981"],
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
  },

  {
    id: 7,
    name: "Oversized Hoodie",
    category: "Men",
    badge: "NEW",
    price: 1799,
    oldPrice: 2299,
    rating: 4.8,
    reviews: 163,
    description:
      "Warm oversized hoodie designed for casual everyday wear.",
    sizes: ["M", "L", "XL"],
    colors: ["#000000", "#6b7280"],
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
  },

  {
    id: 8,
    name: "Formal Slim Shirt",
    category: "Men",
    badge: "BEST",
    price: 1499,
    oldPrice: 1999,
    rating: 4.7,
    reviews: 111,
    description:
      "Slim fit formal shirt perfect for office and business meetings.",
    sizes: ["M", "L", "XL"],
    colors: ["#ffffff", "#1e3a8a"],
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
  },

  {
    id: 9,
    name: "Leather Handbag",
    category: "Accessories",
    badge: "HOT",
    price: 2199,
    oldPrice: 2899,
    rating: 4.9,
    reviews: 184,
    description:
      "Elegant leather handbag with spacious compartments.",
    sizes: ["One Size"],
    colors: ["#000000", "#92400e"],
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
  },

  {
    id: 10,
    name: "Luxury Wrist Watch",
    category: "Accessories",
    badge: "LUXURY",
    price: 3499,
    oldPrice: 4299,
    rating: 4.9,
    reviews: 201,
    description:
      "Premium stainless steel wrist watch with elegant design.",
    sizes: ["One Size"],
    colors: ["#000000", "#d4af37"],
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",
  },
    {
    id: 11,
    name: "White Sneakers",
    category: "Footwear",
    badge: "TRENDING",
    price: 2799,
    oldPrice: 3499,
    rating: 4.8,
    reviews: 165,
    description:
      "Comfortable white sneakers designed for everyday fashion and all-day comfort.",
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["#ffffff"],
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
  },

  {
    id: 12,
    name: "Running Shoes",
    category: "Footwear",
    badge: "SALE",
    price: 2899,
    oldPrice: 3599,
    rating: 4.7,
    reviews: 143,
    description:
      "Lightweight running shoes with cushioned soles for superior performance.",
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["#000000", "#ef4444"],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  },

  {
    id: 13,
    name: "Classic Sandals",
    category: "Footwear",
    badge: "HOT",
    price: 1499,
    oldPrice: 1899,
    rating: 4.6,
    reviews: 87,
    description:
      "Stylish sandals crafted for comfort and elegance.",
    sizes: ["5", "6", "7", "8", "9"],
    colors: ["#92400e"],
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800",
  },

  {
    id: 14,
    name: "Women's Heels",
    category: "Footwear",
    badge: "NEW",
    price: 2399,
    oldPrice: 2899,
    rating: 4.8,
    reviews: 119,
    description:
      "Elegant high heels perfect for parties and formal occasions.",
    sizes: ["5", "6", "7", "8"],
    colors: ["#000000", "#ef4444"],
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
  },

  {
    id: 15,
    name: "Kids Printed T-Shirt",
    category: "Kids",
    badge: "NEW",
    price: 699,
    oldPrice: 999,
    rating: 4.5,
    reviews: 52,
    description:
      "Soft cotton t-shirt with colorful cartoon prints.",
    sizes: ["2Y", "4Y", "6Y", "8Y"],
    colors: ["#ffffff", "#3b82f6"],
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800",
  },

  {
    id: 16,
    name: "Kids Party Dress",
    category: "Kids",
    badge: "BEST",
    price: 1499,
    oldPrice: 1999,
    rating: 4.9,
    reviews: 76,
    description:
      "Beautiful party dress designed for birthdays and celebrations.",
    sizes: ["2Y", "4Y", "6Y"],
    colors: ["#ec4899", "#ffffff"],
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
  },

  {
    id: 17,
    name: "School Backpack",
    category: "Kids",
    badge: "POPULAR",
    price: 1299,
    oldPrice: 1699,
    rating: 4.7,
    reviews: 96,
    description:
      "Spacious and durable backpack for school and travel.",
    sizes: ["Standard"],
    colors: ["#1d4ed8", "#ef4444"],
    image:
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800",
  },

  {
    id: 18,
    name: "Stylish Sunglasses",
    category: "Accessories",
    badge: "HOT",
    price: 899,
    oldPrice: 1299,
    rating: 4.6,
    reviews: 118,
    description:
      "UV-protected sunglasses with a modern premium frame.",
    sizes: ["Standard"],
    colors: ["#000000"],
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
  },

  {
    id: 19,
    name: "Leather Wallet",
    category: "Accessories",
    badge: "BEST",
    price: 999,
    oldPrice: 1399,
    rating: 4.8,
    reviews: 131,
    description:
      "Premium leather wallet with multiple card compartments.",
    sizes: ["Standard"],
    colors: ["#92400e", "#000000"],
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800",
  },

  {
    id: 20,
    name: "Travel Duffel Bag",
    category: "Accessories",
    badge: "NEW",
    price: 2499,
    oldPrice: 2999,
    rating: 4.8,
    reviews: 112,
    description:
      "Large-capacity duffel bag suitable for travel and gym use.",
    sizes: ["Large"],
    colors: ["#000000", "#6b7280"],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  },
];

export default products;