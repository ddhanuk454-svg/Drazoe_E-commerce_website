(() => {
    const storageKey = "drazoe-managed-products";
    const productGrid = document.querySelector(".shop-product-grid");
    if (!productGrid) return;

    let storedProducts;
    try {
        storedProducts = localStorage.getItem(storageKey);
    } catch (error) {
        console.error("Could not access managed products for the shop.", error);
        return;
    }
    if (!storedProducts) return;

    let products;
    try {
        products = JSON.parse(storedProducts);
    } catch (error) {
        console.error("Could not read managed products for the shop.", error);
        return;
    }

    if (!Array.isArray(products) || products.some((product) =>
        !product || typeof product.id !== "string" ||
        typeof product.name !== "string" ||
        typeof product.category !== "string" ||
        typeof product.image !== "string" ||
        !Number.isFinite(product.price) || product.price < 1
    )) {
        console.error("The saved managed product catalog has an invalid format.");
        return;
    }

    const categoryTypes = { Fashion: "clothing", Footwear: "footwear" };
    products.forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.dataset.productId = product.id;
        card.dataset.sizeType = categoryTypes[product.category] || "other";

        const imageContainer = document.createElement("div");
        imageContainer.className = "product-image";
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";
        imageContainer.append(image);

        const name = document.createElement("h3");
        name.textContent = product.name;
        const price = document.createElement("strong");
        price.textContent = `₹${product.price.toLocaleString("en-IN")}`;
        const addButton = document.createElement("button");
        addButton.className = "cart-btn";
        addButton.type = "button";
        addButton.textContent = "🛒 Add to Cart";
        const buyButton = document.createElement("button");
        buyButton.className = "cart-btnn";
        buyButton.type = "button";
        buyButton.textContent = "Buy";
        card.append(imageContainer, name, price, addButton, buyButton);
        productGrid.prepend(card);
    });
})();
