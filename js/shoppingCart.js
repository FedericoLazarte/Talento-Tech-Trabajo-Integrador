import { getShoppingCart } from "./storage.js";
import { updateCounter } from "./ui.js";
import { deleteCard, emptyShoppingCart } from "./shoppingCartFunctions.js";

const renderShoppingCart = () => {
  const shoppingCart = getShoppingCart();
  updateCounter(shoppingCart);

  const $container = document.getElementById("shopping-cart-container");
  const $actions = document.getElementById("shopping-cart-actions");

  $container.innerHTML = "";
  $actions.innerHTML = "";

  if (!shoppingCart.length) {
    const $message = document.createElement("p");
    $message.classList.add("empty-shopping-cart-message");
    $message.textContent = "Tú carrito está vacío";

    $container.appendChild($message);
    return;
  }

  shoppingCart.forEach((card, index) => {
    const $card = document.createElement("article");
    $card.classList.add("card");

    const $img = document.createElement("img");
    $img.src = `../${card.img}`;
    $img.alt = card.alternativeText;

    const $name = document.createElement("h3");
    $name.textContent = card.name;

    const $description = document.createElement("p");
    $description.classList.add("secondary-text");
    $description.textContent = card.description;

    const $price = document.createElement("p");
    $price.classList.add("price");
    $price.textContent = `$${card.price}`;

    const $btnDelete = document.createElement("button");
    $btnDelete.classList.add("btn");
    $btnDelete.textContent = "Eliminar carta";

    $btnDelete.addEventListener("click", () => {
      deleteCard(index);
      renderShoppingCart();
    });

    $card.appendChild($img);
    $card.appendChild($name);
    $card.appendChild($description);
    $card.appendChild($price);
    $card.appendChild($btnDelete);

    $container.appendChild($card);
  });

  if (shoppingCart.length >= 2) {
    const $btnEmptyShoppingCart = document.createElement("button");
    $btnEmptyShoppingCart.classList.add("btn");
    $btnEmptyShoppingCart.textContent = "Vaciar carrito";

    $btnEmptyShoppingCart.addEventListener("click", () => {
      emptyShoppingCart();
      renderShoppingCart();
    });

    $actions.appendChild($btnEmptyShoppingCart);
  }
  const $btnBuy = document.createElement("button");
  $btnBuy.classList.add("btn", "btn-buy");
  $btnBuy.textContent = "Comprar";

  $btnBuy.addEventListener("click", () => {
    window.location.href = "../pages/checkout.html";
  });
  $actions.appendChild($btnBuy);
};

document.addEventListener("DOMContentLoaded", () => {
  renderShoppingCart();
});
