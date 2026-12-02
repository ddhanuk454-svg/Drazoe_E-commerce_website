(() => {
    if (document.querySelector(".mobile-bottom-nav")) return;

    const links = [
        { href: "index.html", label: "Home", icon: "fa-house", page: "index.html" },
        { href: "shope.html", label: "Shop", icon: "fa-store", page: "shop" },
        { href: "deals.html", label: "Deals", icon: "fa-tags", page: "deals.html" },
        { href: "login.html", label: "Account", icon: "fa-user", page: "login.html" },
        { href: "cart.html", label: "Cart", icon: "fa-cart-shopping", page: "cart.html" }
    ];
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const nav = document.createElement("nav");
    nav.className = "mobile-bottom-nav";
    nav.setAttribute("aria-label", "Mobile navigation");

    links.forEach((item) => {
        const link = document.createElement("a");
        const icon = document.createElement("i");
        const label = document.createElement("span");
        const active = item.page === "shop"
            ? ["shope.html", "electronic.html", "fashion.html", "footwear.html", "health.html", "makeup.html"].includes(currentFile)
            : currentFile === item.page;

        link.href = item.href;
        link.className = active ? "is-active" : "";
        if (active) link.setAttribute("aria-current", "page");
        icon.className = `fa-solid ${item.icon}`;
        icon.setAttribute("aria-hidden", "true");
        label.textContent = item.label;
        link.append(icon, label);
        nav.append(link);
    });

    document.body.append(nav);
    document.body.classList.add("has-mobile-nav");
})();
