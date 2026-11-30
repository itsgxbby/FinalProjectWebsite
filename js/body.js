const login = document.getElementById("loginLink");
const register = document.getElementById("registerLink");
const newmsg = document.getElementById("newmsg");
const loggedIn = localStorage.getItem("loggedIn");

if (loggedIn === "yes") {
    login.textContent = "Log Out";
    login.href = "index.html";
    login.addEventListener("click", function () {
        localStorage.removeItem("loggedIn");
    });
    register.remove();
    newmsg.remove();
}

const services = document.querySelectorAll(".services");

services.forEach(function (card) {
    card.addEventListener("click", function () {
        alert("Unavailable at the moment.");
    });
});