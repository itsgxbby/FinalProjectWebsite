const login = document.getElementById("loginLink");
const register = document.getElementById("registerLink");
const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn === "yes") {
    login.textContent = "Log Out";
    login.href = "index.html";
    login.addEventListener("click", function () {
        localStorage.removeItem("loggedIn");
    });
    register.remove();
}