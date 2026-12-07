/* SnapCart theme switcher (light / dark)
   - Loaded in <head> so the saved theme is applied before the page paints (no flash).
   - Choice is saved in localStorage; first visit follows the system preference. */
(function () {
    var KEY = "snapcart-theme";
    var root = document.documentElement;

    function savedTheme() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function initialTheme() {
        var saved = savedTheme();
        if (saved === "dark" || saved === "light") return saved;
        return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark" : "light";
    }

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        var btn = document.getElementById("theme-toggle");
        if (btn) {
            var toDark = theme === "light";
            btn.textContent = toDark ? "🌙" : "☀️";
            btn.setAttribute("aria-label", toDark ? "Switch to dark mode" : "Switch to light mode");
            btn.setAttribute("title", toDark ? "Switch to dark mode" : "Switch to light mode");
        }
    }

    // Apply immediately (script runs in <head>)
    applyTheme(initialTheme());

    document.addEventListener("DOMContentLoaded", function () {
        var btn = document.createElement("button");
        btn.id = "theme-toggle";
        btn.type = "button";
        btn.addEventListener("click", function () {
            var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            try { localStorage.setItem(KEY, next); } catch (e) { /* storage blocked: still switch for this visit */ }
            applyTheme(next);
        });
        document.body.appendChild(btn);
        applyTheme(root.getAttribute("data-theme"));
    });
})();
