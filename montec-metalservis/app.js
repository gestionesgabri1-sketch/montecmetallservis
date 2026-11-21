(() => {
  const choiceKey = "montec-cookie-consent";
  const cookiePanel = document.querySelector("#cookie-panel");
  const privacyModal = document.querySelector("#privacy-modal");
  const focusable = "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";
  let lastFocused;

  function setDialog(dialog, open) {
    if (open) {
      lastFocused = document.activeElement;
      dialog.hidden = false;
      document.body.style.overflow = "hidden";
      dialog.querySelector(focusable)?.focus();
    } else {
      dialog.hidden = true;
      if (cookiePanel.hidden && privacyModal.hidden) document.body.style.overflow = "";
      lastFocused?.focus();
    }
  }

  function saveChoice(choice) {
    localStorage.setItem(choiceKey, choice);
    setDialog(cookiePanel, false);
  }

  if (!localStorage.getItem(choiceKey)) setDialog(cookiePanel, true);
  document.querySelectorAll("[data-cookie-choice]").forEach((button) => button.addEventListener("click", () => saveChoice(button.dataset.cookieChoice)));
  document.querySelectorAll("[data-open-cookies]").forEach((button) => button.addEventListener("click", () => setDialog(cookiePanel, true)));
  document.querySelectorAll("[data-open-privacy]").forEach((button) => button.addEventListener("click", () => setDialog(privacyModal, true)));
  document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", () => setDialog(privacyModal, false)));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!privacyModal.hidden) setDialog(privacyModal, false);
    else if (!cookiePanel.hidden) setDialog(cookiePanel, false);
  });
})();
