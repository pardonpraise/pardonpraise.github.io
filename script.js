const toggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggle.textContent = theme === "light" ? "Dark mode" : "Light mode";
    localStorage.setItem("theme", theme);
}

// Use the saved choice if there is one, otherwise start dark
setTheme(localStorage.getItem("theme") || "dark");

toggle.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    setTheme(current === "light" ? "dark" : "light");
});