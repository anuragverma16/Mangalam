export const siteConfig = {
  name: "Mangalam",
  tagline: "Fashion for Everyone",
  logo: "/images/logo/logo.png",
  owner: "Arun Kumar Shukla",
  email: "arunkumarshukla22430@gmail.com",
  phone: "+91-9051721405",
  whatsapp: "+91-9051721405",
  address: "Mangalam collection, Near Umadatt School, Dhekaha to Maidani Road, Rewa, Madhya Pradesh 486001",
  pincode: "486001",
  instagram: "https://www.instagram.com/mangalam_collectionn/",
  openingTime: "10:30 AM",
  closingTime: "10:00 PM",
  currency: "INR",
  currencySymbol: "₹",
  colors: {
    primary: "#064E3B",
    secondary: "#D4AF37",
    background: "#FFFFFF",
    lightBackground: "#F8F8F5",
    primaryText: "#1A1A1A",
    secondaryText: "#6B7280",
    discountColor: "#DC2626",
    borderColor: "#E5E7EB",
  },
};

export const navigationItems = [
  { name: "Home", path: "/" },
  { name: "Women", path: "/women" },
  { name: "Kids", path: "/kids" },
  { name: "Ethnic Wear", path: "/ethnic-wear" },
  { name: "Western Wear", path: "/western-wear" },
  { name: "New Arrivals", path: "/new-arrivals" },
  { name: "Offers", path: "/offers" },
  { name: "About Us", path: "/about" },
  { name: "Contact Us", path: "/contact" },
];

export const categories = [
  {
    id: "women",
    name: "Women",
    path: "/women",
    subcategories: [
      { name: "Sarees", path: "/women/sarees" },
      { name: "Kurtis", path: "/women/kurtis" },
      { name: "Kurta Sets", path: "/women/kurta-sets" },
      { name: "Salwar Suits", path: "/women/salwar-suits" },
      { name: "Lehengas", path: "/women/lehengas" },
      { name: "Dresses", path: "/women/dresses" },
      { name: "Tops", path: "/women/tops" },
      { name: "Jeans", path: "/women/jeans" },
    ],
  },
  {
    id: "kids",
    name: "Kids",
    path: "/kids",
    subcategories: [],
  },
];
