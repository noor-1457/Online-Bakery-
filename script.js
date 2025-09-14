// -------------------------
// PRODUCTS PAGE (Buy buttons)
// -------------------------
if (document.querySelector(".cards")) {
  const btns = document.querySelectorAll(".btn");

  btns.forEach((btn) => {
    btn.addEventListener("click", (evt) => {
      evt.preventDefault();

      const card = btn.closest(".card");
      const imgSrc = card.querySelector("img").src;
      const title = card.querySelector(".card-title").innerText;
      const price = card.querySelector(".card-text").innerText;

      // Load cart from localStorage
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      // Check if item already exists
      let existing = cart.find((i) => i.title === title);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ imgSrc, title, price, qty: 1 });
      }

      // Save updated cart
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${title} added to cart!`);
    });
  });
}

// -------------------------
// CART PAGE (Show items)
// -------------------------
if (document.querySelector(".cart-items")) {
  const cartItems = document.querySelector(".cart-items");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    cartItems.innerHTML = "<h1>Cart Items</h1>";

    if (cart.length === 0) {
      cartItems.innerHTML += "<p>Your cart is empty.</p>";
      return;
    }

    cart.forEach(({ imgSrc, title, price, qty }) => {
      const card = document.createElement("div");
      card.className = "card-box";
      card.innerHTML = `
        <div class="img">
          <img src="${imgSrc}" alt="${title}" width="150" height="150"/>
        </div>
        <div class="details">
          <span class="card-title">${title}</span>
          <span class="card-text">${price}</span>
          <span class="items">No. of items: ${qty}</span>
        </div>
        <button class="close-btn">&#10005;</button>
      `;

      // Remove item
      card.querySelector(".close-btn").addEventListener("click", () => {
        cart = cart.filter((i) => i.title !== title);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      cartItems.appendChild(card);
    });
  }

  renderCart();
}
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
