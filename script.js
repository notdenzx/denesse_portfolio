const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
const navbar = document.querySelector(".navbar");
const navbarCollapse = document.querySelector(".navbar-collapse");
const certificateModal = document.querySelector("#certificateModal");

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

certificateModal.addEventListener("show.bs.modal", event => {
    const button = event.relatedTarget;
    document.querySelector("#certificateModalLabel").textContent = button.dataset.certificateTitle;
    document.querySelector("#certificateModalLabelText").textContent = `${button.dataset.certificateLabel} preview`;
});

updateNavigation();