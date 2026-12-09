const root = document.documentElement;
const themeButtons = document.querySelectorAll(".theme-toggle");
const contactDialog = document.querySelector(".contact-dialog");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");

function readSavedTheme() {
  try {
    return localStorage.getItem("vasif-theme");
  } catch {
    return null;
  }
}

function setTheme(theme, save = true) {
  const isDark = theme === "dark";
  root.dataset.theme = isDark ? "dark" : "light";
  themeButtons.forEach((button) => {
    button.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    button.setAttribute("aria-pressed", String(isDark));
  });

  if (save) {
    try {
      localStorage.setItem("vasif-theme", isDark ? "dark" : "light");
    } catch {
      // The selected theme remains active for the current page view.
    }
  }
}

setTheme(readSavedTheme() || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), false);

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

document.querySelectorAll("[data-contact-open]").forEach((button) => {
  button.addEventListener("click", () => {
    if (typeof contactDialog.showModal === "function") {
      contactDialog.showModal();
      contactDialog.querySelector("input")?.focus();
    }
  });
});

document.querySelectorAll("[data-contact-close]").forEach((button) => {
  button.addEventListener("click", () => contactDialog.close());
});

contactDialog?.addEventListener("click", (event) => {
  if (event.target === contactDialog) {
    contactDialog.close();
  }
});

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const payload = Object.fromEntries(new FormData(contactForm).entries());
  payload._subject = "Portfolio contact";
  formStatus.textContent = "Sending…";
  formStatus.dataset.kind = "";
  submitButton.disabled = true;

  try {
    const response = await fetch("https://formsubmit.co/ajax/instavasif1902@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();

    if (!response.ok || result.success !== "true") {
      throw new Error(result.message || "The message could not be sent.");
    }

    contactForm.reset();
    formStatus.textContent = "Message sent. Thanks for getting in touch.";
    formStatus.dataset.kind = "success";
  } catch (error) {
    formStatus.textContent = error instanceof Error ? error.message : "The message could not be sent. Please try again.";
    formStatus.dataset.kind = "error";
  } finally {
    submitButton.disabled = false;
  }
});
