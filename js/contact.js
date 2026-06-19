import { getShoppingCart } from "./storage.js";
import { updateCounter } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  const shoppingCart = getShoppingCart();
  updateCounter(shoppingCart);
});
