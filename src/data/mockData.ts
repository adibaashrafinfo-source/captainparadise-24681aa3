// ===== HOTEL DATA =====
export interface Room {
  id: string;
  name: string;
  type: "single" | "deluxe" | "suite";
  price: number;
  image: string;
  images: string[];
  description: string;
  amenities: string[];
  capacity: number;
  size: string;
}

export const rooms: Room[] = [
  {
    id: "room-1",
    name: "Classic Single Room",
    type: "single",
    price: 3500,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800",
      "https://images.unsplash.com/photo-1590490360182-c33d955f4e24?w=800",
    ],
    description: "A cozy single room with modern amenities, perfect for solo travelers seeking comfort and tranquility.",
    amenities: ["WiFi", "AC", "TV", "Room Service", "Hot Water"],
    capacity: 1,
    size: "200 sq ft",
  },
  {
    id: "room-2",
    name: "Deluxe Double Room",
    type: "deluxe",
    price: 5500,
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800",
    images: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
    ],
    description: "Spacious deluxe room with premium furnishings, balcony views, and luxury bathroom amenities.",
    amenities: ["WiFi", "AC", "TV", "Room Service", "Hot Water", "Mini Bar", "Balcony", "Breakfast"],
    capacity: 2,
    size: "350 sq ft",
  },
  {
    id: "room-3",
    name: "Royal Suite",
    type: "suite",
    price: 9500,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800",
    ],
    description: "Our finest suite offering panoramic views, a private lounge area, jacuzzi, and personalized butler service.",
    amenities: ["WiFi", "AC", "TV", "Room Service", "Hot Water", "Mini Bar", "Balcony", "Breakfast", "Jacuzzi", "Butler Service", "Living Room"],
    capacity: 4,
    size: "600 sq ft",
  },
  {
    id: "room-4",
    name: "Family Deluxe Room",
    type: "deluxe",
    price: 7000,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
    ],
    description: "Perfect for families, featuring two queen beds and a comfortable sitting area with garden views.",
    amenities: ["WiFi", "AC", "TV", "Room Service", "Hot Water", "Mini Bar", "Breakfast", "Garden View"],
    capacity: 4,
    size: "450 sq ft",
  },
];

// ===== RESORT DATA =====
export interface ResortPackage {
  id: string;
  name: string;
  type: "day" | "night" | "corporate";
  price: number;
  image: string;
  description: string;
  includes: string[];
  duration: string;
  maxGuests: number;
}

export const resortPackages: ResortPackage[] = [
  {
    id: "pkg-1",
    name: "Day Retreat Package",
    type: "day",
    price: 2500,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    description: "Enjoy a full day of relaxation with pool access, lunch, and nature trails.",
    includes: ["Pool Access", "Lunch Buffet", "Nature Trail", "Garden Tour", "Welcome Drink"],
    duration: "Full Day (9AM - 6PM)",
    maxGuests: 20,
  },
  {
    id: "pkg-2",
    name: "Night Stay Package",
    type: "night",
    price: 6000,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    description: "Overnight stay in luxury cottages with dinner, breakfast, BBQ night, and bonfire.",
    includes: ["Cottage Stay", "Dinner & Breakfast", "BBQ Night", "Bonfire", "Pool Access", "Nature Walk"],
    duration: "1 Night / 2 Days",
    maxGuests: 30,
  },
  {
    id: "pkg-3",
    name: "Corporate Retreat",
    type: "corporate",
    price: 15000,
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800",
    description: "Team building package with conference room, meals, activities, and accommodation.",
    includes: ["Conference Room", "All Meals", "Team Activities", "Accommodation", "Pool Access", "Projector & AV", "Transport"],
    duration: "2 Days / 1 Night",
    maxGuests: 50,
  },
];

export const resortGallery = [
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800",
];

export const resortActivities = [
  { name: "Swimming Pool", icon: "🏊", description: "Olympic-size pool with separate kids' area" },
  { name: "BBQ & Grill", icon: "🍖", description: "Open-air BBQ stations with fresh ingredients" },
  { name: "Nature Trails", icon: "🌿", description: "Guided trails through lush greenery" },
  { name: "Bonfire Night", icon: "🔥", description: "Evening bonfires with music and snacks" },
  { name: "Events & Weddings", icon: "🎉", description: "Venue for celebrations up to 500 guests" },
  { name: "Fishing", icon: "🎣", description: "Pond fishing with all equipment provided" },
];

// ===== AGRO DATA =====
export interface AgroProduct {
  id: string;
  name: string;
  category: "cow" | "goat";
  price: number;
  image: string;
  images: string[];
  description: string;
  weight: string;
  age: string;
  breed: string;
  health: string;
}

export const agroProducts: AgroProduct[] = [
  {
    id: "agro-1",
    name: "Premium Sahiwal Cow",
    category: "cow",
    price: 85000,
    image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=800",
    images: [
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=800",
      "https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=800",
    ],
    description: "Healthy Sahiwal breed cow, well-fed with organic feed. Perfect for dairy or Qurbani.",
    weight: "280 kg",
    age: "3 years",
    breed: "Sahiwal",
    health: "Vaccinated & Dewormed",
  },
  {
    id: "agro-2",
    name: "Deshi Bull",
    category: "cow",
    price: 120000,
    image: "https://images.unsplash.com/photo-1527153907251-24da967e9eda?w=800",
    images: [
      "https://images.unsplash.com/photo-1527153907251-24da967e9eda?w=800",
    ],
    description: "Strong and healthy Deshi bull, raised on natural pasture. Ideal for Qurbani.",
    weight: "350 kg",
    age: "4 years",
    breed: "Deshi",
    health: "Vaccinated & Dewormed",
  },
  {
    id: "agro-3",
    name: "Black Bengal Goat",
    category: "goat",
    price: 18000,
    image: "https://images.unsplash.com/photo-1524024973431-2ad916746264?w=800",
    images: [
      "https://images.unsplash.com/photo-1524024973431-2ad916746264?w=800",
    ],
    description: "Premium Black Bengal goat, known for tender meat quality. Farm-raised with care.",
    weight: "25 kg",
    age: "1.5 years",
    breed: "Black Bengal",
    health: "Vaccinated",
  },
  {
    id: "agro-4",
    name: "Jamunapari Goat",
    category: "goat",
    price: 22000,
    image: "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=800",
    images: [
      "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=800",
    ],
    description: "Large Jamunapari breed goat, excellent for both milk and meat. Well-maintained.",
    weight: "35 kg",
    age: "2 years",
    breed: "Jamunapari",
    health: "Vaccinated & Dewormed",
  },
  {
    id: "agro-5",
    name: "Crossbreed Friesian Cow",
    category: "cow",
    price: 150000,
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800",
    images: [
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800",
    ],
    description: "High-quality Friesian crossbreed, excellent milk production. Strong and healthy.",
    weight: "400 kg",
    age: "3.5 years",
    breed: "Friesian Cross",
    health: "Fully Vaccinated",
  },
  {
    id: "agro-6",
    name: "Boer Goat",
    category: "goat",
    price: 28000,
    image: "https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=800",
    images: [
      "https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=800",
    ],
    description: "Imported Boer breed goat, large-sized with excellent meat yield.",
    weight: "45 kg",
    age: "2 years",
    breed: "Boer",
    health: "Vaccinated & Dewormed",
  },
];

// ===== BOOKING & ORDER TYPES =====
export interface Booking {
  id: string;
  type: "hotel" | "resort";
  itemId: string;
  itemName: string;
  guestName: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

export interface CartItem {
  product: AgroProduct;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerName: string;
  phone: string;
  address: string;
  deliveryOption: "pickup" | "delivery";
  paymentMethod: "bkash" | "nagad" | "cod";
  totalPrice: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
}

// ===== TESTIMONIALS =====
export const testimonials = [
  { name: "Rahim Ahmed", text: "Amazing hotel experience! The rooms were spotless and the staff was incredibly welcoming.", rating: 5 },
  { name: "Fatima Khan", text: "The resort weekend was unforgettable. Kids loved the pool and we enjoyed the BBQ night.", rating: 5 },
  { name: "Karim Hossain", text: "Bought a cow from their agro section — healthy, well-fed, and delivered on time!", rating: 4 },
  { name: "Nasreen Begum", text: "Corporate retreat was perfectly organized. Great facilities and food.", rating: 5 },
];
