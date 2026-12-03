// Find the product section in shop.html
const productGrid = document.getElementById("product-grid");

// Display the products
function displayProducts(products) {
    if (!productGrid) {
        console.log("Product section was not found.");
        return;
    }

    productGrid.innerHTML = "";

    if (!products || products.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    products.forEach(function (product) {

        const card = document.createElement("div");
        card.className = "product-card";

        const imageHTML = product.image
            ? `<img src="${product.image}" alt="${product.name}" class="product-image">`
            : `<div class="product-visual">${product.emoji || "🍍"}</div>`;

        card.innerHTML = `
            ${imageHTML}

            <div class="product-info">
                <h3>${product.name || "Product name missing"}</h3>

                <p>${product.description || ""}</p>

                <p class="product-price">
                    GH₵ ${Number(product.price || 0).toFixed(2)}
                </p>

                <button class="button add-product-button">
                    Add to Cart
                </button>
            </div>
        `;

        const button = card.querySelector(".add-product-button");

        button.addEventListener("click", function () {
            if (typeof addToCart === "function") {
                addToCart(product.id);
            } else {
                alert("Your product is displayed. We will fix the cart next.");
            }
        });

        productGrid.appendChild(card);
    });
}

// Show all products when the page opens
displayProducts(PRODUCTS);