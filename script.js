const toggleButtons = document.querySelectorAll(".toggle-btn");
const priceElements = document.querySelectorAll(".price");
const noteElements = document.querySelectorAll(".billing-note");

function updateBilling(billingMode) {
  toggleButtons.forEach((btn) => {
    const isActive = btn.dataset.billing === billingMode;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  priceElements.forEach((priceEl) => {
    const amountEl = priceEl.querySelector(".amount");
    amountEl.textContent = priceEl.dataset[billingMode];
  });

  noteElements.forEach((noteEl) => {
    noteEl.textContent = noteEl.dataset[billingMode];
  });
}

toggleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    updateBilling(btn.dataset.billing);
  });
});