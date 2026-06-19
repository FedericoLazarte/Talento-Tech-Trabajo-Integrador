export const updateCounter = (shoppingCart) => {
  const $count = document.getElementById("shopping-cart-counter");

  if ($count) {
    $count.textContent = shoppingCart.length;
  }
};

export const showMessage = (message) => {
  alert(message);
};
