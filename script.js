/* ========================================
   THEME
======================================== */
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector(".theme-icon");

function setTheme(theme) {
    const dark = theme === "dark";

    document.documentElement.dataset.theme = dark ? "dark" : "light";

    if (themeIcon) {
        themeIcon.textContent = dark ? "☀" : "☾";
    }

    if (themeToggle) {
        const label = dark ? "Switch to light mode" : "Switch to dark mode";

        themeToggle.setAttribute("aria-label", label);
        themeToggle.setAttribute("title", label);
    }

    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
}

setTheme(localStorage.getItem("portfolio-theme") || "light");

themeToggle?.addEventListener("click", () => {
    setTheme(
        document.documentElement.dataset.theme === "dark"
            ? "light"
            : "dark"
    );
});

/* ========================================
   NAVIGATION
======================================== */
const navbar = document.querySelector("#navbar");
const navMenu = document.querySelector("#primaryNav");
const menuToggle = document.querySelector("#menuToggle");

const navLinks = [...document.querySelectorAll(".nav-link")];
const pageSections = [...document.querySelectorAll("main > section[id]")];

function closeMenu() {
    navMenu?.classList.remove("is-open");

    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
}

menuToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});

function updateNavigation() {
    navbar?.classList.toggle("scrolled", window.scrollY > 20);

    let activeId = "home";
    const marker = window.scrollY + 180;

    pageSections.forEach(section => {
        if (marker >= section.offsetTop) {
            activeId = section.id;
        }
    });

    navLinks.forEach(link => {
        const active = link.getAttribute("href") === `#${activeId}`;

        link.classList.toggle("active", active);
    });
}

window.addEventListener("scroll", updateNavigation, { passive: true });

window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
        closeMenu();
    }
});

updateNavigation();

/* ========================================
   ACCESSIBLE OVERLAYS / DIALOGS
======================================== */
let lastFocusedElement = null;

function openOverlay(element) {
    if (!element) return;

    lastFocusedElement = document.activeElement;

    element.classList.add("is-open");
    element.setAttribute("aria-hidden", "false");

    document.body.classList.add("lock-scroll");

    const focusTarget = element.querySelector("button, a, iframe");

    focusTarget?.focus();
}

function closeOverlay(element) {
    if (!element) return;

    element.classList.remove("is-open");
    element.setAttribute("aria-hidden", "true");

    if (
        !document.querySelector(
            ".modal-backdrop.is-open, .skills-overlay.is-open"
        )
    ) {
        document.body.classList.remove("lock-scroll");
    }

    lastFocusedElement?.focus?.();
}

/* Skills overlay */
const skillsOverlay = document.querySelector("#skillsOverlay");

document.querySelector("#openSkills")?.addEventListener("click", () => {
    openOverlay(skillsOverlay);
});

document.querySelector("#closeSkills")?.addEventListener("click", () => {
    closeOverlay(skillsOverlay);
});

skillsOverlay?.addEventListener("click", event => {
    if (event.target === skillsOverlay) {
        closeOverlay(skillsOverlay);
    }
});

/* Project modals */
document.querySelectorAll("[data-open-modal]").forEach(button => {
    button.addEventListener("click", () => {
        const modal = document.getElementById(button.dataset.openModal);

        openOverlay(modal);
    });
});

document.querySelectorAll("[data-close-modal]").forEach(button => {
    button.addEventListener("click", () => {
        closeOverlay(button.closest(".modal-backdrop"));
    });
});

document.querySelectorAll(".modal-backdrop").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeOverlay(modal);
        }
    });
});

/* ========================================
   CERTIFICATE PREVIEW
======================================== */
const certificateFrame = document.querySelector("#certificateModalFrame");

const certificatePlaceholder = document.querySelector(
    "#certificateModalPlaceholder"
);

const certificateTitle = document.querySelector("#certificateModalTitle");

document.querySelectorAll("[data-certificate-url]").forEach(button => {
    button.addEventListener("click", () => {
        if (certificateTitle) {
            certificateTitle.textContent =
                button.dataset.certificateTitle || "Certificate";
        }

        const url = button.dataset.certificateUrl;

        if (certificateFrame) {
            certificateFrame.src = url || "";
            certificateFrame.hidden = !url;
        }

        if (certificatePlaceholder) {
            certificatePlaceholder.hidden = Boolean(url);

            certificatePlaceholder.textContent =
                `${button.dataset.certificateLabel || "Certificate"} preview`;
        }

        openOverlay(document.querySelector("#certificateModal"));
    });
});

/* ========================================
   CLOSE ALL OVERLAYS
======================================== */
function closeAllOverlays() {
    document.querySelectorAll(
        ".modal-backdrop.is-open, .skills-overlay.is-open"
    ).forEach(closeOverlay);
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeAllOverlays();
    }
});

/* Clear PDF iframe after certificate dialog closes */
const certificateModal = document.querySelector("#certificateModal");

certificateModal?.addEventListener("transitionend", () => {
    if (!certificateModal.classList.contains("is-open") && certificateFrame) {
        certificateFrame.src = "";
        certificateFrame.hidden = true;

        if (certificatePlaceholder) {
            certificatePlaceholder.hidden = false;
        }
    }
});