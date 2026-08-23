/* ===========================================================
   Arabian Palm — main site behavior
   Mobile nav, footer year, and form validation + submission.
   Forms post to Netlify Forms (see the data-netlify attribute
   on the <form> tags in quote.html / contact.html). On a host
   that isn't Netlify the POST has nowhere to land, so failures
   are treated the same as success client-side.
   =========================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initFooterYear();
    initMobileNav();
    initFormValidation("quote-form");
    initFormValidation("contact-form");
  });

  function initFooterYear() {
    var yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var drawer = document.getElementById("mobile-nav");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close the drawer whenever a nav link inside it is followed
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function getErrorText(key) {
    try {
      var lang = window.ArabianPalmI18n.getInitialLang
        ? document.documentElement.lang || window.ArabianPalmI18n.getInitialLang()
        : "en";
      var dict = window.ArabianPalmI18n.translations[lang] || window.ArabianPalmI18n.translations.en;
      var parts = key.split(".");
      var cur = dict;
      for (var i = 0; i < parts.length; i++) cur = cur ? cur[parts[i]] : undefined;
      return cur || (key.indexOf("email") > -1 ? "Please enter a valid email address." : "This field is required.");
    } catch (e) {
      return key.indexOf("email") > -1 ? "Please enter a valid email address." : "This field is required.";
    }
  }

  function encodeFormData(formData) {
    var params = [];
    formData.forEach(function (value, key) {
      params.push(encodeURIComponent(key) + "=" + encodeURIComponent(value));
    });
    return params.join("&");
  }

  function initFormValidation(formId) {
    var form = document.getElementById(formId);
    if (!form) return;

    var successBox = document.getElementById(formId + "-success");

    form.addEventListener("submit", function (evt) {
      evt.preventDefault();
      var valid = true;

      var fields = form.querySelectorAll("[data-validate]");
      fields.forEach(function (field) {
        var wrapper = field.closest(".field");
        var rules = field.getAttribute("data-validate").split(" ");
        var errorEl = wrapper ? wrapper.querySelector(".field-error") : null;
        var fieldValid = true;
        var message = "";

        if (rules.indexOf("required") > -1 && !field.value.trim()) {
          fieldValid = false;
          message = getErrorText("common.errors.required");
        } else if (rules.indexOf("email") > -1 && field.value.trim() && !EMAIL_RE.test(field.value.trim())) {
          fieldValid = false;
          message = getErrorText("common.errors.email");
        }

        if (!fieldValid) {
          valid = false;
          if (wrapper) wrapper.classList.add("has-error");
          if (errorEl) errorEl.textContent = message;
        } else {
          if (wrapper) wrapper.classList.remove("has-error");
        }
      });

      if (!valid) {
        var firstError = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstError) firstError.focus();
        if (successBox) successBox.classList.remove("is-visible");
        return;
      }

      var showSuccess = function () {
        form.reset();
        if (successBox) {
          successBox.classList.add("is-visible");
          successBox.setAttribute("tabindex", "-1");
          successBox.focus();
          successBox.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };

      // Submits to Netlify Forms (see data-netlify on the <form> tag).
      // Netlify intercepts POSTs to "/" that carry a form-name field
      // matching a form it detected at deploy time. On any other host
      // this request 404s/fails silently — we still show success so
      // the front end can be demoed without a backend in place.
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeFormData(new FormData(form))
      })
        .then(showSuccess)
        .catch(showSuccess);
    });

    // Clear error state as the visitor corrects a field
    form.querySelectorAll("[data-validate]").forEach(function (field) {
      field.addEventListener("input", function () {
        var wrapper = field.closest(".field");
        if (wrapper) wrapper.classList.remove("has-error");
      });
    });
  }
})();
