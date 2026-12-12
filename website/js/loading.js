
/* Matcha Cuisine — Reusable Loading Helper */

(() => {
  "use strict";

  function showLoading(container, message = "Loading your matcha…") {
    if (typeof container === "string") {
      container = document.querySelector(container);
    }

    if (!container) {
      console.warn("Matcha loading: container not found.");
      return () => {};
    }

    const loading = document.createElement("div");
    loading.className = "matcha-loading";
    loading.setAttribute("role", "status");
    loading.setAttribute("aria-live", "polite");
    loading.setAttribute("aria-atomic", "true");

    const spinner = document.createElement("span");
    spinner.className = "matcha-loading__spinner";
    spinner.setAttribute("aria-hidden", "true");

    const text = document.createElement("p");
    text.className = "matcha-loading__message";
    text.textContent = message;

    loading.append(spinner, text);
    container.replaceChildren(loading);

    return function hideLoading() {
      if (loading.parentNode === container) {
        loading.remove();
      }
    };
  }

  window.MatchaLoading = Object.freeze({
    show: showLoading
  });
})();
