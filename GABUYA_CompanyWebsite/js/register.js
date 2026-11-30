const form = document.getElementById("registerForm");
const msg  = document.createElement("p");
msg.id = "message";
msg.className = "message";
form.appendChild(msg);

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const user = {
    name:     form.elements["name"].value.trim(),
    email:    form.elements["email"].value.trim().toLowerCase(),
    password: form.elements["password"].value
  };
  const confirm = form.elements["confirm"].value;

  if (!user.name || !user.email || !user.password) {
    msg.textContent = "Please complete all fields.";
    return;
  }
  if (!user.email.includes("@") || !user.email.includes(".")) {
    msg.textContent = "Please enter a valid email address.";
    return;
  }
  if (user.password.length < 8) {
    msg.textContent = "Password must be at least 8 characters.";
    return;
  }
  if (user.password !== confirm) {
    msg.textContent = "Passwords do not match.";
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(function (u) { return u.email === user.email; })) {
    msg.textContent = "That email is already registered.";
    return;
  }

  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  msg.textContent = "Registration successful! You may now log in.";
  form.reset();
});