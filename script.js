
document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function () {
            navMenu.classList.toggle("active");

            const isExpanded = navMenu.classList.contains("active");
            hamburger.setAttribute("aria-expanded", isExpanded);
        });
    }

    // Close mobile menu after clicking a navigation link
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");

            if (hamburger) {
                hamburger.setAttribute("aria-expanded", "false");
            }
        });
    });

    // Screenshot popup elements
    const modal = document.getElementById("screenshotModal");
    const modalImage = document.getElementById("modalImage");
    const modalTitle = document.getElementById("modalTitle");
    const closeButton = document.getElementById("closeModal");
    const imageError = document.getElementById("imageError");

    // Open screenshot popup
    const screenshotButtons = document.querySelectorAll(".show-btn");

    screenshotButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const imagePath = button.getAttribute("data-image");
            const projectTitle = button.getAttribute("data-title");

            if (!modal || !modalImage) {
                console.error("Screenshot popup elements were not found.");
                return;
            }

            modalTitle.textContent = projectTitle;
            imageError.classList.remove("show");

            modalImage.style.display = "block";
            modalImage.src = imagePath;

            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";
        });
    });

    // Show a message if screenshot cannot be loaded
    if (modalImage) {
        modalImage.addEventListener("error", function () {
            modalImage.style.display = "none";
            imageError.classList.add("show");
        });

        modalImage.addEventListener("load", function () {
            imageError.classList.remove("show");
            modalImage.style.display = "block";
        });
    }

    // Close screenshot popup
    function closeScreenshot() {
        if (!modal) return;

        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");

        modalImage.src = "";
        document.body.style.overflow = "";
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeScreenshot);
    }

    // Close when clicking outside the screenshot
    if (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeScreenshot();
            }
        });
    }

    // Close popup using Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            closeScreenshot();
        }
    });

});
