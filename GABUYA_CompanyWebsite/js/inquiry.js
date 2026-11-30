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

const inquiryForm = document.getElementById("inquiryForm");
const message = document.getElementById("message");
const counter = document.getElementById("counter");
const response = document.getElementById("inquiryMsg");

message.addEventListener("input", function() {

    counter.textContent = message.value.length + " / 200";

});

inquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const type = document.getElementById("type").value;
    const userMessage = message.value.trim();

    if (name === "" || email === "" || type === "" || userMessage === "") {

        response.textContent = "Please fill in all fields.";
        response.style.color = "red";

    }

    else if (!email.includes("@") || !email.includes(".")) {

        response.textContent = "Please enter a valid email address.";
        response.style.color = "red";

    }

    else {

        response.textContent = "Thank you, " + name + "! Your inquiry has been received.";
        response.style.color = "green";

        inquiryForm.reset();

        counter.textContent = "0 / 200";

    }

});