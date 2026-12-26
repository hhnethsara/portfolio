/* =====================================================================
   HHNV Induwara — Portfolio behaviour (plain JavaScript, no libraries)
   - sticky header border, mobile menu, active menu item
   - scroll reveal animations, back-to-top button
   - gallery filter + photo lightbox
   - contact form validation -> opens the visitor's email app
   ===================================================================== */
(function () {
  "use strict";

  /* ---- Settings you may want to change ---- */
  var CONTACT_EMAIL = "nethsara926@gmail.com";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- Links that are not set up yet ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[aria-disabled="true"]');
    if (a) e.preventDefault();
  });

  /* ---------- Header border on scroll ---------- */
  var header = $("header");
  function onHeaderScroll() {
    var scrolled = window.scrollY > 8;
    header.classList.toggle("border-border/60", scrolled);
    header.classList.toggle("border-transparent", !scrolled);
  }
  onHeaderScroll();
  window.addEventListener("scroll", onHeaderScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('button[aria-controls="mobile-menu"]');
  var menu = $("#mobile-menu");
  var ICON_MENU = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
  var ICON_CLOSE = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  if (menuBtn && menu) ICON_MENU = menuBtn.innerHTML || ICON_MENU;

  function setMenu(open) {
    if (!menuBtn || !menu) return;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.innerHTML = open ? ICON_CLOSE : ICON_MENU;
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () { setMenu(menu.hidden); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  /* ---------- Active menu item ---------- */
  var desktopLinks = $$('nav[aria-label="Primary"] ul a');
  var mobileLinks = $$("#mobile-menu a");
  var ids = desktopLinks.map(function (a) { return a.getAttribute("href").slice(1); });

  function setActive(id) {
    desktopLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("text-brand-red", on);
      a.classList.toggle("text-muted-foreground", !on);
      a.classList.toggle("hover:text-foreground", !on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      var bar = a.querySelector("span");
      if (bar) { bar.classList.toggle("scale-x-100", on); bar.classList.toggle("scale-x-0", !on); }
    });
    mobileLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("text-brand-red", on);
      a.classList.toggle("text-muted-foreground", !on);
      a.classList.toggle("hover:text-foreground", !on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      var dot = a.querySelector("span");
      if (on && !dot) {
        dot = document.createElement("span");
        dot.setAttribute("aria-hidden", "true");
        dot.className = "size-1.5 rounded-full bg-brand-red";
        a.appendChild(dot);
      } else if (!on && dot) {
        dot.remove();
      }
    });
  }
  if ("IntersectionObserver" in window && ids.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      var hits = entries.filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
      if (hits[0]) setActive(hits[0].target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) sectionObserver.observe(el); });
  }
  setActive(ids[0]);

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.setAttribute("data-visible", "true"); revealObserver.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.setAttribute("data-visible", "true"); });
  }

  /* ---------- Back to top ---------- */
  var backToTop = $('a[aria-label="Back to top"]');
  function onBackToTop() {
    if (!backToTop) return;
    var show = window.scrollY > 700;
    ["opacity-100"].forEach(function (c) { backToTop.classList.toggle(c, show); });
    ["pointer-events-none", "translate-y-3", "opacity-0"].forEach(function (c) { backToTop.classList.toggle(c, !show); });
    backToTop.setAttribute("tabindex", show ? "0" : "-1");
    backToTop.setAttribute("aria-hidden", String(!show));
  }
  onBackToTop();
  window.addEventListener("scroll", onBackToTop, { passive: true });

  /* ---------- Gallery filter ---------- */
  var gallery = $("#gallery");
  if (gallery) {
    var filterBtns = $$('[role="group"] button', gallery);
    var items = $$("li[data-category]", gallery);
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.textContent.trim();
        filterBtns.forEach(function (b) {
          var on = b === btn;
          b.setAttribute("aria-pressed", String(on));
          ["border-brand-red", "text-brand-red"].forEach(function (c) { b.classList.toggle(c, on); });
          ["border-border", "text-muted-foreground", "hover:border-foreground", "hover:text-foreground"].forEach(function (c) { b.classList.toggle(c, !on); });
        });
        items.forEach(function (li) {
          var show = f === "All" || li.getAttribute("data-category") === f;
          li.hidden = !show;
          if (show) li.setAttribute("data-visible", "true");
        });
      });
    });

    /* Lightbox: opens for any gallery card that contains a real <img> */
    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.innerHTML = '<button type="button" class="lightbox__close" aria-label="Close photo">&times;</button>' +
      '<img alt="" /><div class="lightbox__meta"><div class="lightbox__title"></div><div class="lightbox__cat"></div></div>';
    document.body.appendChild(dialog);
    dialog.querySelector(".lightbox__close").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });

    items.forEach(function (li) {
      var img = li.querySelector("img");
      if (!img) return;
      var card = li.firstElementChild;
      card.classList.add("gallery-photo");
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      var caption = li.querySelector("figcaption > span:last-child");
      var open = function () {
        var big = dialog.querySelector("img");
        big.src = img.currentSrc || img.src;
        big.alt = img.alt;
        dialog.querySelector(".lightbox__title").textContent = caption ? caption.textContent : "";
        dialog.querySelector(".lightbox__cat").textContent = li.getAttribute("data-category");
        if (dialog.showModal) dialog.showModal(); else dialog.setAttribute("open", "");
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }

  /* ---------- Toast messages ---------- */
  var toastRegion = document.createElement("div");
  toastRegion.className = "toast-region";
  toastRegion.setAttribute("aria-live", "polite");
  document.body.appendChild(toastRegion);
  function toast(msg, type) {
    var t = document.createElement("div");
    t.className = "toast toast--" + (type || "success");
    t.textContent = msg;
    toastRegion.appendChild(t);
    requestAnimationFrame(function () { t.setAttribute("data-show", "true"); });
    setTimeout(function () { t.removeAttribute("data-show"); setTimeout(function () { t.remove(); }, 300); }, 3500);
  }

  /* ---------- Contact form ---------- */
  var form = $('form[aria-label="Contact form"]');
  if (form) {
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var rules = {
      name: function (v) { return v.length < 2 ? "Please enter your name" : v.length > 100 ? "Name must be under 100 characters" : ""; },
      email: function (v) { return !EMAIL_RE.test(v) ? "Please enter a valid email address" : v.length > 255 ? "Please enter a valid email address" : ""; },
      message: function (v) { return v.length < 10 ? "Message should be at least 10 characters" : v.length > 1000 ? "Message must be under 1000 characters" : ""; }
    };
    function showError(field, msg) {
      var input = form.elements[field];
      var id = field + "-error";
      var p = document.getElementById(id);
      if (msg) {
        if (!p) {
          p = document.createElement("p");
          p.id = id;
          p.className = "text-sm text-brand-red";
          input.insertAdjacentElement("afterend", p);
        }
        p.textContent = msg;
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", id);
      } else {
        if (p) p.remove();
        input.setAttribute("aria-invalid", "false");
        input.removeAttribute("aria-describedby");
      }
    }
    var submitted = false;
    function validate() {
      var ok = true, first = null;
      Object.keys(rules).forEach(function (f) {
        var msg = rules[f](form.elements[f].value.trim());
        showError(f, msg);
        if (msg) { ok = false; if (!first) first = form.elements[f]; }
      });
      if (first) first.focus();
      return ok;
    }
    Object.keys(rules).forEach(function (f) {
      form.elements[f].addEventListener("input", function () {
        if (submitted) showError(f, rules[f](form.elements[f].value.trim()));
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      submitted = true;
      if (!validate()) return;
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var body = message + "\n\n\u2014 " + name + " (" + email + ")";
      window.location.href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent("Portfolio message from " + name) +
        "&body=" + encodeURIComponent(body);
      toast("Opening your email app\u2026", "success");
      form.reset();
      submitted = false;
    });
  }
})();
