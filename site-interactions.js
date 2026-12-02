// Loaded by: index.html, shope.html, electronic.html, fashion.html, footwear.html,
// health.html, makeup.html, books.html, toys.html, deals.html, cart.html, about.html,
// contact.html, login.html, signup.html, and admin-login.html.
// Each feature below runs only when its page markup exists.
(() =>    
    {
    // All pages: restore the saved color theme and prepare shared account helpers.
    const savedTheme = (() => {
        try {
            return localStorage.getItem("drazoe-theme");
        } catch (error) {
            return null;
        }
    })();
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : preferredTheme;
    document.documentElement.dataset.theme = initialTheme;

    const userSessionKey = "drazoe-user";
    const readUserSession = () => {
        try {
            return localStorage.getItem(userSessionKey);
        } catch (error) {
            console.error("Could not read the user session.", error);
            return null;
        }
    };
    const saveUserSession = (identity) => {
        try {
            localStorage.setItem(userSessionKey, identity);
            return true;
        } catch (error) {
            console.error("Could not save the user session.", error);
            return false;
        }
    };
    const clearUserSession = () => {
        try {
            localStorage.removeItem(userSessionKey);
        } catch (error) {
            console.error("Could not clear the user session.", error);
        }
    };

    // Header pages: show sign-in or sign-out based on the saved user session.
    const userLink = document.querySelector('.right-section a[href="login.html"]');
    if (userLink) {
        if (readUserSession()) {
            userLink.setAttribute("href", "#");
            userLink.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i> Sign out';
            userLink.classList.add("user-signout");
            userLink.addEventListener("click", (event) => {
                event.preventDefault();
                clearUserSession();
                window.location.href = "login.html";
            });
        } else {
            userLink.innerHTML = '<i class="fa-solid fa-user"></i> login/SingUp';
        }
    }

    let promoApplied = false;
    const showStatus = (form, message, isError = false) => {
        let status = form.querySelector(".form-status");
        if (!status) {
            status = document.createElement("p");
            status.className = "form-status";
            status.setAttribute("role", "status");
            status.setAttribute("aria-live", "polite");
            form.append(status);
        }
        status.textContent = message;
        status.classList.toggle("is-error", isError);
    };

    // Pages with a navigation menu: add a responsive menu button and Escape-key support.
    const header = document.querySelector(".navbar");
    const menu = header?.querySelector(".menu");
    if (header && menu && !header.querySelector(".menu-toggle")) {
        const toggle = document.createElement("button");
        toggle.className = "menu-toggle";
        toggle.type = "button";
        toggle.setAttribute("aria-label", "Open navigation menu");
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        header.insertBefore(toggle, menu);

        toggle.addEventListener("click", () => {
            const isOpen = header.classList.toggle("is-menu-open");
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
            toggle.innerHTML = `<i class="fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}" aria-hidden="true"></i>`;
        });
        menu.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                header.classList.remove("is-menu-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Open navigation menu");
                toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
            }
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && header.classList.contains("is-menu-open")) {
                header.classList.remove("is-menu-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Open navigation menu");
                toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
                toggle.focus();
            }
        });
    }

    // Header pages: add the theme toggle beside the header actions.
    const rightSection = header?.querySelector(".right-section");
    if (rightSection && !rightSection.querySelector(".theme-toggle")) {
        const themeToggle = document.createElement("button");
        themeToggle.className = "theme-toggle";
        themeToggle.type = "button";
        const updateThemeToggle = (theme) => {
            const isDark = theme === "dark";
            themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
            themeToggle.setAttribute("title", isDark ? "Light mode" : "Dark mode");
            themeToggle.setAttribute("aria-pressed", String(isDark));
            themeToggle.innerHTML = `<i class="fa-solid ${isDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
        };
        updateThemeToggle(document.documentElement.dataset.theme);
        themeToggle.addEventListener("click", () => {
            const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
            document.documentElement.dataset.theme = nextTheme;
            updateThemeToggle(nextTheme);
            try {
                localStorage.setItem("drazoe-theme", nextTheme);
            } catch (error) {
                console.error("Could not save the selected theme.", error);
            }
        });
        rightSection.insertBefore(themeToggle, rightSection.firstElementChild);
    }

    // Pages without header actions, such as admin-login, get a fixed theme toggle.
    if (!rightSection && !document.querySelector(".theme-toggle")) {
        const themeToggle = document.createElement("button");
        themeToggle.className = "theme-toggle theme-toggle--fixed";
        themeToggle.type = "button";
        const isDark = document.documentElement.dataset.theme === "dark";
        themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        themeToggle.setAttribute("title", isDark ? "Light mode" : "Dark mode");
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.innerHTML = `<i class="fa-solid ${isDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
        themeToggle.addEventListener("click", () => {
            const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
            document.documentElement.dataset.theme = nextTheme;
            const nowDark = nextTheme === "dark";
            themeToggle.setAttribute("aria-label", nowDark ? "Switch to light mode" : "Switch to dark mode");
            themeToggle.setAttribute("title", nowDark ? "Light mode" : "Dark mode");
            themeToggle.setAttribute("aria-pressed", String(nowDark));
            themeToggle.innerHTML = `<i class="fa-solid ${nowDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
            try {
                localStorage.setItem("drazoe-theme", nextTheme);
            } catch (error) {
                console.error("Could not save the selected theme.", error);
            }
        });
        document.body.append(themeToggle);
    }

    // Header pages: add a delivery-location selector and remember the selected city.
    if (rightSection && !rightSection.querySelector(".delivery-location")) {
        const locationLabel = document.createElement("label");
        locationLabel.className = "delivery-location";
        locationLabel.innerHTML = '<i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>Deliver to</span><select aria-label="Delivery location"><option>Kathmandu</option><option>Pokhara</option><option>Janakpur</option><option>Biratnagar</option><option>Chitwan</option><option>Kailali</option></select>';
        rightSection.insertBefore(locationLabel, rightSection.firstElementChild);
        const locationSelect = locationLabel.querySelector("select");
        try {
            const savedLocation = localStorage.getItem("drazoe-delivery-location");
            if (savedLocation && Array.from(locationSelect.options).some((option) => option.value === savedLocation)) {
                locationSelect.value = savedLocation;
            }
        } catch (error) {
            console.error("Could not load the saved delivery location.", error);
        }
        locationSelect.addEventListener("change", () => {
            try {
                localStorage.setItem("drazoe-delivery-location", locationSelect.value);
            } catch (error) {
                console.error("Could not save the delivery location.", error);
            }
        });
    }

    // Pages with the shared search box: show product suggestions and submit searches.
    // Product pages are read from the category pages; deals results are filtered below.
    const searchBox = header?.querySelector(".search-box");
    const searchInput = searchBox?.querySelector("input");
    if (searchBox && searchInput) {
        searchInput.setAttribute("aria-label", "Search products");
        searchInput.setAttribute("role", "combobox");
        searchInput.setAttribute("aria-autocomplete", "list");
        searchInput.setAttribute("aria-expanded", "false");
        const searchIcon = searchBox.querySelector("i");
        if (searchIcon) {
            searchIcon.setAttribute("role", "button");
            searchIcon.setAttribute("tabindex", "0");
            searchIcon.setAttribute("aria-label", "Submit product search");
        }

        const categories = [
            { href: "electronic.html", name: "Electronics" },
            { href: "fashion.html", name: "Fashion" },
            { href: "footwear.html", name: "Footwear" },
            { href: "health.html", name: "Health & Medicine" },
            { href: "makeup.html", name: "Beauty & Makeup" },
            { href: "books.html", name: "Books" },
            { href: "toys.html", name: "Toys" },
            { href: "shope.html", name: "All Products" }
        ];
        const pageName = window.location.pathname.split("/").pop() || "index.html";
        const currentCategory = categories.find((category) => category.href === pageName);
        const suggestions = document.createElement("div");
        suggestions.className = "search-suggestions";
        suggestions.id = "product-search-suggestions";
        suggestions.setAttribute("role", "listbox");
        suggestions.hidden = true;
        searchBox.append(suggestions);
        searchInput.setAttribute("aria-controls", suggestions.id);

        const productCatalog = [];
        let activeSuggestion = -1;
        let catalogPromise;
        const addProductsFromDocument = (sourceDocument, page, baseUrl) => {
            const category = categories.find((item) => item.href === page) || currentCategory || categories[categories.length - 1];
            sourceDocument.querySelectorAll(".shop-product-grid .product-card").forEach((card) => {
                const title = card.querySelector("h3")?.textContent.trim();
                const image = card.querySelector(".product-image img");
                if (!title || !image) return;
                const key = title.toLowerCase();
                if (productCatalog.some((product) => product.key === key)) return;
                productCatalog.push({
                    key,
                    title,
                    image: new URL(image.getAttribute("src"), baseUrl).href,
                    category: category.name,
                    href: category.href
                });
            });
        };
        const loadProductCatalog = () => {
            if (catalogPromise) return catalogPromise;
            if (window.location.protocol === "file:") {
                addProductsFromDocument(document, pageName, window.location.href);
                catalogPromise = Promise.resolve();
                return catalogPromise;
            }
            if (pageName !== "shope.html") {
                addProductsFromDocument(document, pageName, window.location.href);
            }
            catalogPromise = Promise.allSettled(categories.map(async (category) => {
                if (category.href === pageName) return;
                const response = await fetch(new URL(category.href, window.location.href));
                if (!response.ok) throw new Error(`Could not load ${category.href}: ${response.status}`);
                const html = await response.text();
                addProductsFromDocument(new DOMParser().parseFromString(html, "text/html"), category.href, response.url);
            })).then((results) => {
                results.forEach((result) => {
                    if (result.status === "rejected") {
                        console.error("Could not load products for search suggestions.", result.reason);
                    }
                });
                if (pageName === "shope.html") {
                    addProductsFromDocument(document, pageName, window.location.href);
                }
            });
            return catalogPromise;
        };
        const closeSuggestions = () => {
            suggestions.hidden = true;
            searchInput.setAttribute("aria-expanded", "false");
            searchInput.removeAttribute("aria-activedescendant");
            activeSuggestion = -1;
        };
        const selectSuggestion = (product) => {
            const url = new URL(product.href, window.location.href);
            url.searchParams.set("q", product.title);
            window.location.href = url.href;
        };
        const renderSuggestions = () => {
            const query = searchInput.value.trim().toLowerCase();
            suggestions.replaceChildren();
            activeSuggestion = -1;
            if (!query) {
                closeSuggestions();
                return;
            }

            const matches = productCatalog
                .filter((product) => `${product.title} ${product.category}`.toLowerCase().includes(query))
                .sort((first, second) => Number(!first.title.toLowerCase().startsWith(query)) - Number(!second.title.toLowerCase().startsWith(query)))
                .slice(0, 8);
            if (matches.length === 0) {
                const emptyMessage = document.createElement("p");
                emptyMessage.className = "search-suggestions__empty";
                emptyMessage.textContent = "No matching products found";
                suggestions.append(emptyMessage);
            } else {
                matches.forEach((product, index) => {
                    const option = document.createElement("button");
                    option.className = "search-suggestion";
                    option.type = "button";
                    option.id = `product-search-option-${index}`;
                    option.setAttribute("role", "option");
                    option.setAttribute("aria-selected", "false");
                    const image = document.createElement("img");
                    image.src = product.image;
                    image.alt = "";
                    image.loading = "lazy";
                    const details = document.createElement("span");
                    details.className = "search-suggestion__details";
                    const title = document.createElement("span");
                    title.className = "search-suggestion__title";
                    title.textContent = product.title;
                    const category = document.createElement("span");
                    category.className = "search-suggestion__category";
                    category.textContent = `in ${product.category}`;
                    details.append(title, category);
                    option.append(image, details);
                    option.addEventListener("mousedown", (event) => event.preventDefault());
                    option.addEventListener("click", () => selectSuggestion(product));
                    suggestions.append(option);
                });
            }
            suggestions.hidden = false;
            searchInput.setAttribute("aria-expanded", "true");
        };

        const currentQuery = new URLSearchParams(window.location.search).get("q") || "";
        searchInput.value = currentQuery;
        const submitSearch = () => {
            const query = searchInput.value.trim();
            if (!query) {
                searchInput.focus();
                return;
            }
            const hasSearchableProducts = document.querySelector(".shop-product-grid, .deals-products");
            if (hasSearchableProducts) {
                const url = new URL(window.location.href);
                url.searchParams.set("q", query);
                window.location.href = url.href;
            } else {
                window.location.href = `shope.html?q=${encodeURIComponent(query)}`;
            }
        };
        searchInput.addEventListener("keydown", (event) => {
            const options = Array.from(suggestions.querySelectorAll(".search-suggestion"));
            if (event.key === "ArrowDown" && options.length > 0) {
                event.preventDefault();
                activeSuggestion = (activeSuggestion + 1) % options.length;
            } else if (event.key === "ArrowUp" && options.length > 0) {
                event.preventDefault();
                activeSuggestion = activeSuggestion <= 0 ? options.length - 1 : activeSuggestion - 1;
            } else if (event.key === "Escape") {
                closeSuggestions();
                return;
            } else if (event.key === "Enter") {
                event.preventDefault();
                if (activeSuggestion >= 0 && options[activeSuggestion]) {
                    options[activeSuggestion].click();
                } else {
                    submitSearch();
                }
                return;
            } else {
                return;
            }
            options.forEach((option, index) => {
                const isActive = index === activeSuggestion;
                option.setAttribute("aria-selected", String(isActive));
                option.classList.toggle("is-active", isActive);
            });
            searchInput.setAttribute("aria-activedescendant", options[activeSuggestion].id);
        });
        searchInput.addEventListener("input", () => {
            renderSuggestions();
            loadProductCatalog().then(renderSuggestions);
        });
        searchInput.addEventListener("focus", () => {
            if (searchInput.value.trim()) renderSuggestions();
            loadProductCatalog().then(renderSuggestions);
        });
        document.addEventListener("click", (event) => {
            if (!searchBox.contains(event.target)) closeSuggestions();
        });
        searchIcon?.addEventListener("click", submitSearch);
        searchIcon?.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                submitSearch();
            }
        });
        if (currentQuery) {
            const dealCards = Array.from(document.querySelectorAll(".deals-product-card"));
            if (dealCards.length > 0) {
                let visibleCount = 0;
                dealCards.forEach((card) => {
                    const searchableText = `${card.querySelector("h3")?.textContent || ""} ${card.querySelector(".deals-product-info > p")?.textContent || ""}`;
                    card.hidden = !searchableText.toLowerCase().includes(currentQuery.toLowerCase());
                    if (!card.hidden) visibleCount += 1;
                });
                const results = document.createElement("p");
                results.className = "search-results";
                results.setAttribute("role", "status");
                results.textContent = `Showing ${visibleCount} matching deals`;
                document.querySelector(".deals-products").before(results);
            }
        }
    }

    // login.html: validate the identity field, toggle password visibility, and save the demo session.
    const loginForm = document.querySelector(".login-box")?.closest("form");
    if (loginForm) {
        const returnToCheckout = new URLSearchParams(window.location.search).get("next") === "checkout";
        const identity = loginForm.querySelector(".input-box input");
        const password = loginForm.querySelector('.input-box input[type="password"]');
        identity.type = "text";
        identity.autocomplete = "username";
        password.autocomplete = "current-password";
        password.minLength = 8;
        const setAuthFieldValidity = (field, invalid) => {
            const validationField = field.closest(".auth-validation-field");
            if (!validationField) return;
            validationField.classList.toggle("is-invalid", invalid);
            field.setAttribute("aria-invalid", String(invalid));
        };
        [identity, password].forEach((field) => {
            field.addEventListener("blur", () => setAuthFieldValidity(field, !field.value.trim()));
            field.addEventListener("input", () => {
                field.setCustomValidity("");
                if (field.closest(".auth-validation-field")?.classList.contains("is-invalid")) {
                    setAuthFieldValidity(field, !field.value.trim());
                }
            });
        });
        identity.addEventListener("input", () => identity.setCustomValidity(""));
        password.addEventListener("input", () => password.setCustomValidity(""));

        if (returnToCheckout) {
            const notice = document.createElement("p");
            notice.className = "login-checkout-notice";
            notice.setAttribute("role", "status");
            notice.textContent = "Please log in to continue to checkout.";
            loginForm.querySelector(".login-subtitle")?.after(notice);
            const signupLink = loginForm.querySelector('.signup-text a[href="signup.html"]');
            if (signupLink) signupLink.href = "signup.html?next=checkout";
        }

        const passwordToggle = loginForm.querySelector(".login-box .eye");
        if (passwordToggle) {
            passwordToggle.setAttribute("role", "button");
            passwordToggle.setAttribute("tabindex", "0");
            passwordToggle.setAttribute("aria-label", "Show password");
            const flipVisibility = () => {
                password.type = password.type === "password" ? "text" : "password";
                passwordToggle.setAttribute("aria-label", password.type === "password" ? "Show password" : "Hide password");
            };
            passwordToggle.addEventListener("click", flipVisibility);
            passwordToggle.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    flipVisibility();
                }
            });
        }
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const value = identity.value.trim();
            identity.value = value;
            const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            const phoneDigits = (value.match(/\d/g) || []).length;
            const validPhone = /^\+?[\d\s()-]+$/.test(value)
                && phoneDigits >= 10
                && phoneDigits <= 15;
            identity.setCustomValidity(validEmail || validPhone ? "" : "Enter a valid email address or phone number.");
            password.setCustomValidity(
                password.value.length >= 8 && password.value.trim().length > 0
                    ? ""
                    : "Enter a password with at least 8 characters."
            );
            setAuthFieldValidity(identity, Boolean(identity.validationMessage));
            setAuthFieldValidity(password, Boolean(password.validationMessage));
            if (identity.validationMessage || password.validationMessage) {
                (identity.validationMessage ? identity : password).focus();
            }
            if (!loginForm.reportValidity()) return;
            if (!saveUserSession(value)) {
                showStatus(loginForm, "Could not save your login. Please check browser storage and try again.", true);
                return;
            }
            window.location.href = returnToCheckout ? "cart.html?checkout=1" : "index.html";
        });

        loginForm.querySelectorAll(".google-btn, .facebook-btn").forEach((socialButton) => {
            socialButton.type = "button";
            socialButton.addEventListener("click", () => {
                if (!saveUserSession(socialButton.classList.contains("google-btn") ? "Google user" : "Facebook user")) {
                    showStatus(loginForm, "Could not save your login. Please check browser storage and try again.", true);
                    return;
                }
                window.location.href = returnToCheckout ? "cart.html?checkout=1" : "index.html";
            });
        });
    }

    // signup.html: validate password strength and confirmation before opening the login page.
    const signupForm = document.querySelector(".signup-form");
    if (signupForm) {
        const returnToCheckout = new URLSearchParams(window.location.search).get("next") === "checkout";
        const name = signupForm.querySelector('input[type="text"]');
        const email = signupForm.querySelector('input[type="email"]');
        const phone = signupForm.querySelector('input[type="tel"]');
        const inputs = signupForm.querySelectorAll('input[type="password"]');
        const [password, confirmPassword] = inputs;
        name.autocomplete = "name";
        email.autocomplete = "email";
        phone.autocomplete = "tel";
        password.minLength = 8;
        password.autocomplete = "new-password";
        confirmPassword.autocomplete = "new-password";
        const setSignupFieldValidity = (field, invalid) => {
            const validationField = field.closest(".auth-validation-field");
            if (!validationField) return;
            validationField.classList.toggle("is-invalid", invalid);
            field.setAttribute("aria-invalid", String(invalid));
        };
        const signupFields = [name, email, phone, password, confirmPassword];
        signupFields.forEach((field) => {
            field.addEventListener("blur", () => setSignupFieldValidity(field, !field.value.trim()));
            field.addEventListener("input", () => {
                field.setCustomValidity("");
                if (field.closest(".auth-validation-field")?.classList.contains("is-invalid")) {
                    setSignupFieldValidity(field, !field.value.trim());
                }
            });
        });
        const terms = signupForm.querySelector('input[name="terms"]');
        terms?.addEventListener("change", () => setSignupFieldValidity(terms, !terms.checked));
        if (returnToCheckout) {
            signupForm.querySelector("#i")?.setAttribute("href", "login.html?next=checkout");
            signupForm.querySelector(".login-link")?.setAttribute("href", "login.html?next=checkout");
        }
        [name, email, phone].forEach((field) => {
            field.addEventListener("input", () => field.setCustomValidity(""));
        });
        password.addEventListener("input", () => {
            password.setCustomValidity("");
            confirmPassword.setCustomValidity("");
        });
        confirmPassword.addEventListener("input", () => confirmPassword.setCustomValidity(""));
        signupForm.querySelectorAll(".password-icon").forEach((toggle, index) => {
            toggle.setAttribute("role", "button");
            toggle.setAttribute("tabindex", "0");
            toggle.setAttribute("aria-label", "Show password");
            const flipVisibility = () => {
                const input = inputs[index];
                input.type = input.type === "password" ? "text" : "password";
                toggle.setAttribute("aria-label", input.type === "password" ? "Show password" : "Hide password");
            };
            toggle.addEventListener("click", flipVisibility);
            toggle.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    flipVisibility();
                }
            });
        });
        signupForm.addEventListener("submit", (event) => {
            event.preventDefault();
            name.value = name.value.trim();
            email.value = email.value.trim();
            phone.value = phone.value.trim();
            name.setCustomValidity(
                /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,59}$/u.test(name.value)
                    ? ""
                    : "Enter a valid name using 2 to 60 letters and common name characters."
            );
            email.setCustomValidity(
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
                    ? ""
                    : "Enter a valid email address."
            );
            const phoneDigits = phone.value.replace(/\D/g, "");
            phone.setCustomValidity(
                /^\+?[\d\s()-]+$/.test(phone.value) && phoneDigits.length >= 10 && phoneDigits.length <= 15
                    ? ""
                    : "Enter a valid phone number with 10 to 15 digits."
            );
            password.setCustomValidity(
                password.value.length >= 8 && /[A-Za-z]/.test(password.value) && /\d/.test(password.value)
                    ? ""
                    : "Use at least 8 characters, including a letter and a number."
            );
            confirmPassword.setCustomValidity(password.value === confirmPassword.value ? "" : "Passwords do not match.");
            signupFields.forEach((field) => setSignupFieldValidity(field, Boolean(field.validationMessage)));
            if (terms) setSignupFieldValidity(terms, !terms.checked);
            const firstInvalidField = signupFields.find((field) => Boolean(field.validationMessage))
                || (!terms?.checked ? terms : null);
            firstInvalidField?.focus();
            if (!signupForm.reportValidity()) return;
            window.location.href = returnToCheckout ? "login.html?next=checkout" : "login.html";
        });
    }

    // Contact/message forms: show a local confirmation; sending requires a connected service.
    
    document.querySelectorAll("form").forEach((form) => {
        if (form.classList.contains("shop-filters") || form.classList.contains("signup-form") || form === loginForm) {
            return;
        }
        if (!form.querySelector(".message-form")) return;
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (form.reportValidity()) {
                showStatus(form, "Your message is ready. Connect a contact service to send it.");
                form.reset();
            }
        });
    });

    // about.html: allow one FAQ answer to be expanded at a time.

    const faq = document.querySelector(".faq-list");
    faq?.addEventListener("click", (event) => {
        const button = event.target.closest(".faq-question");
        if (!button) return;
        const answer = document.getElementById(button.getAttribute("aria-controls"));
        const isOpen = button.getAttribute("aria-expanded") === "true";
        faq.querySelectorAll(".faq-question").forEach((question) => {
            question.setAttribute("aria-expanded", "false");
            const panel = document.getElementById(question.getAttribute("aria-controls"));
            if (panel) panel.hidden = true;
        });
        button.setAttribute("aria-expanded", String(!isOpen));
        if (answer) answer.hidden = isOpen;
    });

    // index.html: build an autoplaying gallery from the featured product images.

    const hero = document.querySelector(".hero");
    const galleryImages = Array.from(document.querySelectorAll(".shop-deals .product-item img")).slice(0, 8);
    if (hero && galleryImages.length > 1) {
        const gallery = document.createElement("section");
        gallery.className = "home-gallery";
        gallery.setAttribute("aria-label", "Featured product image gallery");
        gallery.innerHTML = '<div class="home-gallery__heading"><p>Explore the collection</p><h2>Featured <span>Gallery</span></h2></div><div class="home-gallery__viewer"><button class="home-gallery__arrow home-gallery__previous" type="button" aria-label="Previous image"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button><img class="home-gallery__image" alt=""><button class="home-gallery__arrow home-gallery__next" type="button" aria-label="Next image"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button></div><p class="home-gallery__caption" aria-live="polite"></p><div class="home-gallery__dots" aria-label="Choose gallery image"></div>';
        hero.after(gallery);
        const image = gallery.querySelector(".home-gallery__image");
        const caption = gallery.querySelector(".home-gallery__caption");
        const dots = gallery.querySelector(".home-gallery__dots");
        let activeIndex = 0;
        const renderSlide = () => {
            const source = galleryImages[activeIndex];
            image.src = source.currentSrc || source.src;
            image.alt = source.alt || "Featured product";
            caption.textContent = `${image.alt} (${activeIndex + 1} of ${galleryImages.length})`;
            dots.querySelectorAll("button").forEach((dot, index) => {
                dot.classList.toggle("is-active", index === activeIndex);
                dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
            });
        };
        galleryImages.forEach((source, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.setAttribute("aria-label", `Show image ${index + 1}: ${source.alt || "Featured product"}`);
            dot.addEventListener("click", () => {
                activeIndex = index;
                renderSlide();
            });
            dots.append(dot);
        });
        gallery.querySelector(".home-gallery__previous").addEventListener("click", () => {
            activeIndex = (activeIndex - 1 + galleryImages.length) % galleryImages.length;
            renderSlide();
        });
        gallery.querySelector(".home-gallery__next").addEventListener("click", () => {
            activeIndex = (activeIndex + 1) % galleryImages.length;
            renderSlide();
        });
        window.setInterval(() => {
            activeIndex = (activeIndex + 1) % galleryImages.length;
            renderSlide();
        }, 1000);
        renderSlide();
    }

    // contact.html: show clear inline validation messages for every required field.
    const contactForm = document.querySelector(".contact-form");
    if (contactForm) {
        const setFieldValidity = (field, invalid) => {
            const validationField = field.closest(".validation-field");
            if (!validationField) return;
            validationField.classList.toggle("is-invalid", invalid);
            field.setAttribute("aria-invalid", String(invalid));
        };

        const isFieldValid = (field) => {
            if (field.name === "phone") {
                return /^[0-9]{10,15}$/.test(field.value.trim());
            }
            if (field.name === "email") {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
            }
            if (field.name === "name") {
                return field.value.trim().length >= 2;
            }
            if (field.name === "message") {
                return field.value.trim().length >= 5;
            }
            return field.value.trim() !== "";
        };

        const validateField = (field) => {
            const valid = isFieldValid(field);
            setFieldValidity(field, !valid);
            return valid;
        };

        contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
            field.addEventListener("blur", () => validateField(field));
            field.addEventListener("input", () => {
                if (field.closest(".validation-field")?.classList.contains("is-invalid")) {
                    validateField(field);
                }
            });
            field.addEventListener("change", () => validateField(field));
        });

        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const fields = Array.from(contactForm.querySelectorAll("input, select, textarea"));
            const allValid = fields.map(validateField).every(Boolean);
            if (!allValid) {
                fields.find((field) => !isFieldValid(field))?.focus();
                return;
            }
            window.alert("Thank you! Your message has been validated.");
            contactForm.reset();
            fields.forEach((field) => setFieldValidity(field, false));
        });
    }

    // cart.html: add a demo checkout dialog and validate delivery/payment details locally.

    const checkoutButton = document.querySelector(".checkout-btn");
    if (checkoutButton) {
        const modal = document.createElement("dialog");
        modal.className = "checkout-dialog";
        modal.innerHTML = `
            <form class="checkout-form">
                <button class="checkout-dialog__close" type="button" aria-label="Close checkout">×</button>
                <h2>Checkout</h2>
                <p>Enter delivery details and choose a payment method.</p>
                <label>Full name<input name="name" autocomplete="name" required></label>
                <label>Phone number<input name="phone" type="tel" autocomplete="tel" pattern="[0-9]{10,15}" required></label>
                <label>Delivery address<textarea name="address" autocomplete="street-address" required></textarea></label>
                <label>PIN code<input name="pincode" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="postal-code" required></label>
                <label>Payment method<select name="payment-method"><option value="upi">UPI</option><option value="card">Credit / debit card</option><option value="cod">Cash on delivery</option></select></label>
                <label class="checkout-upi-field">UPI ID<input name="upi-id" inputmode="email" placeholder="name@bank" pattern="[A-Za-z0-9._-]+@[A-Za-z0-9.-]+" required></label>
                <div class="checkout-card-fields" hidden>
                    <label>Card number<input name="card-number" inputmode="numeric" autocomplete="cc-number" pattern="[0-9 ]{12,23}" maxlength="23"></label>
                    <div class="checkout-form__row"><label>Expiry<input name="expiry" placeholder="MM/YY" pattern="(0[1-9]|1[0-2])/[0-9]{2}" autocomplete="cc-exp"></label><label>CVV<input name="cvv" inputmode="numeric" pattern="[0-9]{3,4}" maxlength="4" autocomplete="cc-csc"></label></div>
                </div>
                <p class="checkout-total"></p>
                <p class="checkout-status" role="status" aria-live="polite"></p>
                <button class="checkout-submit" type="submit">Review order</button>
                <small class="checkout-disclaimer">Demo only — no payment is collected or processed.</small>
            </form>`;
        document.body.append(modal);
        const checkoutForm = modal.querySelector(".checkout-form");
        const methodSelect = checkoutForm.elements.namedItem("payment-method");
        const cardFields = modal.querySelector(".checkout-card-fields");
        const upiField = modal.querySelector(".checkout-upi-field");
        const upiInput = checkoutForm.elements.namedItem("upi-id");
        const cardInputs = cardFields.querySelectorAll("input");
        const updatePaymentFields = () => {
            const showCardFields = methodSelect.value === "card";
            cardFields.hidden = !showCardFields;
            upiField.hidden = methodSelect.value !== "upi";
            upiInput.required = methodSelect.value === "upi";
            cardInputs.forEach((input) => {
                input.required = showCardFields;
            });
        };
        const updateCheckoutTotal = () => {
            const total = Number((document.querySelector("[data-cart-total]")?.textContent || "").replace(/[^\d.]/g, "")) || 0;
            const amount = promoApplied ? Math.round(total * 0.9) : total;
            modal.querySelector(".checkout-total").textContent = `Order total: ₹${amount.toLocaleString("en-IN")}${promoApplied ? " (10% demo discount applied)" : ""}`;
        };
        methodSelect.addEventListener("change", updatePaymentFields);
        updatePaymentFields();
        const openCheckout = () => {
            const itemCount = Number(document.querySelector("#cart-span")?.textContent || "0");
            if (itemCount === 0) {
                window.alert("Add a product to your cart before checking out.");
                return;
            }
            updateCheckoutTotal();
            modal.showModal();
            checkoutForm.elements.namedItem("name").focus();
        };
        checkoutButton.addEventListener("click", () => {
            if (!readUserSession()) {
                window.location.href = "login.html?next=checkout";
                return;
            }
            openCheckout();
        });
        if (new URLSearchParams(window.location.search).get("checkout") === "1") {
            if (readUserSession()) {
                openCheckout();
            } else {
                window.location.replace("login.html?next=checkout");
            }
        }
        modal.querySelector(".checkout-dialog__close").addEventListener("click", () => modal.close());
        modal.addEventListener("click", (event) => {
            if (event.target === modal) modal.close();
        });
        checkoutForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!checkoutForm.reportValidity()) return;
            modal.querySelector(".checkout-status").textContent = "Details validated. This demo does not place orders or process payments.";
        });
    }

    // cart.html: validate the demo promo code and apply its discount to the checkout total.
    const promoInput = document.querySelector(".promo-input input");
    const promoButton = document.querySelector(".promo-input button");
    if (promoInput && promoButton) {
        promoButton.type = "button";
        promoButton.addEventListener("click", () => {
            const statusContainer = promoInput.closest(".promo-box");
            if (promoInput.value.trim().toUpperCase() === "DRAZOE10") {
                promoApplied = true;
                showStatus(statusContainer, "Code accepted: 10% off is shown in demo checkout.");
            } else {
                promoApplied = false;
                showStatus(statusContainer, "That promo code is not valid.", true);
            }
        });
    }

    // index.html: rotate the market-story slides and update their metrics.
    const marketSection = document.querySelector(".market-story");
    if (marketSection) {
        const marketSlides = [
            ["Serving customers across the region", "450 m", "Potential customers", "$738 b", "Growing regional market"],
            ["Delivering quality to every doorstep", "28 states", "Cities we serve", "24/7", "Customer support"],
            ["Finding new value in every category", "7+", "Shop categories", "100+", "Popular products"]
        ];
        let marketIndex = 0;
        const dots = Array.from(marketSection.querySelectorAll(".market-story__dots span"));
        const title = marketSection.querySelector(".market-story__content h2");
        const metrics = marketSection.querySelectorAll(".market-story__metrics div");

        const renderMarketSlide = () => {
            const slide = marketSlides[marketIndex];
            title.textContent = slide[0];
            metrics[0].querySelector("strong").textContent = slide[1];
            metrics[0].querySelector("small").textContent = slide[2];
            metrics[1].querySelector("strong").textContent = slide[3];
            metrics[1].querySelector("small").textContent = slide[4];
            dots.forEach((dot, index) => dot.classList.toggle("is-active", index === marketIndex));
        };

        marketSection.querySelector(".market-story__previous").addEventListener("click", () => {
            marketIndex = (marketIndex - 1 + marketSlides.length) % marketSlides.length;
            renderMarketSlide();
        });
        marketSection.querySelector(".market-story__next").addEventListener("click", () => {
            marketIndex = (marketIndex + 1) % marketSlides.length;
            renderMarketSlide();
        });
    }
})();
