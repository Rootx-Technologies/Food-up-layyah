export const site = {
  name: "FoodUp Pizza, Fastfood and Cafe",
  shortName: "Food Up",
  subtitle: "Pizza · Fastfood · Cafe",
  urduName: "فوڈ اپ پیزا، فاسٹ فوڈ اینڈ کیفے",
  tagline: "Pizza first. Fast food for the table.",
  description:
    "FoodUp Pizza, Fastfood and Cafe in Layyah — specialty pizzas, burgers, sandwiches, fries, shakes, and cafe drinks. Home delivery available. Open from 11am daily except Friday.",
  city: "Layyah",
  district: "Layyah",
  province: "Punjab",
  postalCode: "31200",
  country: "Pakistan",
  addressLine:
    "District Courts Road, Kacheri Road, opposite Girls Degree College, Main Gate",
  fullAddress:
    "FoodUp Pizza, Fastfood and Cafe, District Courts Road, Kacheri Road, opposite Girls Degree College, Main Gate, Layyah, 31200, Punjab, Pakistan",
  hoursLabel: "Open 11:00am daily · Closed Fridays",
  hoursSummary: "11:00am – late, seven days except Friday",
  rating: 4.2,
  reviewCount: 518,
  phoneDisplay: "0300 6764618",
  phoneTel: "+923006764618",
  facebook: "https://www.facebook.com/fooduppizzalayyah",
  instagram: "https://www.instagram.com/fooduppizzalayyah/",
  mapsQuery: "FoodUp Pizza Fastfood and Cafe Main Gate Layyah",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=FoodUp+Pizza+Fastfood+and+Cafe+Main+Gate+Layyah",
  mapsEmbed:
    "https://maps.google.com/maps?q=FoodUp%20Pizza%20Fastfood%20and%20Cafe%20Main%20Gate%20Layyah%20Punjab&z=16&output=embed",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=FoodUp+Pizza+Fastfood+and+Cafe+Main+Gate+Layyah",
};

export const weeklyHours = [
  { day: "Monday", hours: "11:00am – 11:30pm" },
  { day: "Tuesday", hours: "11:00am – 12:00am" },
  { day: "Wednesday", hours: "11:00am – 12:00am" },
  { day: "Thursday", hours: "11:00am – 12:00am" },
  { day: "Friday", hours: "Closed" },
  { day: "Saturday", hours: "11:00am – 12:00am" },
  { day: "Sunday", hours: "11:00am – 11:00pm" },
] as const;

export function whatsappLink(message?: string) {
  const text =
    message ??
    "Assalamualaikum, I would like to place an order from FoodUp Pizza, Fastfood and Cafe.";
  return `https://wa.me/${site.phoneTel.replace("+", "")}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit" },
];

export const images = {
  logo: "/images/logo.jpg",
  hero: "/images/hero-pizza.png",
  pizza: "/images/pizza-supreme.png",
  supreme: "/images/pizza-supreme.png",
  tikka: "/images/pizza-tikka.png",
  margherita: "/images/pizza-margherita.png",
  cheeseBurst: "/images/pizza-cheese-burst.png",
  burger: "/images/burger-beef.png",
  zinger: "/images/burger-zinger.png",
  sandwich: "/images/sandwich-club.png",
  fries: "/images/fries-crispy.png",
  pasta: "/images/pasta-creamy.png",
  wings: "/images/wings-chicken.png",
  salad: "/images/fries-crispy.png",
  shake: "/images/shake-milkshake.png",
  coffee: "/images/coffee-tea.png",
  cafe: "/images/cafe-interior.png",
};

export type MenuCategory = "pizza" | "burgers" | "fastfood" | "sides" | "cafe";

export type MenuItem = {
  name: string;
  note: string;
  category: MenuCategory;
  image: string;
  tag?: string;
};

export const menuItems: MenuItem[] = [
  {
    name: "Supreme pizza",
    note: "Loaded with pepperoni, capsicum, olives, and generous cheese — the house special.",
    category: "pizza",
    image: images.supreme,
    tag: "Most ordered",
  },
  {
    name: "Chicken tikka pizza",
    note: "Spiced chicken tikka on a well-baked crust with fresh toppings and melted cheese.",
    category: "pizza",
    image: images.tikka,
    tag: "Local favourite",
  },
  {
    name: "Classic margherita",
    note: "Simple tomato base, mozzarella, and basil — crisp crust, fresh from the oven.",
    category: "pizza",
    image: images.margherita,
  },
  {
    name: "Cheese burst pizza",
    note: "Extra cheese inside the crust and on top — for when regular is not enough.",
    category: "pizza",
    image: images.cheeseBurst,
  },
  {
    name: "Zinger burger",
    note: "Crispy chicken fillet, fresh lettuce, and sauce in a soft bun — a fast-food staple here.",
    category: "burgers",
    image: images.zinger,
    tag: "Best seller",
  },
  {
    name: "Beef burger",
    note: "Juicy beef patty with cheese, onions, and house sauce. Served hot off the grill.",
    category: "burgers",
    image: images.burger,
  },
  {
    name: "Club sandwich",
    note: "Triple-layer sandwich with chicken, egg, and fresh vegetables — filling and fresh.",
    category: "fastfood",
    image: images.sandwich,
  },
  {
    name: "Crispy fries",
    note: "Golden fries, salted and served hot — the side that goes with everything.",
    category: "fastfood",
    image: images.fries,
    tag: "Side essential",
  },
  {
    name: "Chicken wings",
    note: "Crispy wings with your choice of sauce — good for sharing or a solo snack.",
    category: "sides",
    image: images.wings,
  },
  {
    name: "Creamy pasta",
    note: "Penne in a rich creamy sauce — a popular pick beyond the pizza menu.",
    category: "sides",
    image: images.pasta,
  },
  {
    name: "Fresh garden salad",
    note: "Crisp vegetables with house dressing — a lighter option on the menu.",
    category: "sides",
    image: images.salad,
  },
  {
    name: "Milkshake",
    note: "Thick, cold shakes in classic flavours — chocolate, vanilla, and strawberry.",
    category: "cafe",
    image: images.shake,
    tag: "Cafe pick",
  },
  {
    name: "Tea & coffee",
    note: "Hot chai and coffee for the table — part of the cafe side of Food Up.",
    category: "cafe",
    image: images.coffee,
  },
];

export const favourites = menuItems.filter((item) =>
  ["Supreme pizza", "Chicken tikka pizza", "Zinger burger", "Crispy fries"].includes(
    item.name
  )
);

export const categories = [
  {
    id: "pizza" as const,
    title: "Pizza",
    blurb: "The specialty — classic flavours, tikka, supreme, and creative combinations on a well-baked crust.",
    image: images.pizza,
  },
  {
    id: "burgers" as const,
    title: "Burgers",
    blurb: "Zinger, beef, and more — juicy patties with fresh toppings and fast service.",
    image: images.burger,
  },
  {
    id: "fastfood" as const,
    title: "Fast food",
    blurb: "Sandwiches, fries, and the quick bites that round out the menu.",
    image: images.fries,
  },
  {
    id: "sides" as const,
    title: "Sides",
    blurb: "Wings, pasta, and salads — extras and lighter options beyond pizza and burgers.",
    image: images.pasta,
  },
  {
    id: "cafe" as const,
    title: "Cafe",
    blurb: "Shakes, tea, and coffee — hang out after the meal or order on their own.",
    image: images.cafe,
  },
];

export const gallery = [
  { src: images.supreme, alt: "Supreme pizza" },
  { src: images.zinger, alt: "Zinger burger" },
  { src: images.fries, alt: "Crispy fries" },
  { src: images.tikka, alt: "Chicken tikka pizza" },
  { src: images.shake, alt: "Milkshake" },
  { src: images.cafe, alt: "Cafe seating" },
];

export const reviews = [
  {
    name: "Asif Khokher",
    stars: 5,
    text: "The newly renovated shop has vibrant colours and modern signage. Inside feels welcoming — urban chic with cozy seating and good pizza variety.",
  },
  {
    name: "Muhammad Shahzad Waseem",
    stars: 4,
    text: "One of the favourite food spots for youngsters and families. Pizza is the specialty — well-baked crust, fresh toppings, generous cheese. Burgers, fries, and shakes are equally popular.",
  },
  {
    name: "InnoCent",
    stars: 3,
    text: "8/10 taste. Good sitting and cooperative staff — a solid stop in Layyah.",
  },
  {
    name: "Mahi Malik",
    stars: 3,
    text: "Always good in taste and flavour. A regular place when you want pizza or fast food in town.",
  },
  {
    name: "Hassan Khan Musa Khel",
    stars: 3,
    text: "The taste is good and service is better. Worth visiting for the food — pizza and fast food done well.",
  },
];

export const socialLinks = [
  { label: "Facebook", href: site.facebook },
  { label: "Instagram", href: site.instagram },
];
