
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");

// Show / Hide Password

showPassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        showPassword.textContent = "Hide";
    } else {
        password.type = "password";
        showPassword.textContent = "Show";
    }
});

// Login Form

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const passwordValue = password.value;

    if (!email || !passwordValue) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    message.style.color = "green";
    message.textContent = "Login form submitted successfully!";
});
