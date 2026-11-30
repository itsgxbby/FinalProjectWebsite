const loginForm = document.getElementById("loginForm");
const loginMsg  = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email    = loginForm.elements["email"].value.trim().toLowerCase();
  const password = loginForm.elements["password"].value;
  const users    = JSON.parse(localStorage.getItem("users")) || [];

  if (email === "" || password === "") {
    loginMsg.textContent = "Please enter your email and password.";
    return;
  }

  const found = users.find(function (u) {
    return u.email === email && u.password === password;
  });

  loginMsg.textContent = found
    ? "Welcome back, " + found.name + "!"
    : "Incorrect email or password.";

    if (found) {
      localStorage.setItem("loggedIn", "yes");
      setTimeout(function () {
        window.location.href = "index.html";
        }, 1500);
    }
});