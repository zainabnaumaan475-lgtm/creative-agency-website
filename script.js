document.addEventListener("DOMContentLoaded", function () {

    // Smooth Scroll
    const scrollBtn = document.getElementById("scrollBtn");
    const services = document.getElementById("services");

    scrollBtn.addEventListener("click", function () {
        services.scrollIntoView({
            behavior: "smooth"
        });
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

    // Scroll Animation
    const boxes = document.querySelectorAll(".service-box");

    window.addEventListener("scroll", function () {

        const trigger = window.innerHeight * 0.85;

        boxes.forEach(function(box) {

            const top = box.getBoundingClientRect().top;

            if (top < trigger) {
                box.style.opacity = "1";
                box.style.transform = "translateY(0)";
            }

        });

    });

});
