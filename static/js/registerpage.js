
/* =================================
   RENTOPEDIA REGISTER JAVASCRIPT
================================= */

const registerForm = document.getElementById("registerForm");

const phoneInput = document.getElementById("phone");
const message = document.getElementById("message");

/* Phone Number Validation */

phoneInput.addEventListener("input", function () {
    this.value = this.value
        .replace(/\D/g, "")
        .slice(0, 10);
});

/* Show / Hide Password */

document.querySelectorAll(".show-btn").forEach(button => {

    button.addEventListener("click", function () {

        const target = document.getElementById(
            this.dataset.target
        );

        if (target.type === "password") {
            target.type = "text";
            this.textContent = "Hide";
        } else {
            target.type = "password";
            this.textContent = "Show";
        }

    });

});

/* Register Form Validation */

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    message.style.color = "#b3261e";
    message.textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = phoneInput.value.trim();

    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (!name || !email || !phone || !password || !confirmPassword) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.textContent = "Enter a valid email address.";
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        message.textContent = "Phone number must contain 10 digits.";
        return;
    }

    if (password.length < 8) {
        message.textContent =
            "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Registration details validated successfully!";

});
