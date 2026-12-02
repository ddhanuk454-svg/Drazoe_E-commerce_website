(() => {
    const storageKey = "drazoe-cart";
    const cartCount = document.querySelector("#cart-span");
    const cartProducts = document.querySelector(".cart-products");
    const productCards = document.querySelectorAll(".product-card, .deals-product-card");

    const readCart = () => {
        try {
            const storedCart = JSON.parse(localStorage.getItem(storageKey) || "[]");
            if (!Array.isArray(storedCart)) {
                throw new Error("Saved cart data is not a list.");
            }
            return storedCart.filter((item) =>
                item && typeof item.id === "string" &&
                typeof item.name === "string" &&
                typeof item.image === "string" &&
                Number.isFinite(item.price) && item.price >= 0 &&
                Number.isInteger(item.quantity) && item.quantity > 0
            );
        } catch (error) {
            console.error("Could not load the saved cart.", error);
            return [];
        }
    };

    const saveCart = (cart) => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(cart));
        } catch (error) {
            console.error("Could not save the cart.", error);
            window.alert("Your cart could not be saved. Please check your browser storage settings.");
            return false;
        }
        return true;
    };

    const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;
    let cart = readCart();

    const updateCartCount = () => {
        if (cartCount) {
            cartCount.textContent = String(cart.reduce((total, item) => total + item.quantity, 0));
        }
    };

    const renderCart = () => {
        if (!cartProducts) {
            return;
        }

        cartProducts.querySelectorAll(".cart-item, .cart-empty").forEach((item) => item.remove());
        const continueShopping = cartProducts.querySelector(".continue-btn")?.parentElement;
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "cart-empty";
        emptyMessage.textContent = "Your cart is empty. Add something you love from the shop.";
        emptyMessage.hidden = cart.length > 0;
        cartProducts.insertBefore(emptyMessage, continueShopping || null);

        let subtotal = 0;
        cart.forEach((item) => {
            const lineTotal = item.price * item.quantity;
            subtotal += lineTotal;

            const row = document.createElement("div");
            row.className = "cart-item";
            row.dataset.productId = item.id;

            const productInfo = document.createElement("div");
            productInfo.className = "product-info";
            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;

            const details = document.createElement("div");
            const name = document.createElement("h3");
            name.textContent = item.name;
            const availability = document.createElement("p");
            availability.append("In stock");
            details.append(name, availability);

            const removeButton = document.createElement("button");
            removeButton.className = "delete-btn";
            removeButton.type = "button";
            removeButton.setAttribute("aria-label", `Remove ${item.name} from cart`);
            removeButton.innerHTML = '<i class="fa-solid fa-trash" aria-hidden="true"></i>';
            details.append(removeButton);
            productInfo.append(image, details);

            const price = document.createElement("p");
            price.className = "price";
            price.textContent = formatPrice(item.price);

            const quantity = document.createElement("div");
            quantity.className = "quantity";
            const decrease = document.createElement("button");
            decrease.type = "button";
            decrease.textContent = "−";
            decrease.setAttribute("aria-label", `Decrease ${item.name} quantity`);
            const quantityValue = document.createElement("span");
            quantityValue.textContent = String(item.quantity);
            const increase = document.createElement("button");
            increase.type = "button";
            increase.textContent = "+";
            increase.setAttribute("aria-label", `Increase ${item.name} quantity`);
            quantity.append(decrease, quantityValue, increase);

            const total = document.createElement("p");
            total.className = "total";
            total.textContent = formatPrice(lineTotal);
            row.append(productInfo, price, quantity, total);
            cartProducts.insertBefore(row, continueShopping || null);

            decrease.addEventListener("click", () => changeQuantity(item.id, -1));
            increase.addEventListener("click", () => changeQuantity(item.id, 1));
            removeButton.addEventListener("click", () => removeItem(item.id));
        });

        const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
        const tax = itemCount > 0 ? 49 : 0;
        const subtotalLabel = document.querySelector("[data-cart-subtotal-label]");
        const subtotalValue = document.querySelector("[data-cart-subtotal]");
        const taxValue = document.querySelector("[data-cart-tax]");
        const totalValue = document.querySelector("[data-cart-total]");

        if (subtotalLabel) {
            const unitLabel = itemCount === 1 ? "unit" : "units";
            const productLabel = cart.length === 1 ? "product" : "products";
            subtotalLabel.textContent = `Subtotal (${itemCount} ${unitLabel} across ${cart.length} ${productLabel})`;
        }
        if (subtotalValue) subtotalValue.textContent = formatPrice(subtotal);
        if (taxValue) taxValue.textContent = formatPrice(tax);
        if (totalValue) totalValue.textContent = formatPrice(subtotal + tax);
        const checkoutButton = document.querySelector(".checkout-btn");
        if (checkoutButton) checkoutButton.disabled = cart.length === 0;
        updateCartCount();
    };

    const persistAndRender = () => {
        if (saveCart(cart)) {
            renderCart();
        }
    };

    const changeQuantity = (id, amount) => {
        const item = cart.find((entry) => entry.id === id);
        if (!item) return;

        item.quantity += amount;
        cart = cart.filter((entry) => entry.quantity > 0);
        persistAndRender();
    };

    const removeItem = (id) => {
        cart = cart.filter((item) => item.id !== id);
        persistAndRender();
    };

    const addProduct = (card) => {
        const image = card.querySelector(".product-image img, .deals-product-image img");
        const name = card.querySelector("h3")?.textContent.trim();
        const priceText = card.querySelector("strong")?.textContent || "";
        const price = Number(priceText.replace(/[^\d.]/g, ""));

        if (!image?.getAttribute("src") || !name || !Number.isFinite(price)) {
            console.error("This product is missing a valid name, image, or price.", card);
            window.alert("This product could not be added to your cart.");
            return false;
        }

        const imagePath = new URL(image.getAttribute("src"), document.baseURI).pathname;
        const id = `${imagePath}|${name.toLowerCase()}`;
        const existingItem = cart.find((item) => item.id === id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name, image: image.getAttribute("src"), price, quantity: 1 });
        }

        return saveCart(cart);
    };

    productCards.forEach((card) => {
        if (card.classList.contains("deals-product-card")) {
            const addButton = document.createElement("button");
            addButton.className = "cart-btn";
            addButton.type = "button";
            addButton.textContent = "Add to Cart";
            card.querySelector(".deals-product-info .bottom")?.append(addButton);
        }
        card.querySelectorAll(".cart-btn, .cart-btnn").forEach((button) => {
            button.addEventListener("click", (event) => {
                event.preventDefault();
                if (!addProduct(card)) return;
                updateCartCount();

                if (button.classList.contains("cart-btnn")) {
                    window.location.href = "cart.html";
                    return;
                }

                const originalText = button.textContent;
                button.textContent = "✓ Added to Cart";
                button.setAttribute("aria-label", `${card.querySelector("h3")?.textContent.trim()} added to cart`);
                window.setTimeout(() => {
                    button.textContent = originalText;
                    button.removeAttribute("aria-label");
                }, 1400);
            });
        });
    });

    const productModal = document.createElement("div");
    productModal.className = "product-preview";
    productModal.hidden = true;
    productModal.setAttribute("role", "dialog");
    productModal.setAttribute("aria-modal", "true");
    productModal.setAttribute("aria-label", "Product preview");
    productModal.innerHTML = `
        <div class="product-preview__backdrop" data-preview-close></div>
        <div class="product-preview__dialog">
            <button class="product-preview__close" type="button" aria-label="Close preview" data-preview-close>
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="product-preview__image"><img src="" alt=""></div>
            <div class="product-preview__details">
                <p class="product-preview__label">DRAZOE Product</p>
                <h2 class="product-preview__title"></h2>
                <strong class="product-preview__price"></strong>
                <p class="product-preview__description"></p>
                <p class="product-preview__stock"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> In stock</p>
                <div class="product-preview__actions">
                    <button class="product-preview__cart" type="button"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> Add to Cart</button>
                    <button class="product-preview__buy" type="button">Buy Now</button>
                </div>
            </div>
        </div>`;
    document.body.append(productModal);

    let previewCard = null;
    let previewTrigger = null;

    const closeProductPreview = () => {
        productModal.hidden = true;
        document.body.classList.remove("product-preview-open");
        previewTrigger?.focus();
    };

    const openProductPreview = (card, trigger) => {
        const image = card.querySelector(".product-image img");
        const title = card.querySelector("h3")?.textContent.trim() || "Product";
        const price = card.querySelector("strong")?.textContent.trim() || "";
        if (!image) return;

        previewCard = card;
        previewTrigger = trigger;
        const previewImage = productModal.querySelector(".product-preview__image img");
        previewImage.src = image.getAttribute("src");
        previewImage.alt = image.alt || title;
        productModal.querySelector(".product-preview__title").textContent = title;
        productModal.querySelector(".product-preview__price").textContent = price;
        productModal.querySelector(".product-preview__description").textContent =
            `${image.alt || title}. Quality product at a great DRAZOE price.`;
        productModal.hidden = false;
        document.body.classList.add("product-preview-open");
        productModal.querySelector(".product-preview__close").focus();
    };

    document.querySelectorAll(".product-card").forEach((card) => {
        const imageContainer = card.querySelector(".product-image");
        const image = imageContainer?.querySelector("img");
        if (!imageContainer || !image) return;

        imageContainer.setAttribute("role", "button");
        imageContainer.setAttribute("tabindex", "0");
        imageContainer.setAttribute("aria-label", `Preview ${card.querySelector("h3")?.textContent.trim() || "product"}`);
        imageContainer.classList.add("product-image--preview");

        imageContainer.addEventListener("click", () => openProductPreview(card, imageContainer));
        imageContainer.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProductPreview(card, imageContainer);
            }
        });
    });

    productModal.querySelectorAll("[data-preview-close]").forEach((element) => {
        element.addEventListener("click", closeProductPreview);
    });
    const previewCartButton = productModal.querySelector(".product-preview__cart");
    const previewBuyButton = productModal.querySelector(".product-preview__buy");

    previewCartButton.addEventListener("click", () => {
        if (!previewCard || !addProduct(previewCard)) return;

        updateCartCount();
        const originalText = previewCartButton.innerHTML;
        previewCartButton.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Added to Cart';
        previewCartButton.setAttribute("aria-label", "Added to cart");
        window.setTimeout(() => {
            previewCartButton.innerHTML = originalText;
            previewCartButton.removeAttribute("aria-label");
        }, 1400);
    });

    previewBuyButton.addEventListener("click", () => {
        if (!previewCard || !addProduct(previewCard)) return;

        updateCartCount();
        window.location.href = "cart.html";
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !productModal.hidden) {
            closeProductPreview();
        }
    });

    updateCartCount();
    renderCart();
    window.addEventListener("storage", (event) => {
        if (event.key === storageKey) {
            cart = readCart();
            renderCart();
        }
    });
})();
