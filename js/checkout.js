import { getShoppingCart, emptyShoppingCartStorage } from "./storage.js";
import { updateCounter } from "./ui.js";

const renderCheckout = () => {
  const shoppingCart = getShoppingCart();
  updateCounter(shoppingCart);

  const $container = document.getElementById("checkout-container");
  $container.innerHTML = "";

  if (!shoppingCart.length) {
    const $message = document.createElement("p");
    $message.classList.add("empty-shopping-cart-message");
    $message.textContent = "No hay productos en el carrito";

    const $link = document.createElement("a");
    $link.href = "../index.html";
    $link.classList.add("btn");
    $link.textContent = "Volver a la tienda";

    $container.appendChild($message);
    $container.appendChild($link);
    return;
  }

  shoppingCart.forEach((card) => {
    const $item = document.createElement("div");
    $item.classList.add("card", "checkout-item");

    const $img = document.createElement("img");
    $img.src = `../${card.img}`;
    $img.alt = card.alternativeText;
    $img.style.width = "80px";

    const $name = document.createElement("h3");
    $name.textContent = card.name;

    const $price = document.createElement("p");
    $price.classList.add("price");
    $price.textContent = `$${card.price}`;

    $item.appendChild($img);
    $item.appendChild($name);
    $item.appendChild($price);
    $container.appendChild($item);
  });

  const total = shoppingCart.reduce((sum, card) => sum + card.price, 0);

  const $total = document.createElement("p");
  $total.classList.add("price");
  $total.style.fontSize = "2.4rem";
  $total.style.textAlign = "right";
  $total.style.padding = "2rem 0";
  $total.textContent = `Total: $${total}`;
  $container.appendChild($total);

  const $actions = document.getElementById("checkout-actions");

  const $btnConfirm = document.createElement("button");
  $btnConfirm.classList.add("btn", "btn-buy");
  $btnConfirm.textContent = "Confirmar compra";

  $btnConfirm.addEventListener("click", () => {
    alert("¡Compra realizada con éxito!");
    emptyShoppingCartStorage();
    window.location.href = "../index.html";
  });

  const $btnBack = document.createElement("button");
  $btnBack.classList.add("btn");
  $btnBack.textContent = "Volver al carrito";

  $btnBack.addEventListener("click", () => {
    window.location.href = "./shopping_cart.html";
  });

  $actions.appendChild($btnConfirm);
  $actions.appendChild($btnBack);
};

document.addEventListener("DOMContentLoaded", () => {
  renderCheckout();
});
