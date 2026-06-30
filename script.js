const fullname = document.getElementById("fullname");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmpassword = document.getElementById("confirmpassword");
const errorElement = document.getElementById("error");
const form = document.getElementById("form");
const input = document.getElementById("phone");

form.addEventListener("submit", (e) => {
  let messages = [];
  const fullnameVal = fullname.value.trim();
  const usernameVal = username.value.trim();
  const emailVal = email.value.trim();
  const passwordVal = password.value;
  const confirmpasswordVal = confirmpassword.value;

  if (fullnameVal === "") {
    messages.push("Full name is required");
  }
  if (usernameVal === "") {
    messages.push("Username is required");
  }
  if (passwordVal.length < 8) {
    messages.push("Password must be at least 8 characters");
  }
  if (passwordVal.length > 20) {
    messages.push("Password must be less than 20 characters");
  }
  if (passwordVal !== confirmpasswordVal) {
    messages.push("Passwords do not match");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailVal)) {
    messages.push("Please enter a valid email address");
  }

  if (messages.length > 0) {
    e.preventDefault();
    errorElement.innerText = messages.join(", ");
  }

alert('Registration Successful')
form.submit();
});

const iti = window.intlTelInput(input, {
  initialCountry: "ng",
  separateDialCode: true,
});

function log(msg) {
  console.log(msg);
}
