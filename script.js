/* ==========================================
   LANGUAGE SYSTEM (in-memory, no persistence)
   Switches between Swahili (default) and English
   ========================================== */
const languageButton = document.getElementById("languageBtn");
let currentLanguage = "sw";

/**
 * Change page language by updating text content from data attributes
 * @param {string} language - "en" for English or "sw" for Swahili
 */
function changeLanguage(language){
  const elements = document.querySelectorAll("[data-en][data-sw]");
  elements.forEach((element) => {
    // Update text based on selected language
    element.textContent = language === "en" ? element.getAttribute("data-en") : element.getAttribute("data-sw");
  });
  // Update button text to show opposite language
  languageButton.textContent = language === "en" ? "SW" : "EN";
  // Set HTML lang attribute for accessibility
  document.documentElement.lang = language;
  currentLanguage = language;
}

// Toggle language on button click
languageButton.addEventListener("click", () => {
  changeLanguage(currentLanguage === "sw" ? "en" : "sw");
});

// Initialize with default language
changeLanguage(currentLanguage);

/* ==========================================
   DARK / LIGHT MODE TOGGLE (in-memory, no persistence)
   ========================================== */
const themeButton = document.getElementById("themeBtn");
let currentTheme = "dark";

/**
 * Toggle between dark and light theme
 * Adds/removes 'light' class on body element
 */
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")){
    currentTheme = "light";
    themeButton.textContent = "☀"; // Sun icon for light mode
  } else {
    currentTheme = "dark";
    themeButton.textContent = "☾"; // Moon icon for dark mode
  }
});

/* ==========================================
   MOBILE MENU TOGGLE
   ========================================== */
const menuButton = document.getElementById("menuBtn");
const navigation = document.getElementById("navLinks");

/**
 * Open/close mobile navigation menu
 */
menuButton.addEventListener("click", () => {
  navigation.classList.toggle("active");
});

/**
 * Close mobile menu when a nav link is clicked
 * Allows users to navigate without manually closing menu
 */
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navigation.classList.remove("active"));
});

/* ==========================================
   FOOTER YEAR (Dynamic)
   ========================================== */
document.getElementById("year").textContent = new Date().getFullYear();

/* ==========================================
   SCROLL REVEAL ANIMATION
   Uses Intersection Observer to animate elements when they come into view
   ========================================== */
const animatedElements = document.querySelectorAll(".section, .project-card, .skill-card, .timeline-item");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    // Add 'show' class when element is visible in viewport
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.12 }); // Trigger when 12% of element is visible

/**
 * Add reveal animation to all animated elements
 */
animatedElements.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

/* ==========================================
   ACTIVE NAVIGATION HIGHLIGHT ON SCROLL
   ========================================== */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

/**
 * Update active nav link based on current scroll position
 * Highlights which section user is currently viewing
 */
window.addEventListener("scroll", () => {
  let currentSection = "";
  
  // Find which section is currently in view
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150; // Account for fixed header
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight){
      currentSection = section.getAttribute("id");
    }
  });
  
  // Update active state on navigation links
  navItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection){
      link.classList.add("active");
    }
  });
});
