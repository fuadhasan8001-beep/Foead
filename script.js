/* =========================================================
   Fuad Hasan — Portfolio interactions
   ========================================================= */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "6283189578421";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  function setMenu(open) {
    if (!toggle || !mobileMenu) return;
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  }

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", function () {
      setMenu(!document.body.classList.contains("nav-open"));
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* ---------- Active navigation link ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-links a[href^="#"], .mobile-menu a[href^="#"]')
  );
  var sectionIds = ["about", "skills", "projects", "fhp", "contact"];
  var sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visibleSections = new Map();

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        if (visibleSections.size) {
          var current = sectionIds.filter(function (id) {
            return visibleSections.has(id);
          });
          if (current.length) setActive(current[0]);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- Contact form -> WhatsApp ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var fields = {
    name: {
      input: document.getElementById("contact-name"),
      error: document.getElementById("name-error"),
      validate: function (value) {
        if (!value.trim()) return "Nama wajib diisi.";
        if (value.trim().length < 2) return "Nama minimal 2 karakter.";
        return "";
      }
    },
    phone: {
      input: document.getElementById("contact-phone"),
      error: document.getElementById("phone-error"),
      validate: function (value) {
        var digits = value.replace(/\D/g, "");
        if (!digits) return "Nomor WhatsApp wajib diisi.";
        if (digits.length < 9 || digits.length > 15) return "Nomor WhatsApp tidak valid.";
        return "";
      }
    },
    category: {
      input: document.getElementById("contact-category"),
      error: document.getElementById("category-error"),
      validate: function (value) {
        if (!value) return "Pilih salah satu kategori.";
        return "";
      }
    },
    message: {
      input: document.getElementById("contact-message"),
      error: document.getElementById("message-error"),
      validate: function (value) {
        if (!value.trim()) return "Kebutuhan wajib dijelaskan.";
        if (value.trim().length < 10) return "Jelaskan kebutuhan minimal 10 karakter.";
        return "";
      }
    }
  };

  var statusEl = document.getElementById("form-status");

  function validateField(key) {
    var field = fields[key];
    var message = field.validate(field.input.value);
    field.error.textContent = message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
    return !message;
  }

  Object.keys(fields).forEach(function (key) {
    var field = fields[key];
    field.input.addEventListener("blur", function () {
      validateField(key);
    });
    field.input.addEventListener("input", function () {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(key);
      }
    });
    field.input.addEventListener("change", function () {
      if (field.input.tagName === "SELECT") validateField(key);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var firstInvalid = null;
    var valid = true;

    Object.keys(fields).forEach(function (key) {
      var ok = validateField(key);
      if (!ok && !firstInvalid) firstInvalid = fields[key].input;
      valid = valid && ok;
    });

    if (!valid) {
      if (statusEl) statusEl.textContent = "Periksa kembali data yang ditandai.";
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var categorySelect = fields.category.input;
    var categoryLabel =
      categorySelect.options[categorySelect.selectedIndex].textContent.trim();

    var message = [
      "Halo Fuad Hasan, saya " + fields.name.input.value.trim() + ".",
      "Kategori: " + categoryLabel,
      "Nomor WhatsApp: " + fields.phone.input.value.trim(),
      "",
      "Kebutuhan:",
      fields.message.input.value.trim()
    ].join("\n");

    var url =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    if (statusEl) {
      statusEl.textContent = "Membuka WhatsApp dengan pesan yang sudah disusun…";
    }

    window.open(url, "_blank", "noopener,noreferrer");
  });
})();
