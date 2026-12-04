document.querySelectorAll("[data-local-form]").forEach((form) => {
  const status = form.querySelector(".form-status");
  const submitButton = form.querySelector(".form-submit");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.dataset.submitMessage) {
      status.textContent = form.dataset.submitMessage;
    }
  });

  submitButton.disabled = false;
});

const passwordToggle = document.querySelector(".password-toggle");
const passwordInput = document.getElementById("password");

if (passwordToggle && passwordInput) {
  const passwordIcon = passwordToggle.querySelector("i");

  passwordToggle.addEventListener("click", () => {
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";

    if (showPassword) {
      passwordIcon.classList.remove("fa-eye");
      passwordIcon.classList.add("fa-eye-slash")
    } else {
      passwordIcon.classList.remove("fa-eye-slash")
      passwordIcon.classList.add("fa-eye");
    }
  });
}
