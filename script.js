"use strict";

const menuButton = document.querySelector(".menu-toggle");
const closeButton = document.querySelector(".nav-close");
const navigation = document.getElementById("site-navigation");
const overlay = document.querySelector(".menu-overlay");

if (menuButton && closeButton && navigation && overlay) {
  /* Must match the CSS breakpoint (62rem) to keep layout and JS state in sync */
  const desktopBreakpoint = window.matchMedia("(min-width: 62rem)");
  const navLinks = navigation.querySelectorAll("a[href]");
  const focusableSelector = "a[href], button:not([disabled])";
  const isDesktop = () => desktopBreakpoint.matches;
  const isMenuOpen = () => document.body.classList.contains("nav-open");

  /* Desktop: nav is always visible, no inert/aria-hidden needed */
  function setDesktopState() {
    document.body.classList.remove("nav-open");
    menuButton.setAttribute("aria-expanded", "false");
    overlay.setAttribute("aria-hidden", "true");
    navigation.inert = false;
    navigation.removeAttribute("aria-hidden");
  }

  /* Mobile closed: inert + aria-hidden prevent focus/SR access to hidden drawer */
  function setMobileClosedState() {
    document.body.classList.remove("nav-open");
    menuButton.setAttribute("aria-expanded", "false");
    overlay.setAttribute("aria-hidden", "true");
    navigation.inert = true;
    navigation.setAttribute("aria-hidden", "true");
  }

  function openMenu() {
    if (isDesktop()) return;

    document.body.classList.add("nav-open");
    menuButton.setAttribute("aria-expanded", "true");
    overlay.setAttribute("aria-hidden", "false");
    navigation.inert = false;
    navigation.setAttribute("aria-hidden", "false");
    closeButton.focus(); /* Move focus into the drawer for keyboard users */
  }

  /* restoreFocus=false when closing via nav link click (user is navigating away) */
  function closeMenu({ restoreFocus = true } = {}) {
    if (isDesktop()) {
      setDesktopState();
      return;
    }

    setMobileClosedState();

    /* Always restore to menuButton — Safari doesn't focus buttons on click,
       so tracking document.activeElement can capture <body> instead */
    if (restoreFocus) {
      menuButton.focus();
    }
  }

  /* Trap Tab/Shift+Tab inside the open drawer (modal-like behavior) */
  function trapFocus(event) {
    const focusableElements = [
      ...navigation.querySelectorAll(focusableSelector),
    ];

    if (!focusableElements.length) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  function handleDocumentKeydown(event) {
    if (!isMenuOpen() || isDesktop()) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key === "Tab") {
      trapFocus(event);
    }
  }

  /* Sync nav state when viewport crosses the breakpoint (resize/rotation) */
  function syncNavigationToViewport(event) {
    if (event.matches) {
      setDesktopState();
    } else {
      setMobileClosedState();
    }
  }

  menuButton.addEventListener("click", openMenu);
  closeButton.addEventListener("click", () => closeMenu());
  overlay.addEventListener("click", () => closeMenu());

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!isDesktop()) {
        closeMenu({ restoreFocus: false });
      }
    });
  });

  document.addEventListener("keydown", handleDocumentKeydown);

  /* addEventListener("change") is modern; addListener is the legacy fallback */
  if (typeof desktopBreakpoint.addEventListener === "function") {
    desktopBreakpoint.addEventListener("change", syncNavigationToViewport);
  } else {
    desktopBreakpoint.addListener(syncNavigationToViewport);
  }

  /* Set correct initial state based on current viewport */
  syncNavigationToViewport(desktopBreakpoint);
}
