(() => {
    const storageKey = "drazoe-managed-products";
    const form = document.querySelector("#admin-product-form");
    const productList = document.querySelector("#admin-product-list");
    const productCount = document.querySelector("#admin-product-count");
    const categoryCount = document.querySelector("#admin-category-count");
    const pageCount = document.querySelector("#admin-page-count");
    const emptyState = document.querySelector("#admin-empty-state");
    const notice = document.querySelector(".admin-notice");
    const submitLabel = form.querySelector(".admin-submit span");
    const cancelEdit = document.querySelector("#admin-cancel-edit");
    const logoutButton = document.querySelector("#admin-logout");
    const idInput = form.elements.namedItem("product-id");

    const readProducts = () => {
        let storedProducts;
        try {
            storedProducts = JSON.parse(localStorage.getItem(storageKey) || "[]");
        } catch (error) {
            console.error("Could not read the saved product catalog.", error);
            notice.textContent = "The saved product catalog could not be read. Check browser storage and reload this page.";
            form.querySelectorAll("input, select, button").forEach((control) => { control.disabled = true; });
            return [];
        }

        if (!Array.isArray(storedProducts) || storedProducts.some((product) =>
            !product || typeof product.id !== "string" ||
            typeof product.name !== "string" ||
            typeof product.category !== "string" ||
            typeof product.image !== "string" ||
            !Number.isFinite(product.price) || product.price < 1
        )) {
            console.error("The saved product catalog has an invalid format.");
            notice.textContent = "The saved product catalog has an invalid format. Clear the damaged catalog before continuing.";
            form.querySelectorAll("input, select, button").forEach((control) => { control.disabled = true; });
            return [];
        }

        return storedProducts;
    };

    let products = readProducts();

    const setNotice = (message, isError = false) => {
        notice.textContent = message;
        notice.classList.toggle("is-error", isError);
    };

    const saveProducts = () => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(products));
            return true;
        } catch (error) {
            console.error("Could not save the product catalog.", error);
            setNotice("Your changes could not be saved. Check your browser storage settings and try again.", true);
            return false;
        }
    };

    const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

    const renderProducts = () => {
        productList.replaceChildren();
        products.forEach((product) => {
            const row = document.createElement("tr");
            const productCell = document.createElement("td");
            productCell.className = "admin-product-name-cell";
            const image = document.createElement("img");
            image.src = product.image;
            image.alt = "";
            image.loading = "lazy";
            const name = document.createElement("span");
            name.textContent = product.name;
            productCell.append(image, name);

            const categoryCell = document.createElement("td");
            categoryCell.textContent = product.category;
            const priceCell = document.createElement("td");
            priceCell.className = "admin-price-cell";
            priceCell.textContent = formatPrice(product.price);

            const actionsCell = document.createElement("td");
            actionsCell.className = "admin-row-actions";
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "admin-edit-button";
            editButton.dataset.action = "edit";
            editButton.dataset.productId = product.id;
            editButton.setAttribute("aria-label", `Edit ${product.name}`);
            editButton.innerHTML = '<i class="fa-solid fa-pen" aria-hidden="true"></i>';
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "admin-delete-button";
            deleteButton.dataset.action = "delete";
            deleteButton.dataset.productId = product.id;
            deleteButton.setAttribute("aria-label", `Delete ${product.name}`);
            deleteButton.innerHTML = '<i class="fa-solid fa-trash" aria-hidden="true"></i>';
            actionsCell.append(editButton, deleteButton);
            row.append(productCell, categoryCell, priceCell, actionsCell);
            productList.append(row);
        });

        productCount.textContent = String(products.length);
        categoryCount.textContent = String(new Set(products.map((product) => product.category)).size);
        pageCount.textContent = String(document.querySelectorAll(".admin-page-link").length);
        emptyState.hidden = products.length > 0;
        productList.closest(".admin-table-wrap").classList.toggle("is-empty", products.length === 0);
    };

    const resetForm = () => {
        form.reset();
        idInput.value = "";
        submitLabel.textContent = "Add product";
        form.querySelector(".admin-submit i").className = "fa-solid fa-plus";
        cancelEdit.hidden = true;
        document.querySelector("#product-form-title").textContent = "Add a product";
    };

    const editProduct = (product) => {
        idInput.value = product.id;
        form.elements.namedItem("name").value = product.name;
        form.elements.namedItem("price").value = String(product.price);
        form.elements.namedItem("category").value = product.category;
        form.elements.namedItem("image").value = product.image;
        submitLabel.textContent = "Save changes";
        form.querySelector(".admin-submit i").className = "fa-solid fa-check";
        cancelEdit.hidden = false;
        document.querySelector("#product-form-title").textContent = "Edit product";
        form.elements.namedItem("name").focus();
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const name = String(data.get("name") || "").trim();
        const category = String(data.get("category") || "");
        const image = String(data.get("image") || "").trim();
        const price = Number(data.get("price"));

        if (!name || !image || !Number.isFinite(price) || price < 1) {
            setNotice("Enter a product name, a valid image path or URL, and a price greater than zero.", true);
            return;
        }

        const hasProtocol = /^[a-z][a-z\d+.-]*:/i.test(image);
        if (hasProtocol && !/^https?:\/\//i.test(image)) {
            setNotice("Image paths must use the http or https protocol.", true);
            return;
        }
        if (image.startsWith("//")) {
            setNotice("Use a relative image path or a full http(s) image URL.", true);
            return;
        }

        const product = { id: idInput.value || `${Date.now()}-${Math.random().toString(36).slice(2)}`, name, price, category, image };
        const existingIndex = products.findIndex((entry) => entry.id === product.id);
        if (existingIndex === -1) {
            products.unshift(product);
        } else {
            products[existingIndex] = product;
        }

        if (!saveProducts()) {
            products = readProducts();
            return;
        }

        renderProducts();
        resetForm();
        setNotice(existingIndex === -1 ? "Product added to your shop." : "Product updated.");
    });

    productList.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const product = products.find((entry) => entry.id === button.dataset.productId);
        if (!product) return;

        if (button.dataset.action === "edit") {
            editProduct(product);
            return;
        }

        if (button.dataset.action === "delete" && window.confirm(`Delete "${product.name}" from your catalog?`)) {
            const previousProducts = products;
            products = products.filter((entry) => entry.id !== product.id);
            if (saveProducts()) {
                renderProducts();
                if (idInput.value === product.id) resetForm();
                setNotice("Product deleted.");
            } else {
                products = previousProducts;
            }
        }
    });

    cancelEdit.addEventListener("click", resetForm);
    logoutButton.addEventListener("click", () => {
        if (!window.DrazoeAdminAuth.signOut()) {
            setNotice("Could not sign out because browser session storage is unavailable.", true);
            return;
        }
        window.location.replace("admin-login.html");
    });
    renderProducts();
})();
