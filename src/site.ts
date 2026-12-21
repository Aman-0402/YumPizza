// Everything a real business would change lives here. All names, prices and timings are samples.
export const PLACE = {
  name: "Yum Pizza",
  tagline: "Wood-fired pizza in Bokaro Steel City",
  // The developer's own number while this is a demo. A real business puts its number here.
  phone: "9852104967",
  address: "City Centre, Sector 4, Bokaro Steel City, Jharkhand 827004",
  hoursText: "Every day, 11 am to 11 pm",
  // Opening and closing hour, 24-hour clock, Indian time.
  opens: 11,
  closes: 23,
};
export const DEVELOPER = { name: "Aman Raj", phone: "9852104967" };

export type SizeId = "s" | "m" | "l";
export type CrustId = "classic" | "thin" | "burst";
export type SauceId = "tomato" | "makhani" | "pesto" | "white";
export type CheeseId = "regular" | "extra";
export type ToppingId = "onion" | "capsicum" | "tomato" | "corn" | "mushroom" | "olive" | "jalapeno" | "paneer" | "basil" | "pepperoni" | "chicken";
/** Where a topping goes: the whole pizza or one half. */
export type Side = "w" | "l" | "r";

export type Pizza = {
  size: SizeId;
  crust: CrustId;
  sauce: SauceId;
  cheese: CheeseId;
  toppings: Partial<Record<ToppingId, Side>>;
};

// `price` includes tomato sauce and regular cheese. `toppingRate` multiplies every extra.
export const SIZES: { id: SizeId; name: string; inches: number; serves: string; price: number; toppingRate: number }[] = [
  { id: "s", name: "Small", inches: 7, serves: "one person", price: 129, toppingRate: 0.6 },
  { id: "m", name: "Medium", inches: 10, serves: "two people", price: 249, toppingRate: 1 },
  { id: "l", name: "Large", inches: 13, serves: "three to four", price: 369, toppingRate: 1.5 },
];

export const CRUSTS: { id: CrustId; name: string; price: number; about: string }[] = [
  { id: "classic", name: "Classic", price: 0, about: "Soft and airy with a puffed rim." },
  { id: "thin", name: "Thin", price: 0, about: "Flat and crisp all the way." },
  { id: "burst", name: "Cheese burst", price: 90, about: "Cheese tucked inside the rim." },
];

export const SAUCES: { id: SauceId; name: string; price: number; color: string }[] = [
  { id: "tomato", name: "Tomato basil", price: 0, color: "#b8261a" },
  { id: "makhani", name: "Makhani", price: 30, color: "#dd6a26" },
  { id: "pesto", name: "Green pesto", price: 40, color: "#5f8a2a" },
  { id: "white", name: "White garlic", price: 30, color: "#f3e3bd" },
];

export const CHEESES: { id: CheeseId; name: string; price: number }[] = [
  { id: "regular", name: "Regular cheese", price: 0 },
  { id: "extra", name: "Extra cheese", price: 60 },
];

export const TOPPINGS: { id: ToppingId; name: string; price: number; veg: boolean; color: string }[] = [
  { id: "onion", name: "Onion", price: 30, veg: true, color: "#a5478c" },
  { id: "capsicum", name: "Capsicum", price: 30, veg: true, color: "#3f8b2f" },
  { id: "tomato", name: "Tomato", price: 30, veg: true, color: "#e2402b" },
  { id: "corn", name: "Sweet corn", price: 35, veg: true, color: "#ffc81f" },
  { id: "mushroom", name: "Mushroom", price: 45, veg: true, color: "#d9bd95" },
  { id: "olive", name: "Black olive", price: 45, veg: true, color: "#2a2025" },
  { id: "jalapeno", name: "Jalapeno", price: 40, veg: true, color: "#6c9a24" },
  { id: "paneer", name: "Paneer tikka", price: 70, veg: true, color: "#f6d9a0" },
  { id: "basil", name: "Fresh basil", price: 25, veg: true, color: "#1f6b34" },
  { id: "pepperoni", name: "Chicken pepperoni", price: 90, veg: false, color: "#a8321f" },
  { id: "chicken", name: "Chicken tikka", price: 90, veg: false, color: "#c96a25" },
];

/** Ready pizzas: the gallery, the menu, the home page, and the still pictures on phones. */
export const SIGNATURES: { id: string; name: string; about: string; pizza: Pizza }[] = [
  { id: "farmhouse", name: "Farmhouse", about: "Onion, capsicum, tomato and mushroom.", pizza: { size: "m", crust: "classic", sauce: "tomato", cheese: "regular", toppings: { onion: "w", capsicum: "w", tomato: "w", mushroom: "w" } } },
  { id: "margherita", name: "Margherita", about: "Tomato, mozzarella and basil.", pizza: { size: "m", crust: "classic", sauce: "tomato", cheese: "extra", toppings: { basil: "w" } } },
  { id: "paneer", name: "Paneer makhani", about: "Paneer tikka, onion and capsicum on makhani.", pizza: { size: "m", crust: "classic", sauce: "makhani", cheese: "regular", toppings: { paneer: "w", onion: "w", capsicum: "w" } } },
  { id: "corn", name: "Cheese and corn", about: "Sweet corn under a double layer of cheese.", pizza: { size: "m", crust: "burst", sauce: "white", cheese: "extra", toppings: { corn: "w" } } },
  { id: "garden", name: "Pesto garden", about: "Olives, jalapeno, mushroom and tomato on pesto.", pizza: { size: "m", crust: "thin", sauce: "pesto", cheese: "regular", toppings: { olive: "w", jalapeno: "w", mushroom: "w", tomato: "w" } } },
  { id: "pepperoni", name: "Pepperoni", about: "Chicken pepperoni, edge to edge.", pizza: { size: "m", crust: "classic", sauce: "tomato", cheese: "extra", toppings: { pepperoni: "w" } } },
  { id: "tikka", name: "Chicken tikka", about: "Tikka, onion and jalapeno.", pizza: { size: "m", crust: "classic", sauce: "makhani", cheese: "regular", toppings: { chicken: "w", onion: "w", jalapeno: "w" } } },
  { id: "halves", name: "Half and half", about: "Paneer on one side, pepperoni on the other.", pizza: { size: "l", crust: "classic", sauce: "tomato", cheese: "regular", toppings: { paneer: "l", capsicum: "l", pepperoni: "r", olive: "r" } } },
];

export const SIDES: { id: string; name: string; price: number; unit: string; veg: boolean }[] = [
  { id: "garlic", name: "Garlic bread", price: 119, unit: "6 pieces", veg: true },
  { id: "stuffed", name: "Cheese stuffed garlic bread", price: 169, unit: "4 pieces", veg: true },
  { id: "pasta", name: "White sauce pasta", price: 179, unit: "1 bowl", veg: true },
  { id: "wings", name: "Peri peri chicken wings", price: 229, unit: "6 pieces", veg: false },
  { id: "lava", name: "Choco lava cake", price: 99, unit: "1 piece", veg: true },
  { id: "soda", name: "Masala lemon soda", price: 69, unit: "300 ml", veg: true },
  { id: "coffee", name: "Cold coffee", price: 109, unit: "300 ml", veg: true },
];

export const DELIVERY_FEE = 40;
export const FREE_DELIVERY_OVER = 499;
/** Minutes, sample figures. */
export const WAIT = { collect: 20, delivery: 40 };
