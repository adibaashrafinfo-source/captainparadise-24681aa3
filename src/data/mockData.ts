// ===== REAL ESTATE DATA =====
import building3dView from "@/assets/building-3d-view.jpg";
import rooftopGarden from "@/assets/rooftop-garden.jpg";
import locationMap from "@/assets/location-map.jpg";
import floorPlanTypical from "@/assets/floor-plan-typical.jpg";
import floorPlanUnitA from "@/assets/floor-plan-unit-a.jpg";
import floorPlanUnitB from "@/assets/floor-plan-unit-b.jpg";
import floorPlanUnitC from "@/assets/floor-plan-unit-c.jpg";
import floorPlanUnitD from "@/assets/floor-plan-unit-d.jpg";

export interface PropertyUnit {
  id: string;
  name: string;
  size: string;
  price: number;
  floorPlan: string;
  beds: number;
  living: number;
  dining: number;
  kitchen: number;
  toilets: number;
  balconies: number;
  parking: boolean;
  description: string;
}

export const projectInfo = {
  name: "Captain Paradise",
  company: "Captain Real Estate Ltd.",
  tagline: "Navigating dreams to meet driveways..",
  motto: "Inspired Living, Intelligent Solutions",
  location: "112, Flora Pass Road, South Khulshi, Chattogram",
  landArea: "10.35 Katha",
  projectType: "Commercial cum Residential Project",
  stories: "12 Storied (2 Basement + Ground + 9 Floor)",
  basements: 2,
  totalApartments: 36,
  totalParking: 36,
  lifts: 2,
  stairs: 1,
  apartmentsPerFloor: 4,
  unitSize: "1,600 sft (+/-)",
  estimatedDuration: "36 months",
  landSharePrice: 2700000, // 27 lakh
  bookingAmount: 300000, // 3 lakh
  ownerAssociationDeposit: 50000, // 50,000
  contactNumbers: ["+880 1881-637074", "+880 1858-164954"],
  images: {
    building3d: building3dView,
    rooftop: rooftopGarden,
    locationMap: locationMap,
    floorPlanTypical: floorPlanTypical,
  },
  introduction: "Captain Real Estate Ltd. specializes in luxury real estate tailored for them who value precision, prestige, and security. With a commitment to excellence and timeless design, we offer properties that stand strong as both homes and investments. Here, you can experience the artistry of real estate and find your Compass in the Real Estate Landscape.",
  nearbyPlaces: [
    "Chattogram Veterinary and Animal Sciences University",
    "Port City University",
    "Prime University",
    "USTC Medical College",
    "Medical Centre Hospital",
    "Holy Crescent Hospital",
    "Pahartoli College",
    "Foy's Lake",
    "Chattogram Zoo",
    "Sea World",
    "Jhautola Market",
    "Shwapno Super Shop",
  ],
  termsAndConditions: [
    "4 apartment will be constructed per floor and a total of 36 apartments will be constructed in the building.",
    "Clients can book/reserve a flat by filling the Booking Form and paying ৳3,00,000 only.",
    "Captain Real Estate Ltd. will prepare 2 original SALE DEED on non-judicial stamp after getting down payment.",
    "Each apartment will be distributed through a transparent lottery in the presence of all shareholders.",
    "Parking shall be open to share owners.",
    "Building construction costs will be borne equally by all the shareholders.",
    "Total land share value ৳27,00,000 per flat.",
    "Balance amount will be paid before 1 week of land registration.",
    "For cancellation, 10% of paid amount will be deducted as cancellation charge.",
  ],
  registrationPackage: [
    "Land registration with mutation",
    "Working plan",
    "CDA plan",
    "Soil Test",
  ],
};

export const propertyUnits: PropertyUnit[] = [
  {
    id: "unit-a",
    name: "Unit A",
    size: "1,600 sft",
    price: 2700000,
    floorPlan: floorPlanUnitA,
    beds: 3,
    living: 1,
    dining: 1,
    kitchen: 1,
    toilets: 3,
    balconies: 3,
    parking: true,
    description: "A beautifully designed 3-bedroom apartment with spacious living and dining areas, modern kitchen, 3 bathrooms, and 3 private balconies. Includes dedicated car parking.",
  },
  {
    id: "unit-b",
    name: "Unit B",
    size: "1,600 sft",
    price: 2700000,
    floorPlan: floorPlanUnitB,
    beds: 3,
    living: 1,
    dining: 1,
    kitchen: 1,
    toilets: 3,
    balconies: 3,
    parking: true,
    description: "Premium corner unit featuring 3 well-appointed bedrooms including a master suite, open-plan living and dining, contemporary kitchen, and 3 airy balconies with city views.",
  },
  {
    id: "unit-c",
    name: "Unit C",
    size: "1,600 sft",
    price: 2700000,
    floorPlan: floorPlanUnitC,
    beds: 3,
    living: 1,
    dining: 1,
    kitchen: 1,
    toilets: 3,
    balconies: 3,
    parking: true,
    description: "Elegantly laid out apartment with 3 generously sized bedrooms, a family living area, formal dining space, 3 modern bathrooms, and 3 balconies overlooking greenery.",
  },
  {
    id: "unit-d",
    name: "Unit D",
    size: "1,600 sft",
    price: 2700000,
    floorPlan: floorPlanUnitD,
    beds: 3,
    living: 1,
    dining: 1,
    kitchen: 1,
    toilets: 3,
    balconies: 3,
    parking: true,
    description: "Spacious corner unit with family living room, 3 bedrooms with attached utilities, modern kitchen, 3 well-ventilated balconies, and included parking space.",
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
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80",
      "https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=800&q=80"],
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
    image: "https://images.unsplash.com/photo-1524024973431-2ad916746264?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1524024973431-2ad916746264?w=800&q=80",
      "https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=800&q=80"],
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
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80",
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=800&q=80"],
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
  type: "property" | "resort";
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
  { name: "Rahim Ahmed", text: "Captain Paradise is the best investment I've made. Premium location and excellent build quality.", rating: 5 },
  { name: "Fatima Khan", text: "The resort weekend was unforgettable. Kids loved the pool and we enjoyed the BBQ night.", rating: 5 },
  { name: "Karim Hossain", text: "Bought a cow from their agro section — healthy, well-fed, and delivered on time!", rating: 4 },
  { name: "Nasreen Begum", text: "Transparent dealing and professional approach. Proud to be a shareholder of Captain Paradise.", rating: 5 },
];
