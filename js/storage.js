const KEY = "shoppingCart";

export const saveShoppingCart = (shoppingCart) => {
  localStorage.setItem(KEY, JSON.stringify(shoppingCart));
};

export const getShoppingCart = () => {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
};

export const emptyShoppingCartStorage = () => {
  localStorage.removeItem(KEY);
};
