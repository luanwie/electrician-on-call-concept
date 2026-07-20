const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

function setMenu(open) {
  navToggle?.setAttribute("aria-expanded", String(open));
  nav?.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

navToggle?.addEventListener("click", () => {
  setMenu(navToggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navToggle?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    navToggle.focus();
  }
});

nav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

const prototypeForm = document.querySelector("[data-prototype-form]");
prototypeForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = prototypeForm.querySelector(".form-status");

  if (!prototypeForm.checkValidity()) {
    prototypeForm.reportValidity();
    if (status) status.textContent = "Review the required fields. Nothing has been sent.";
    return;
  }

  if (status) {
    status.textContent = "Demo complete. This prototype did not send or store your information.";
  }
});
