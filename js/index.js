import { addToShoppingCart } from "./shoppingCartFunctions.js";
import { getShoppingCart } from "./storage.js";
import { updateCounter } from "./ui.js";

const renderCards = () => {
  const $container = document.getElementById("card-container");

  fetch("./data/cards.json")
    .then((response) => response.json())
    .then((data) => {
      const $cards = data.cards;
      $cards.forEach((card) => {
        const $card = document.createElement("article");
        $card.classList.add("card");

        const $img = document.createElement("img");
        $img.src = `./${card.img}`;
        $img.alt = card.alternativeText;

        const $name = document.createElement("h3");
        $name.textContent = card.name;

        const $description = document.createElement("p");
        $description.classList.add("secondary-text");
        $description.textContent = card.description;

        const $price = document.createElement("p");
        $price.classList.add("price");
        $price.textContent = `$${card.price}`;

        const $btn = document.createElement("button");
        $btn.classList.add("btn");
        $btn.textContent = "Agregar al carrito";

        $btn.addEventListener("click", () => {
          addToShoppingCart(card);
        });

        $card.appendChild($img);
        $card.appendChild($name);
        $card.appendChild($description);
        $card.appendChild($price);
        $card.appendChild($btn);

        $container.appendChild($card);
      });
    })
    .catch((error) => console.log(error));
};

document.addEventListener("DOMContentLoaded", () => {
  const shoppingCart = getShoppingCart();
  updateCounter(shoppingCart);
  renderCards();
});
