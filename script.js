const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
const navbar = document.querySelector(".navbar");
const navbarCollapse = document.querySelector(".navbar-collapse");
const certificateModal = document.querySelector("#certificateModal");
const certificateModalFrame = document.querySelector("#certificateModalFrame");
const certificateModalPlaceholder = document.querySelector("#certificateModalPlaceholder");
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = themeToggle.querySelector("i");

const setTheme = theme => {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    themeIcon.className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
};

setTheme(localStorage.getItem("portfolio-theme") || "light");

themeToggle.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const updateNavigation = () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 220) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

};

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    updateNavigation();
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
        }
    });
});

if (certificateModal) {
    certificateModal.addEventListener("show.bs.modal", event => {
        const button = event.relatedTarget;
        document.querySelector("#certificateModalLabel").textContent = button.dataset.certificateTitle;
        document.querySelector("#certificateModalLabelText").textContent = `${button.dataset.certificateLabel} preview`;
        const certificateUrl = button.dataset.certificateUrl;
        certificateModalFrame.hidden = !certificateUrl;
        certificateModalPlaceholder.hidden = Boolean(certificateUrl);
        certificateModalFrame.src = certificateUrl || "";
    });

    certificateModal.addEventListener("hidden.bs.modal", () => {
        certificateModalFrame.src = "";
        certificateModalFrame.hidden = true;
        certificateModalPlaceholder.hidden = false;
    });
}

updateNavigation();