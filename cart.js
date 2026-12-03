/* =========================
   CART STORAGE
========================= */

const CART_KEY = "blue-skies-demo-cart";


/* =========================
   READ CART
========================= */

function readCart() {

  try {

    return JSON.parse(
      localStorage.getItem(CART_KEY)
    ) || [];

  } catch {

    return [];

  }

}


/* =========================
   SAVE CART
========================= */

function saveCart(cart) {

  localStorage.setItem(
    CART_KEY,
    JSON.stringify(cart)
  );

  updateCartBadges();

}


/* =========================
   UPDATE CART NUMBER
========================= */

function updateCartBadges() {

  const count = readCart().reduce(
    (sum, row) => sum + row.qty,
    0
  );

  document.querySelectorAll(".cart-count").forEach(
    element => {
      element.textContent = count;
    }
  );

}


/* =========================
   ADD PRODUCT TO CART
========================= */

function addToCart(productId) {

  const cart = readCart();

  const row = cart.find(
    item => item.id === productId
  );

  if (row) {

    row.qty += 1;

  } else {

    cart.push({
      id: productId,
      qty: 1
    });

  }

  saveCart(cart);

}


/* =========================
   CHANGE PRODUCT QUANTITY
========================= */

function changeCartQty(productId, delta) {

  let cart = readCart();

  const row = cart.find(
    item => item.id === productId
  );

  if (row) {

    row.qty += delta;

  }

  cart = cart.filter(
    item => item.qty > 0
  );

  saveCart(cart);

}


/* =========================
   REMOVE PRODUCT
========================= */

function removeFromCart(productId) {

  const cart = readCart().filter(
    item => item.id !== productId
  );

  saveCart(cart);

}


/* =========================
   CLEAR CART
========================= */

function clearCart() {

  saveCart([]);

}


/* =========================
   FORMAT PRICE
========================= */

function formatGhs(amount) {

  return Number(amount).toFixed(2);

}


/* =========================
   MOBILE NAVIGATION
========================= */

function setupMenu() {

  const button = document.querySelector(
    ".menu-toggle"
  );

  const nav = document.querySelector(
    ".main-nav"
  );

  if (!button || !nav) {
    return;
  }

  button.addEventListener("click", () => {

    const open = nav.classList.toggle("active");

    button.setAttribute(
      "aria-expanded",
      String(open)
    );

  });


  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("active");

      button.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });

}


/* =========================
   PAGE INITIALIZATION
========================= */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    setupMenu();

    updateCartBadges();

    const year = document.querySelector("#year");

    if (year) {

      year.textContent = new Date().getFullYear();

    }

  }
);