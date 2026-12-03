/* Demo catalogue. Replace image URLs and sample data with your own catalogue. */
const PRODUCTS = [
  {
    "id": 1,
    "name": "Nova X5 5G Smartphone",
    "brand": "Nova",
    "category": "Mobiles",
    "description": "AMOLED display, 5G connectivity and all-day battery life.",
    "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=85",
    "price": 18999,
    "originalPrice": 24999,
    "discount": 24,
    "rating": 4.5,
    "reviewCount": 1842,
    "stock": 10,
    "specifications": {
      "Brand": "Nova",
      "Model": "Nova-101",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "AMOLED display, 5G connectivity and all-day battery life.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard",
      "Premium"
    ],
    "isFeatured": true,
    "isBestSeller": true
  },
  {
    "id": 2,
    "name": "PixelPro A2 Smartphone",
    "brand": "PixelPro",
    "category": "Mobiles",
    "description": "A clean, fast smartphone with an excellent camera system.",
    "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&q=85",
    "price": 24999,
    "originalPrice": 29999,
    "discount": 17,
    "rating": 4.4,
    "reviewCount": 932,
    "stock": 13,
    "specifications": {
      "Brand": "PixelPro",
      "Model": "PixelPro-102",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "A clean, fast smartphone with an excellent camera system.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "id": 3,
    "name": "Orbit M12 Smartphone",
    "brand": "Orbit",
    "category": "Mobiles",
    "description": "A dependable everyday phone with a vivid display.",
    "image": "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=700&q=85",
    "price": 11999,
    "originalPrice": 15999,
    "discount": 25,
    "rating": 4.2,
    "reviewCount": 756,
    "stock": 16,
    "specifications": {
      "Brand": "Orbit",
      "Model": "Orbit-103",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "A dependable everyday phone with a vivid display.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "id": 4,
    "name": "ZenBook Air 14 Laptop",
    "brand": "ZenBook",
    "category": "Laptops",
    "description": "Lightweight laptop for productivity, study and travel.",
    "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85",
    "price": 62990,
    "originalPrice": 74990,
    "discount": 16,
    "rating": 4.6,
    "reviewCount": 523,
    "stock": 19,
    "specifications": {
      "Brand": "ZenBook",
      "Model": "ZenBook-104",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Lightweight laptop for productivity, study and travel.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard",
      "Premium"
    ],
    "isFeatured": true,
    "isBestSeller": true
  },
  {
    "id": 5,
    "name": "WorkMate Pro 15 Laptop",
    "brand": "WorkMate",
    "category": "Laptops",
    "description": "Powerful performance for multitasking and office work.",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&q=85",
    "price": 54990,
    "originalPrice": 64990,
    "discount": 15,
    "rating": 4.3,
    "reviewCount": 418,
    "stock": 22,
    "specifications": {
      "Brand": "WorkMate",
      "Model": "WorkMate-105",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Powerful performance for multitasking and office work.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "id": 6,
    "name": "CreatorBook 16 Laptop",
    "brand": "Creator",
    "category": "Laptops",
    "description": "A large-screen laptop for creative workflows.",
    "image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=85",
    "price": 82990,
    "originalPrice": 94990,
    "discount": 13,
    "rating": 4.5,
    "reviewCount": 287,
    "stock": 25,
    "specifications": {
      "Brand": "Creator",
      "Model": "Creator-106",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "A large-screen laptop for creative workflows.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "id": 7,
    "name": "SoundBeat Wireless Headphones",
    "brand": "SoundBeat",
    "category": "Audio",
    "description": "Comfortable wireless headphones with rich, balanced sound.",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=85",
    "price": 1499,
    "originalPrice": 2499,
    "discount": 40,
    "rating": 4.3,
    "reviewCount": 1250,
    "stock": 28,
    "specifications": {
      "Brand": "SoundBeat",
      "Model": "SoundBeat-107",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Comfortable wireless headphones with rich, balanced sound.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard",
      "Premium"
    ],
    "isFeatured": true,
    "isBestSeller": true
  },
  {
    "id": 8,
    "name": "Studio ANC Headphones",
    "brand": "AudioLab",
    "category": "Audio",
    "description": "Active noise cancellation for focused listening.",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=85",
    "price": 4999,
    "originalPrice": 6999,
    "discount": 29,
    "rating": 4.5,
    "reviewCount": 862,
    "stock": 31,
    "specifications": {
      "Brand": "AudioLab",
      "Model": "AudioLab-108",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Active noise cancellation for focused listening.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "id": 9,
    "name": "Pulse Mini Bluetooth Speaker",
    "brand": "Pulse",
    "category": "Audio",
    "description": "Portable speaker with punchy sound and compact design.",
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=85",
    "price": 1999,
    "originalPrice": 2999,
    "discount": 33,
    "rating": 4.2,
    "reviewCount": 638,
    "stock": 34,
    "specifications": {
      "Brand": "Pulse",
      "Model": "Pulse-109",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Portable speaker with punchy sound and compact design.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "id": 10,
    "name": "FitTrack Smart Watch",
    "brand": "FitTrack",
    "category": "Wearables",
    "description": "Track daily activity, notifications and wellness metrics.",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85",
    "price": 2499,
    "originalPrice": 3999,
    "discount": 38,
    "rating": 4.1,
    "reviewCount": 945,
    "stock": 37,
    "specifications": {
      "Brand": "FitTrack",
      "Model": "FitTrack-110",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Track daily activity, notifications and wellness metrics.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard",
      "Premium"
    ],
    "isFeatured": true,
    "isBestSeller": true
  },
  {
    "id": 11,
    "name": "Active Pro Watch",
    "brand": "Active",
    "category": "Wearables",
    "description": "Bright display, sports modes and a sleek strap.",
    "image": "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=700&q=85",
    "price": 5999,
    "originalPrice": 7999,
    "discount": 25,
    "rating": 4.4,
    "reviewCount": 431,
    "stock": 40,
    "specifications": {
      "Brand": "Active",
      "Model": "Active-111",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Bright display, sports modes and a sleek strap.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "id": 12,
    "name": "AirLite Fitness Band",
    "brand": "AirLite",
    "category": "Wearables",
    "description": "Simple activity tracking in a lightweight design.",
    "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=700&q=85",
    "price": 1299,
    "originalPrice": 1999,
    "discount": 35,
    "rating": 4.0,
    "reviewCount": 712,
    "stock": 43,
    "specifications": {
      "Brand": "AirLite",
      "Model": "AirLite-112",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Simple activity tracking in a lightweight design.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "id": 13,
    "name": "Mechanical Keyboard 87-Key",
    "brand": "KeyCraft",
    "category": "Accessories",
    "description": "Tactile mechanical keys in a compact layout.",
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=85",
    "price": 2299,
    "originalPrice": 3499,
    "discount": 34,
    "rating": 4.6,
    "reviewCount": 529,
    "stock": 3,
    "specifications": {
      "Brand": "KeyCraft",
      "Model": "KeyCraft-113",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Tactile mechanical keys in a compact layout.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 14,
    "name": "Ergo Wireless Mouse",
    "brand": "ClickPro",
    "category": "Accessories",
    "description": "Comfortable wireless mouse for work and everyday use.",
    "image": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=700&q=85",
    "price": 799,
    "originalPrice": 1299,
    "discount": 38,
    "rating": 4.3,
    "reviewCount": 1830,
    "stock": 6,
    "specifications": {
      "Brand": "ClickPro",
      "Model": "ClickPro-114",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Comfortable wireless mouse for work and everyday use.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": true
  },
  {
    "id": 15,
    "name": "USB-C 7-in-1 Hub",
    "brand": "Connectix",
    "category": "Accessories",
    "description": "Expand your laptop connectivity with one compact hub.",
    "image": "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=700&q=85",
    "price": 1799,
    "originalPrice": 2499,
    "discount": 28,
    "rating": 4.2,
    "reviewCount": 476,
    "stock": 9,
    "specifications": {
      "Brand": "Connectix",
      "Model": "Connectix-115",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Expand your laptop connectivity with one compact hub.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 16,
    "name": "HD Webcam 1080p",
    "brand": "ViewPoint",
    "category": "Accessories",
    "description": "Clear full-HD video for meetings and online classes.",
    "image": "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=700&q=85",
    "price": 1899,
    "originalPrice": 2799,
    "discount": 32,
    "rating": 4.1,
    "reviewCount": 398,
    "stock": 0,
    "specifications": {
      "Brand": "ViewPoint",
      "Model": "ViewPoint-116",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Clear full-HD video for meetings and online classes.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 17,
    "name": "Smart LED Desk Lamp",
    "brand": "GlowHome",
    "category": "Home",
    "description": "Adjustable brightness for reading and focused work.",
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&q=85",
    "price": 1299,
    "originalPrice": 1999,
    "discount": 35,
    "rating": 4.3,
    "reviewCount": 612,
    "stock": 15,
    "specifications": {
      "Brand": "GlowHome",
      "Model": "GlowHome-117",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Adjustable brightness for reading and focused work.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 18,
    "name": "Air Fryer 4L",
    "brand": "KitchenEase",
    "category": "Home",
    "description": "Convenient cooking with adjustable temperature controls.",
    "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=700&q=85",
    "price": 4999,
    "originalPrice": 6999,
    "discount": 29,
    "rating": 4.4,
    "reviewCount": 731,
    "stock": 18,
    "specifications": {
      "Brand": "KitchenEase",
      "Model": "KitchenEase-118",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Convenient cooking with adjustable temperature controls.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 19,
    "name": "Stainless Steel Bottle",
    "brand": "HydroGo",
    "category": "Home",
    "description": "Reusable insulated bottle for everyday hydration.",
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=85",
    "price": 499,
    "originalPrice": 799,
    "discount": 38,
    "rating": 4.2,
    "reviewCount": 1524,
    "stock": 21,
    "specifications": {
      "Brand": "HydroGo",
      "Model": "HydroGo-119",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Reusable insulated bottle for everyday hydration.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 20,
    "name": "Cotton Bedsheet Set",
    "brand": "CasaLiving",
    "category": "Home",
    "description": "Soft cotton bedsheet set with matching pillow covers.",
    "image": "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=700&q=85",
    "price": 1199,
    "originalPrice": 1799,
    "discount": 33,
    "rating": 4.1,
    "reviewCount": 504,
    "stock": 24,
    "specifications": {
      "Brand": "CasaLiving",
      "Model": "CasaLiving-120",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Soft cotton bedsheet set with matching pillow covers.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 21,
    "name": "Classic Casual Shirt",
    "brand": "ThreadLine",
    "category": "Fashion",
    "description": "Versatile casual shirt for everyday styling.",
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=85",
    "price": 899,
    "originalPrice": 1499,
    "discount": 40,
    "rating": 4.0,
    "reviewCount": 847,
    "stock": 27,
    "specifications": {
      "Brand": "ThreadLine",
      "Model": "ThreadLine-121",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Versatile casual shirt for everyday styling.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard",
      "Premium"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 22,
    "name": "Everyday Running Shoes",
    "brand": "Stride",
    "category": "Fashion",
    "description": "Lightweight running shoes with cushioned support.",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=85",
    "price": 1799,
    "originalPrice": 2999,
    "discount": 40,
    "rating": 4.3,
    "reviewCount": 1102,
    "stock": 30,
    "specifications": {
      "Brand": "Stride",
      "Model": "Stride-122",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Lightweight running shoes with cushioned support.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard",
      "Premium"
    ],
    "isFeatured": false,
    "isBestSeller": true
  },
  {
    "id": 23,
    "name": "Minimal Backpack 25L",
    "brand": "CarryOn",
    "category": "Fashion",
    "description": "Organised everyday backpack with a roomy main compartment.",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=85",
    "price": 1299,
    "originalPrice": 1999,
    "discount": 35,
    "rating": 4.2,
    "reviewCount": 697,
    "stock": 33,
    "specifications": {
      "Brand": "CarryOn",
      "Model": "CarryOn-123",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Organised everyday backpack with a roomy main compartment.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 24,
    "name": "Classic Analog Watch",
    "brand": "TimeCraft",
    "category": "Fashion",
    "description": "Minimal analog watch with a timeless design.",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700&q=85",
    "price": 2199,
    "originalPrice": 3499,
    "discount": 37,
    "rating": 4.4,
    "reviewCount": 381,
    "stock": 36,
    "specifications": {
      "Brand": "TimeCraft",
      "Model": "TimeCraft-124",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Minimal analog watch with a timeless design.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 25,
    "name": "The Art of Focus",
    "brand": "PaperLeaf",
    "category": "Books",
    "description": "A practical guide to building better focus and habits.",
    "image": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=85",
    "price": 399,
    "originalPrice": 599,
    "discount": 33,
    "rating": 4.6,
    "reviewCount": 2098,
    "stock": 39,
    "specifications": {
      "Brand": "PaperLeaf",
      "Model": "PaperLeaf-125",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "A practical guide to building better focus and habits.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": true
  },
  {
    "id": 26,
    "name": "Learning JavaScript",
    "brand": "CodeShelf",
    "category": "Books",
    "description": "A beginner-friendly introduction to modern JavaScript.",
    "image": "https://images.unsplash.com/photo-1512821190229-4c7d6f4a5e1e?w=700&q=85",
    "price": 649,
    "originalPrice": 899,
    "discount": 28,
    "rating": 4.5,
    "reviewCount": 983,
    "stock": 42,
    "specifications": {
      "Brand": "CodeShelf",
      "Model": "CodeShelf-126",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "A beginner-friendly introduction to modern JavaScript.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 27,
    "name": "The Creative Mind",
    "brand": "PaperLeaf",
    "category": "Books",
    "description": "Ideas and exercises to encourage creative thinking.",
    "image": "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700&q=85",
    "price": 299,
    "originalPrice": 450,
    "discount": 34,
    "rating": 4.2,
    "reviewCount": 567,
    "stock": 2,
    "specifications": {
      "Brand": "PaperLeaf",
      "Model": "PaperLeaf-127",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Ideas and exercises to encourage creative thinking.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 28,
    "name": "Wireless Game Controller",
    "brand": "PlayForge",
    "category": "Gaming",
    "description": "Comfortable controller for compatible gaming devices.",
    "image": "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=700&q=85",
    "price": 2199,
    "originalPrice": 2999,
    "discount": 27,
    "rating": 4.3,
    "reviewCount": 651,
    "stock": 5,
    "specifications": {
      "Brand": "PlayForge",
      "Model": "PlayForge-128",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Comfortable controller for compatible gaming devices.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 29,
    "name": "RGB Gaming Mouse Pad",
    "brand": "PlayForge",
    "category": "Gaming",
    "description": "Smooth extended mouse pad with RGB edge lighting.",
    "image": "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=700&q=85",
    "price": 699,
    "originalPrice": 1199,
    "discount": 42,
    "rating": 4.1,
    "reviewCount": 443,
    "stock": 8,
    "specifications": {
      "Brand": "PlayForge",
      "Model": "PlayForge-129",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Smooth extended mouse pad with RGB edge lighting.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 30,
    "name": "Gaming Headset Surround",
    "brand": "GameTone",
    "category": "Gaming",
    "description": "Immersive audio and a clear microphone for gaming.",
    "image": "https://images.unsplash.com/photo-1612444530582-fc66183b16f8?w=700&q=85",
    "price": 2499,
    "originalPrice": 3499,
    "discount": 29,
    "rating": 4.4,
    "reviewCount": 729,
    "stock": 11,
    "specifications": {
      "Brand": "GameTone",
      "Model": "GameTone-130",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Immersive audio and a clear microphone for gaming.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 31,
    "name": "Portable SSD 1TB",
    "brand": "DataVault",
    "category": "Storage",
    "description": "Fast portable storage for backups and large files.",
    "image": "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=700&q=85",
    "price": 5999,
    "originalPrice": 7999,
    "discount": 25,
    "rating": 4.6,
    "reviewCount": 392,
    "stock": 14,
    "specifications": {
      "Brand": "DataVault",
      "Model": "DataVault-131",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Fast portable storage for backups and large files.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": true
  },
  {
    "id": 32,
    "name": "256GB USB Flash Drive",
    "brand": "DataVault",
    "category": "Storage",
    "description": "Compact high-capacity USB storage.",
    "image": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=700&q=85",
    "price": 799,
    "originalPrice": 1199,
    "discount": 33,
    "rating": 4.2,
    "reviewCount": 1160,
    "stock": 17,
    "specifications": {
      "Brand": "DataVault",
      "Model": "DataVault-132",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Compact high-capacity USB storage.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 33,
    "name": "Wi-Fi 6 Router",
    "brand": "NetWave",
    "category": "Networking",
    "description": "Reliable dual-band connectivity for home and office.",
    "image": "https://images.unsplash.com/photo-1597848212624-e6d7e8c9f4d4?w=700&q=85",
    "price": 3299,
    "originalPrice": 4499,
    "discount": 27,
    "rating": 4.3,
    "reviewCount": 508,
    "stock": 20,
    "specifications": {
      "Brand": "NetWave",
      "Model": "NetWave-133",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Reliable dual-band connectivity for home and office.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 34,
    "name": "Surge Protector 6 Socket",
    "brand": "SafePower",
    "category": "Accessories",
    "description": "Multi-socket surge protection for everyday devices.",
    "image": "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=700&q=85",
    "price": 899,
    "originalPrice": 1399,
    "discount": 36,
    "rating": 4.1,
    "reviewCount": 783,
    "stock": 23,
    "specifications": {
      "Brand": "SafePower",
      "Model": "SafePower-134",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Multi-socket surge protection for everyday devices.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 35,
    "name": "Portable Power Bank 20000mAh",
    "brand": "VoltGo",
    "category": "Accessories",
    "description": "High-capacity portable charging for compatible devices.",
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=700&q=85",
    "price": 1799,
    "originalPrice": 2499,
    "discount": 28,
    "rating": 4.2,
    "reviewCount": 934,
    "stock": 26,
    "specifications": {
      "Brand": "VoltGo",
      "Model": "VoltGo-135",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "High-capacity portable charging for compatible devices.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "id": 36,
    "name": "Desk Organiser Set",
    "brand": "WorkSpace",
    "category": "Home",
    "description": "Keep your desk tidy with a practical organiser set.",
    "image": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=700&q=85",
    "price": 599,
    "originalPrice": 999,
    "discount": 40,
    "rating": 4.0,
    "reviewCount": 318,
    "stock": 29,
    "specifications": {
      "Brand": "WorkSpace",
      "Model": "WorkSpace-136",
      "Warranty": "1 year manufacturer warranty",
      "Colour": "As shown in product image",
      "Material": "Premium quality materials"
    },
    "features": [
      "Keep your desk tidy with a practical organiser set.",
      "Designed for everyday convenience",
      "Quality checked before dispatch"
    ],
    "availableVariations": [
      "Standard"
    ],
    "isFeatured": false,
    "isBestSeller": false
  }
];
const CATEGORIES = [{name:'Mobiles',icon:'📱',copy:'Smartphones & more'},{name:'Laptops',icon:'💻',copy:'Work and create'},{name:'Audio',icon:'🎧',copy:'Listen your way'},{name:'Wearables',icon:'⌚',copy:'Stay connected'},{name:'Accessories',icon:'⌨️',copy:'Little upgrades'},{name:'Home',icon:'🏡',copy:'Make it yours'},{name:'Fashion',icon:'👟',copy:'Everyday style'},{name:'Books',icon:'📚',copy:'Read and explore'},{name:'Gaming',icon:'🎮',copy:'Level up'}];
