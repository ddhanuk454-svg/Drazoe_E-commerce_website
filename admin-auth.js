(() => {
    const sessionKey = "drazoe-admin-session";
    const demoUsername = "admin";
    const demoPassword = "abc123";

    const isAuthenticated = () => {
        try {
            return sessionStorage.getItem(sessionKey) === "authenticated";
        } catch (error) {
            console.error("Could not read the admin session.", error);
            return false;
        }
    };

    const signIn = (username, password) => {
        if (username !== demoUsername || password !== demoPassword) return false;

        try {
            sessionStorage.setItem(sessionKey, "authenticated");
            return true;
        } catch (error) {
            console.error("Could not save the admin session.", error);
            throw new Error("Browser session storage is unavailable. Enable storage and try again.");
        }
    };

    const signOut = () => {
        try {
            sessionStorage.removeItem(sessionKey);
            return true;
        } catch (error) {
            console.error("Could not clear the admin session.", error);
            return false;
        }
    };

    window.DrazoeAdminAuth = { isAuthenticated, signIn, signOut };

    if (document.documentElement.dataset.adminProtected === "true" && !isAuthenticated()) {
        document.documentElement.style.visibility = "hidden";
        window.location.replace("admin-login.html");
    }
})();
