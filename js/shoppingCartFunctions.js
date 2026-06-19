import {
  emptyShoppingCartStorage,
  getShoppingCart,
  saveShoppingCart,
} from "./storage.js";
import { showMessage, updateCounter } from "./ui.js";

export const addToShoppingCart = (card) => {
  const shoppingCart = getShoppingCart();
  shoppingCart.push(card);
  saveShoppingCart(shoppingCart);
  updateCounter(shoppingCart);
  showMessage("Se agrego la carta al carrito 🃏");
};

export const deleteCard = (index) => {
  const shoppingCart = getShoppingCart();
  shoppingCart.splice(index, 1);
  saveShoppingCart(shoppingCart);
  updateCounter(shoppingCart);
  showMessage("Se quito la carta del carrito 🃏");
};

export const emptyShoppingCart = () => {
  emptyShoppingCartStorage();
  updateCounter([]);
  showMessage("Se vacio el carrito");
};
