const submitButton = document.querySelector(".form-submit");

if (submitButton) {
  submitButton.addEventListener("click", function (event) {
    event.preventDefault();
  });
}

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
