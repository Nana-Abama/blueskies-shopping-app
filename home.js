
document.addEventListener("DOMContentLoaded", function () {

    const grid = document.querySelector("#featured-grid");

    if (!grid) {
        return;
    }

    const featured = PRODUCTS.slice(0, 3);

    grid.innerHTML = featured.map(product => `

        <article class="product-card">

            <div class="product-visual">

                <img
                    src="${product.image || 'images/drink.jpeg'}"
                    alt="${product.name}"
                    class="product-image"
                >

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-meta">

                    <span class="demo-price">
                        Category example
                    </span>

                    <a
                        class="button button-outline"
                        href="shop.html"
                    >
                        Explore
                    </a>

                </div>

            </div>

        </article>

    `).join("");

});
