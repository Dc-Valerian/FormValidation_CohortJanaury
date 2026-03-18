const form = document.getElementById("myForm");
const fullname = document.getElementById("fullnamme");
const email = document.getElementById("email");
const password = document.getElementById("password");
const errorDiv = document.getElementById("error");
const successDiv = document.getElementById("success");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  validateForm();
});

function validateForm() {
  errorDiv.innerHTML = "";
  successDiv.innerHTML = "";

  let messages = [];

  if (fullname.value.trim() === "") {
    messages.push("Full Name is required");
    fullname.classList.add("error");
  } else {
    fullname.classList.remove("error");
    fullname.classList.add("success");
  }

  if (password.value.length < 8) {
    messages.push("Password Must be at least 8 characters");
    password.classList.add("error");
  } else {
    password.classList.remove("error");
    password.classList.add("success");
  }

  if (messages.length > 0) {
    errorDiv.innerHTML = messages.join("<br>");
  } else {
    localStorage.setItem("fullname", fullname.value);
    localStorage.setItem("email", email.value);

    window.location.href = "dashboard.html";
  }
}
