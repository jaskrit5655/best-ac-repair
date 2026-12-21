const form = document.querySelector("#service-form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(form).get("name").trim();
  status.textContent = `Thanks${name ? `, ${name}` : ""}. Your service request is ready for follow-up.`;
  form.reset();
});
