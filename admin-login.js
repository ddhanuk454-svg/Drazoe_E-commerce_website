(() => {
    const form = document.querySelector("#admin-login-form");
    const message = document.querySelector("#admin-login-message");
    const password = form.elements.namedItem("password");
    const toggle = document.querySelector(".admin-password-toggle");

    if (window.DrazoeAdminAuth.isAuthenticated()) {
        window.location.replace("admin.html");
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const username = String(form.elements.namedItem("username").value).trim();

        try {
            if (!window.DrazoeAdminAuth.signIn(username, password.value)) {
                message.textContent = "Incorrect username or password. Please try again.";
                password.focus();
                return;
            }
            window.location.replace("admin.html");
        } catch (error) {
            message.textContent = error.message;
        }
    });

    toggle.addEventListener("click", () => {
        const showPassword = password.type === "password";
        password.type = showPassword ? "text" : "password";
        toggle.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
        toggle.setAttribute("aria-pressed", String(showPassword));
        toggle.querySelector("i").className = showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
    });
})();
