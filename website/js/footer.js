
/* Matcha Cuisine — reusable site footer loader */

async function loadSiteFooter() {
  const mount = document.querySelector("[data-site-footer]");

  if (!mount) return;

  try {
    const response = await fetch("/components/footer.html", {
      headers: { Accept: "text/html" }
    });

    if (!response.ok) {
      throw new Error(`Footer request failed: ${response.status}`);
    }

    mount.innerHTML = await response.text();

    const year = mount.querySelector("[data-footer-year]");
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  } catch (error) {
    console.error("Unable to load the Matcha Cuisine footer.", error);
    mount.textContent = "Matcha Cuisine · A little cloud of matcha magic.";
  }
}

loadSiteFooter();
