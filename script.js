
// ==========================================
// PROFESSIONAL DEVELOPER PORTFOLIO
// ==========================================

"use strict";

console.log("Welcome to Abdulkhadarjilani's Portfolio!");


// ==========================================
// ACCESSIBILITY PREFERENCES
// ==========================================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

const mobileScreen = window.matchMedia(
    "(max-width: 768px)"
);


// ==========================================
// AUTOMATIC FOOTER YEAR
// ==========================================

document.querySelectorAll("footer p").forEach(paragraph => {

    paragraph.textContent = paragraph.textContent.replace(
        /©\s*\d{4}/,
        `© ${new Date().getFullYear()}`
    );

});


// ==========================================
// DARK AND LIGHT MODE
// ==========================================

const themeToggle = document.getElementById("theme-toggle");

function updateThemeIcon() {

    const isDark = document.body.classList.contains("dark-mode");

    if (themeToggle) {

        themeToggle.textContent = isDark ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeToggle.title = isDark
            ? "Switch to Light Mode"
            : "Switch to Dark Mode";

    }

    const themeColor = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (themeColor) {

        themeColor.setAttribute(
            "content",
            isDark ? "#0f172a" : "#f8fafc"
        );

    }

}


// Load Saved Theme

let savedTheme = null;

try {

    savedTheme = localStorage.getItem("portfolio-theme");

} catch (error) {

    console.warn("Theme storage is unavailable.");

}

document.body.classList.remove("light-mode");

document.body.classList.toggle(
    "dark-mode",
    savedTheme === "dark"
);

updateThemeIcon();


// Change Theme

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains(
            "dark-mode"
        );

        try {

            localStorage.setItem(
                "portfolio-theme",
                isDark ? "dark" : "light"
            );

        } catch (error) {

            console.warn("Unable to save theme preference.");

        }

        updateThemeIcon();

    });

}


// ==========================================
// MOBILE HAMBURGER MENU
// ==========================================

const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.getElementById("nav-menu");

const navbar = document.querySelector("nav");


function openMenu() {

    if (!menuToggle || !navMenu || !mobileScreen.matches) {
        return;
    }

    navMenu.classList.add("open");

    menuToggle.setAttribute("aria-expanded", "true");

    menuToggle.setAttribute(
        "aria-label",
        "Close navigation menu"
    );

}


function closeMenu() {

    if (!menuToggle || !navMenu) {
        return;
    }

    navMenu.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

}


function toggleMenu() {

    const isOpen = menuToggle.getAttribute(
        "aria-expanded"
    ) === "true";

    if (isOpen) {

        closeMenu();

    } else {

        openMenu();

    }

}


if (menuToggle && navMenu) {

    // Enable hamburger button

    menuToggle.hidden = false;

    closeMenu();

    menuToggle.addEventListener("click", toggleMenu);


    // Close menu after clicking a navigation link

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Close menu when clicking outside navbar

    document.addEventListener("click", event => {

        if (navbar && !navbar.contains(event.target)) {

            closeMenu();

        }

    });


    // Close menu using Escape key

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {

            closeMenu();

            menuToggle.focus();

        }

    });


    // Reset menu when screen size changes

    mobileScreen.addEventListener("change", closeMenu);

}


// ==========================================
// SMOOTH SCROLLING
// ==========================================

const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
);

internalLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") {

            event.preventDefault();

            return;

        }

        const target = document.getElementById(
            targetId.substring(1)
        );

        if (!target) {
            return;
        }

        event.preventDefault();

        closeMenu();

        target.scrollIntoView({

            behavior: reducedMotion.matches
                ? "instant"
                : "smooth",

            block: "start"

        });

        history.replaceState(null, "", targetId);

    });

});


// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const revealSections = document.querySelectorAll(
    "#about, #skills, #projects, #contact"
);

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    revealSections.forEach(section => {

        section.classList.add("reveal");

        revealObserver.observe(section);

    });

}


// ==========================================
// PROFESSIONAL TYPING ANIMATION
// ==========================================

const typingText = document.getElementById("typing-text");

const roles = [

    "Full Stack Developer",

    "Frontend Developer",

    "Python Developer",

    "Web Developer"

];

let roleIndex = 0;

let charIndex = 0;

let isDeleting = false;


function typeEffect() {

    if (!typingText) {
        return;
    }

    if (reducedMotion.matches) {

        typingText.textContent = roles[0];

        return;

    }

    const currentRole = roles[roleIndex];

    typingText.textContent = currentRole.substring(
        0,
        charIndex
    );

    const typingSpeed = isDeleting ? 45 : 90;


    // Pause after completing a role

    if (
        !isDeleting &&
        charIndex === currentRole.length
    ) {

        isDeleting = true;

        setTimeout(typeEffect, 1800);

        return;

    }


    // Move to next developer role

    if (isDeleting && charIndex === 0) {

        isDeleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        setTimeout(typeEffect, 350);

        return;

    }

    charIndex += isDeleting ? -1 : 1;

    setTimeout(typeEffect, typingSpeed);

}


if (typingText) {

    if (reducedMotion.matches) {

        typingText.textContent = roles[0];

    } else {

        typeEffect();

    }

}


// ==========================================
// ACTIVE NAVBAR HIGHLIGHTING
// ==========================================

const navLinks = document.querySelectorAll(
    'nav ul li a[href^="#"]'
);

const pageSections = document.querySelectorAll(
    "section[id]"
);


function updateActiveNav() {

    let currentSection = "home";

    const navbarHeight = navbar
        ? navbar.offsetHeight
        : 0;

    const scrollPosition =
        window.scrollY + navbarHeight + 100;

    pageSections.forEach(section => {

        if (scrollPosition >= section.offsetTop) {

            currentSection = section.id;

        }

    });


    // Highlight Contact at bottom of page

    if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {

        currentSection = "contact";

    }


    navLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") ===
            `#${currentSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTop = document.getElementById("back-to-top");


function updateBackToTop() {

    if (!backToTop) {
        return;
    }

    backToTop.classList.toggle(
        "show",
        window.scrollY > 300
    );

}


if (backToTop) {

    backToTop.addEventListener("click", () => {

        closeMenu();

        window.scrollTo({

            top: 0,

            behavior: reducedMotion.matches
                ? "instant"
                : "smooth"

        });

        history.replaceState(null, "", "#home");

    });

}


// ==========================================
// OPTIMIZED SCROLL EVENTS
// ==========================================

let scrollTicking = false;

window.addEventListener(

    "scroll",

    () => {

        if (!scrollTicking) {

            window.requestAnimationFrame(() => {

                updateActiveNav();

                updateBackToTop();

                scrollTicking = false;

            });

            scrollTicking = true;

        }

    },

    {
        passive: true
    }

);


// ==========================================
// INITIAL PAGE SETUP
// ==========================================

updateActiveNav();

updateBackToTop();

window.addEventListener("resize", updateActiveNav);

window.addEventListener("load", () => {

    updateActiveNav();

    updateBackToTop();

    console.log("Portfolio loaded successfully!");

});
