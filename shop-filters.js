(() => {
    const form = document.querySelector(".shop-filters");
    const productGrids = Array.from(document.querySelectorAll(".shop-product-grid"));
    const results = document.querySelector(".filter-results");

    if (!form || productGrids.length === 0 || !results) {
        return;
    }

    const cards = productGrids.flatMap((grid) => Array.from(grid.querySelectorAll(".product-card")));
    const minimumInput = form.querySelector('[name="min-price"]');
    const maximumInput = form.querySelector('[name="max-price"]');
    const priceGroup = minimumInput?.closest(".shop-filter-group");
    const filterType = form.dataset.sizeFilter;
    const sizeGroups = form.querySelectorAll("[data-size-group]");
    const emptyMessage = document.createElement("div");
    const priceSteps = [0, 500, 1000, 1500];
    const sizeOptions = {
        clothing: ["S", "M", "L", "XL", "XXL"],
        footwear: ["6", "7", "8", "9", "10"]
    };

    if (!minimumInput || !maximumInput || !priceGroup) {
        return;
    }

    const priceFilter = document.createElement("div");
    priceFilter.className = "price-filter";
    priceFilter.innerHTML = `
        <div class="price-slider">
            <div class="price-slider__track" aria-hidden="true"></div>
            <div class="price-slider__selection" aria-hidden="true"></div>
            <input class="price-slider__input price-slider__input--min" type="range" min="0" max="1500" step="500" value="0" aria-label="Minimum price">
            <input class="price-slider__input price-slider__input--max" type="range" min="0" max="1500" step="500" value="1500" aria-label="Maximum price">
        </div>
        <div class="price-range-inputs">
            <label class="price-select-wrap">
                <span class="visually-hidden">Minimum price</span>
                <select class="price-select price-select--min" aria-label="Minimum price">
                    <option value="0">Min</option>
                    <option value="500">₹500</option>
                    <option value="1000">₹1000</option>
                    <option value="1500">₹1500</option>
                </select>
                <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </label>
            <span class="price-range-separator">to</span>
            <label class="price-select-wrap">
                <span class="visually-hidden">Maximum price</span>
                <select class="price-select price-select--max" aria-label="Maximum price">
                    <option value="500">₹500</option>
                    <option value="1000">₹1000</option>
                    <option value="1500">₹1500</option>
                    <option value="1501" selected>₹1500+</option>
                </select>
                <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </label>
        </div>`;
    priceGroup.querySelectorAll(".price-range-label, .price-range-inputs, .filter-apply").forEach((control) => {
        control.hidden = true;
    });
    priceGroup.append(priceFilter);

    const minimumSlider = priceFilter.querySelector(".price-slider__input--min");
    const maximumSlider = priceFilter.querySelector(".price-slider__input--max");
    const minimumSelect = priceFilter.querySelector(".price-select--min");
    const maximumSelect = priceFilter.querySelector(".price-select--max");

    emptyMessage.className = "filter-empty";
    emptyMessage.hidden = true;
    emptyMessage.innerHTML = "<strong>No products match these filters.</strong>Try adjusting the price range or size.";
    productGrids[0].append(emptyMessage);

    sizeGroups.forEach((group) => {
        group.hidden = filterType !== "all" && group.dataset.sizeGroup !== filterType;
    });

    cards.forEach((card) => {
        const title = card.querySelector("h3")?.textContent.trim().toLowerCase() || "";
        let category = filterType;

        if (filterType === "all") {
            if (card.dataset.sizeType) {
                category = card.dataset.sizeType;
            } else if (/\b(shoe|sliper|sandal|boot|footwear)\b/.test(title)) {
                category = "footwear";
            } else if (/(shirt|pant|jens|jeans|trouser|kurti|jacket|track|dress|t-?shi(?:rt|te)|clothing|baggy)/.test(title)) {
                category = "clothing";
            } else {
                category = "other";
            }
        }

        card.dataset.sizeType = category;
        card.dataset.price = (card.querySelector(".product-card > strong")?.textContent || "").replace(/[^\d]/g, "");
        card.dataset.availableSizes = sizeOptions[category]?.join(",") || "";
    });

    const renderPriceRange = () => {
        const minimum = Number(minimumInput.value) || 0;
        const maximum = maximumInput.value === "" ? Number.POSITIVE_INFINITY : Number(maximumInput.value);
        const maximumSliderValue = maximumSelect.value === "1501" ? 1500 : Number(maximumSelect.value);

        minimumSlider.value = String(minimum);
        maximumSlider.value = String(maximumSliderValue);
        minimumSelect.value = String(minimum);
        maximumSelect.value = maximumSelect.value === "1501" && maximum === Number.POSITIVE_INFINITY
            ? "1501"
            : String(maximum);

        Array.from(minimumSelect.options).forEach((option) => {
            option.disabled = Number(option.value) > maximum;
        });
        Array.from(maximumSelect.options).forEach((option) => {
            option.disabled = option.value !== "1501" && Number(option.value) < minimum;
        });

        priceFilter.style.setProperty("--price-range-start", `${minimum / 1500 * 100}%`);
        priceFilter.style.setProperty("--price-range-end", `${maximumSliderValue / 1500 * 100}%`);
    };

    const updateProducts = () => {
        const minimum = minimumInput.value === "" ? 0 : Number(minimumInput.value);
        const maximum = maximumInput.value === "" ? Number.POSITIVE_INFINITY : Number(maximumInput.value);
        const selectedSizes = Array.from(form.querySelectorAll('[name="size"]:checked'));
        const searchQuery = (new URLSearchParams(window.location.search).get("q") || "").trim().toLowerCase();

        let visibleCount = 0;

        cards.forEach((card) => {
            const price = Number(card.dataset.price);
            const priceMatches = price >= minimum && price <= maximum;
            const searchableText = `${card.querySelector("h3")?.textContent || ""} ${card.querySelector(".product-image img")?.alt || ""}`;
            const searchMatches = !searchQuery || searchableText.toLowerCase().includes(searchQuery);
            const sizeMatches = selectedSizes.length === 0 || selectedSizes.some((size) => {
                const availableSizes = card.dataset.availableSizes.split(",");
                return size.dataset.sizeType === card.dataset.sizeType && availableSizes.includes(size.value);
            });

            card.hidden = !priceMatches || !sizeMatches || !searchMatches;
            if (!card.hidden) {
                visibleCount += 1;
            }
        });

        results.textContent = `Showing ${visibleCount} of ${cards.length} products`;
        emptyMessage.hidden = visibleCount !== 0;
    };

    const applyPriceSelection = () => {
        const minimum = Number(minimumSelect.value);
        const maximum = maximumSelect.value === "1501" ? Number.POSITIVE_INFINITY : Number(maximumSelect.value);

        minimumInput.value = String(minimum);
        maximumInput.value = Number.isFinite(maximum) ? String(maximum) : "";
        renderPriceRange();
        updateProducts();
    };

    const applySliderSelection = (changedSlider) => {
        let minimum = Number(minimumSlider.value);
        let maximum = Number(maximumSlider.value);

        if (minimum > maximum) {
            if (changedSlider === minimumSlider) {
                maximum = minimum;
            } else {
                minimum = maximum;
            }
        }

        minimumInput.value = String(minimum);
        maximumInput.value = maximum === 1500 && maximumSelect.value === "1501" ? "" : String(maximum);
        minimumSelect.value = String(minimum);
        maximumSelect.value = maximumInput.value === "" ? "1501" : String(maximum);
        renderPriceRange();
        updateProducts();
    };

    minimumSelect.addEventListener("change", applyPriceSelection);
    maximumSelect.addEventListener("change", applyPriceSelection);
    minimumSlider.addEventListener("input", () => applySliderSelection(minimumSlider));
    maximumSlider.addEventListener("input", () => applySliderSelection(maximumSlider));

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const minimum = minimumInput.value === "" ? 0 : Number(minimumInput.value);
        const maximum = maximumInput.value === "" ? Number.POSITIVE_INFINITY : Number(maximumInput.value);
        maximumInput.setCustomValidity(
            maximum < minimum ? "Maximum price must be greater than or equal to minimum price." : ""
        );

        if (!form.reportValidity()) {
            return;
        }

        updateProducts();
    });

    form.addEventListener("change", (event) => {
        if (event.target.matches('[name="size"]')) {
            updateProducts();
        }
    });

    form.addEventListener("reset", () => {
        maximumInput.setCustomValidity("");
        window.setTimeout(() => {
            minimumInput.value = "";
            maximumInput.value = "";
            minimumSelect.value = "0";
            maximumSelect.value = "1501";
            renderPriceRange();
            updateProducts();
        }, 0);
    });

    minimumInput.value = "";
    maximumInput.value = "";
    renderPriceRange();
    updateProducts();
})();
