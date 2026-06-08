import type { MenuItem } from "./types";

export const menuItems: MenuItem[] = [
  { id: 1, name: "Margherita Pizza", price: 12.99, category: "Pizza", image: "🍕" },
  { id: 2, name: "Pepperoni Pizza", price: 14.99, category: "Pizza", image: "🍕" },
  { id: 3, name: "Caesar Salad", price: 8.49, category: "Salads", image: "🥗" },
  { id: 4, name: "Greek Salad", price: 9.49, category: "Salads", image: "🥗" },
  { id: 5, name: "Classic Burger", price: 11.99, category: "Burgers", image: "🍔" },
  { id: 6, name: "Cheese Burger", price: 13.49, category: "Burgers", image: "🍔" },
  { id: 7, name: "Grilled Chicken", price: 15.99, category: "Mains", image: "🍗" },
  { id: 8, name: "Salmon Fillet", price: 18.99, category: "Mains", image: "🐟" },
  { id: 9, name: "Pasta Carbonara", price: 13.99, category: "Pasta", image: "🍝" },
  { id: 10, name: "Penne Arrabbiata", price: 11.49, category: "Pasta", image: "🍝" },
  { id: 11, name: "Coca Cola", price: 2.49, category: "Drinks", image: "🥤" },
  { id: 12, name: "Orange Juice", price: 3.49, category: "Drinks", image: "🧃" },
  { id: 13, name: "Lemonade", price: 2.99, category: "Drinks", image: "🍋" },
  { id: 14, name: "Tiramisu", price: 7.99, category: "Desserts", image: "🍰" },
  { id: 15, name: "Chocolate Cake", price: 6.99, category: "Desserts", image: "🎂" },
  { id: 16, name: "French Fries", price: 4.99, category: "Sides", image: "🍟" },
  { id: 17, name: "Onion Rings", price: 5.49, category: "Sides", image: "🧅" },
  { id: 18, name: "Garlic Bread", price: 3.99, category: "Sides", image: "🥖" },
];

export const categories = ["All", ...new Set(menuItems.map((i) => i.category))];
