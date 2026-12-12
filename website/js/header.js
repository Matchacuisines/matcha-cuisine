
/* Matcha Cuisine — reusable site header loader */

async function loadSiteHeader() {
  const mount = document.querySelector("[data-site-header]");

  if (!mount) return;

  try {
    const response = await fetch("/components/header.html", {
      headers: { Accept: "text/html" }
    });

    if (!response.ok) {
      throw new Error(`Header request failed: ${response.status}`);
    }

    mount.innerHTML = await response.text();

    const menuButton = mount.querySelector(".menu-toggle");
    const navigation = mount.querySelector("#primary-navigation");

    if (!menuButton || !navigation) return;

    menuButton.addEventListener("click", () => {
      const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.dataset.open = String(!isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.dataset.open = "false";
      }
    });
  } catch (error) {
    console.error("Unable to load the Matcha Cuisine header.", error);
    mount.textContent = "Matcha Cuisine";
  }
}

loadSiteHeader();
