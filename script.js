
const products = [
  {
    name: "Paper Katana",
    variants: [
      { size: "Small", price: 80 },
      { size: "Medium", price: 100 },
      { size: "Large", price: 130 }
    ]
  },
  {
    name: "Paper Ninja Star",
    variants: [
      { size: "Small", price: 20 },
      { size: "Medium", price: 30 },
      { size: "Large", price: 40 }
    ]
  },
  {
    name: "Paper Kunai",
    variants: [
      { size: "One Size", price: 80 }
    ]
  },
  {
    name: "Anime Room Decor",
    variants: [
      { size: "Price pending", price: null }
    ]
  },
  {
    name: "Wooden Display Stand",
    variants: [
      { size: "One Size", price: 180 }
    ]
  },
  {
    name: "Decorative Paper Craft / Anime Sketch",
    variants: [
      { size: "Per Piece", price: 100 }
    ]
  },
  {
    name: "Tengen Uzui Sword",
    variants: [
      { size: "One Size", price: 200 }
    ]
  },
  {
    name: "Pokemon Cards",
    variants: [
      { size: "Per Card", price: 30 }
    ]
  },
  {
    name: "Naruto Cards",
    variants: [
      { size: "Per Card", price: 30 }
    ]
  },
  {
    name: "Double Kunai",
    variants: [
      { size: "One Set", price: 100 }
    ]
  },
  {
    name: "Small Knife",
    variants: [
      { size: "One Size", price: 50 }
    ]
  },
  {
    name: "Wooden Butterfly Knife",
    variants: [
      { size: "One Piece", price: 200 }
    ]
  }
];

const productsList = document.getElementById("products-list");

products.forEach((product, index) => {
  const card = document.createElement("div");
  card.className = "product-card";

  const prices = product.variants.map(variant => {
    const price = variant.price === null
      ? "Price pending"
      : `₹${variant.price}`;

    return `
      <p>
        <span>${variant.size}</span>
        <strong>${price}</strong>
      </p>
    `;
  }).join("");

  card.innerHTML = `
    <h3>${index + 1}. ${product.name}</h3>
    <div class="product-prices">
      ${prices}
    </div>
  `;

  productsList.appendChild(card);
});

