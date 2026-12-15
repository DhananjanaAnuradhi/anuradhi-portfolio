
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const themeButton = document.getElementById("theme-toggle");
const themeIcon = themeButton.querySelector(".theme-icon");
const themePreference = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.documentElement.dataset.theme = theme;
    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeButton.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeIcon.textContent = isDark ? "☀" : "☾";
}

themeButton.addEventListener("click", function () {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);

    try {
        localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
        // The selected theme remains active for this page if storage is unavailable.
    }
});

themePreference.addEventListener("change", function (event) {
    try {
        if (localStorage.getItem("portfolio-theme")) {
            return;
        }
    } catch (error) {
        // Fall back to the current system preference.
    }

    applyTheme(event.matches ? "dark" : "light");
});

applyTheme(document.documentElement.dataset.theme || "light");

// Open and close the mobile navigation menu
menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuButton.textContent = isOpen ? "×" : "☰";
});

// Close the menu after selecting a section
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.textContent = "☰";
    });
});

// Automatically display the current year
document.getElementById("year").textContent =
    new Date().getFullYear();
