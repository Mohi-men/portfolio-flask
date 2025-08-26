const toggleButton = document.getElementById("theme-toggle");
const body = document.body;

// If no preference is stored, default to dark mode
if (!localStorage.getItem("theme")) {
    localStorage.setItem("theme", "dark");
}

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
} else {
    body.classList.remove("dark-mode");
}

toggleButton.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});
