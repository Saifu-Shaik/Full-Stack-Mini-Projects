class Validator {
  constructor(form) {
    this.form = form;
  }

  validateName() {
    const name = document.getElementById("name2").value.trim();
    const error = document.getElementById("nameError2");
    if (name.length < 3) {
      error.textContent = "Name must be at least 3 characters long.";
      console.log("Name Error: Name too short");
      return false;
    }
    error.textContent = "";
    console.log("Name Validated: " + name);
    return true;
  }

  validateEmail() {
    const email = document.getElementById("email2").value.trim();
    const error = document.getElementById("emailError2");
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!pattern.test(email)) {
      error.textContent = "Please enter a valid email address.";
      console.log("Email Error: Invalid email");
      return false;
    }
    error.textContent = "";
    console.log("Email Validated: " + email);
    return true;
  }

  validatePassword() {
    const password = document.getElementById("password2").value.trim();
    const error = document.getElementById("passwordError2");
    if (password.length < 6) {
      error.textContent = "Password must be at least 6 characters long.";
      console.log("Password Error: Too short");
      return false;
    }
    error.textContent = "";
    console.log("Password Validated: " + password);
    return true;
  }

  validateForm() {
    const nameValid = this.validateName();
    const emailValid = this.validateEmail();
    const passwordValid = this.validatePassword();
    console.log(
      "Form Validation Result: " + (nameValid && emailValid && passwordValid)
    );
    return nameValid && emailValid && passwordValid;
  }
}

const form2 = document.getElementById("registrationForm2");
const validator2 = new Validator(form2);

form2.addEventListener("submit", function (e) {
  e.preventDefault();
  console.log("Form Submitted");
  if (validator2.validateForm()) {
    document.getElementById("successMessage2").textContent =
      "Registration Successful!";
    console.log("Registration Successful!");
    form2.reset();
  } else {
    document.getElementById("successMessage2").textContent = "";
    console.log("Validation failed, form not submitted");
  }
});
