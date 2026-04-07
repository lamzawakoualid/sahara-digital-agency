'use strict';



/**
 * add event on element
 */

const addEventOnElem = function (elem, type, callback) {
  if (!elem) return;

  if (typeof elem.length === "number" && !elem.addEventListener) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }

    return;
  }

  elem.addEventListener(type, callback);
}



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  if (!navbar || !overlay) return;
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
}

addEventOnElem(navToggler, "click", toggleNavbar);



/**
 * close navbar when click on any navbar links
 */

const navLinks = document.querySelectorAll("[data-nav-link]");

const closeNavbar = function () {
  if (!navbar || !overlay) return;
  navbar.classList.remove("active");
  overlay.classList.remove("active");
}

addEventOnElem(navLinks, "click", closeNavbar);



/**
 * header active when scroll down
 */

const header = document.querySelector("[data-header]");

const headerActive = function () {
  if (!header) return;
  window.scrollY > 100 ? header.classList.add("active")
    : header.classList.remove("active");
}

addEventOnElem(window, "scroll", headerActive);



/**
 * accordion toggle
 */

const accordionAction = document.querySelectorAll("[data-accordion-action]");

const toggleAccordion = function () { this.classList.toggle("active"); }

addEventOnElem(accordionAction, "click", toggleAccordion);


/**
 * footer helpers
 */

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const lang = document.documentElement.lang === "fr" ? "fr" : "ar";
    const formData = new FormData(contactForm);
    const name = (formData.get("name") || "").toString().trim();
    const phone = (formData.get("phone") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();
    const serviceField = contactForm.querySelector('[name="service"]');
    const service = serviceField?.selectedOptions?.[0]?.textContent?.trim() || "";

    const subject = lang === "fr"
      ? `Nouvelle demande de ${name || "client"}`
      : `طلب جديد من ${name || "عميل"}`;

    const bodyLines = lang === "fr"
      ? [
          `Nom: ${name}`,
          `Téléphone: ${phone || "-"}`,
          `Email: ${email}`,
          `Service demandé: ${service || "-"}`,
          "",
          "Message:",
          message
        ]
      : [
          `الاسم: ${name}`,
          `رقم الهاتف: ${phone || "-"}`,
          `البريد الإلكتروني: ${email}`,
          `الخدمة المطلوبة: ${service || "-"}`,
          "",
          "الرسالة:",
          message
        ];

    window.location.href = `mailto:info@saharadigital.ma?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
