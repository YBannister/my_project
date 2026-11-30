function toggleMenu() {
    const menu = document.getElementById("mainNavigation");
    const button = document.querySelector("[data-menu-toggle]");

    if (!menu || !button) {
        return;
    }

    const isOpen = menu.classList.toggle("is-open");

    button.setAttribute("aria-expanded", String(isOpen));
}

document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("mainNavigation");
    const toggleButton = document.querySelector("[data-menu-toggle]");

    if (!menu) {
        return;
    }

    toggleButton?.addEventListener("click", toggleMenu);

    menu.querySelectorAll("a[href*='#']").forEach((link) => {
        link.addEventListener("click", () => {
            if (menu.classList.contains("is-open")) {
                toggleMenu();
            }
        });
    });
});

function filterProjects(category) {
    const projects = document.querySelectorAll(".project-card");
    const filterButtons = document.querySelectorAll(".filter-button");

    projects.forEach((project) => {
        const matchesCategory =
            category === "all" || project.dataset.category === category;

        project.hidden = !matchesCategory;
    });

    filterButtons.forEach((button) => {
        const isActive = button.getAttribute("onclick") === `filterProjects('${category}')`;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

function openLightbox(image) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");

    if (!lightbox || !lightboxImage) {
        return;
    }

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");

    document.getElementById("lightbox-close")?.focus();
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");

    if (!lightbox || !lightboxImage) {
        return;
    }

    lightbox.hidden = true;
    lightboxImage.src = "";
    lightboxImage.alt = "";

    document.body.classList.remove("lightbox-open");
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lightbox-image]").forEach((image) => {
        image.addEventListener("click", () => {
            openLightbox(image);
        });

        image.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(image);
            }
        });
    });

    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);

    document.getElementById("lightbox")?.addEventListener("click", (event) => {
        if (event.target.id === "lightbox") {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contact-form");

    if (!contactForm) {
        console.warn("[Contact] Form was not found.");
        return;
    }

    const successMessage = document.getElementById("form-success");

    if (!successMessage) {
        console.error("[Contact] Success message element is missing.");
        return;
    }

    const fields = ["name", "email", "message"]
        .map((id) => document.getElementById(id));

    const missingField = fields.find((field) => !field);

    if (missingField) {
        console.error("[Contact] One or more validation fields are missing.");
        return;
    }

    console.debug("[Contact] Validation initialized.");

    function validateField(field) {
        const errorElement = document.getElementById(`${field.id}-error`);

        if (!errorElement) {
            console.error(`[Contact] Error element is missing for "${field.id}".`);
            return false;
        }

        const value = field.value.trim();
        let message = "";

        if (value === "") {
            message = `${field.labels?.[0]?.textContent.replace(":", "") ?? field.name} is required.`;
        } else if (field.type === "email" && field.validity.typeMismatch) {
            message = "Enter a valid email address containing '@'.";
        }

        field.setCustomValidity(message);
        field.setAttribute("aria-invalid", String(Boolean(message)));

        errorElement.textContent = message;
        errorElement.hidden = !message;

        console.debug(`[Contact] ${field.id}:`, {
            valid: message === "",
            message
        });

        return message === "";
    }

    fields.forEach((field) => {
        field.addEventListener("input", () => {
            successMessage.hidden = true;
            validateField(field);
        });
        field.addEventListener("blur", () => validateField(field));
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const isValid = fields.every((field) => validateField(field));

        console.debug("[Contact] Submit validation:", { isValid });

        if (!isValid) {
            fields
                .find((field) => field.getAttribute("aria-invalid") === "true")
                ?.focus();
            return;
        }

        successMessage.textContent =
            "Your message passed validation, but this demo form is not connected to a delivery service.";
        successMessage.hidden = false;
    });
});

