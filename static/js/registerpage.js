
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

/* Show / Hide Password with Eye Icon */

document.querySelectorAll(".eye-btn").forEach(button => {

    button.addEventListener("click", function () {

        const target = document.getElementById(
            this.dataset.target
        );

        const eyeIcon = this.querySelector("svg");

        if (target.type === "password") {

            // Show Password
            target.type = "text";

            this.setAttribute("aria-label", "Hide password");

            eyeIcon.innerHTML = `
                <path d="M3 3l18 18"/>
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                <path d="M9.9 5.2A10.5 10.5 0 0 1 12 5c6.4 0 10 7 10 7a14 14 0 0 1-3 3.8"/>
                <path d="M6.6 6.6C3.5 8.5 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"/>
            `;

        } else {

            // Hide Password
            target.type = "password";

            this.setAttribute("aria-label", "Show password");

            eyeIcon.innerHTML = `
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/>
                <circle cx="12" cy="12" r="3"/>
            `;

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

    // Empty Field Validation
    if (!name || !email || !phone || !password || !confirmPassword) {

        message.textContent = "Please fill in all fields.";
        return;

    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        message.textContent = "Enter a valid email address.";
        return;

    }

    // Phone Validation
    if (!/^\d{10}$/.test(phone)) {

        message.textContent = "Phone number must contain 10 digits.";
        return;

    }

    // Password Length Validation
    if (password.length < 8) {

        message.textContent =
            "Password must contain at least 8 characters.";

        return;

    }

    // Confirm Password Validation
    if (password !== confirmPassword) {

        message.textContent = "Passwords do not match.";
        return;

    }

    // Success Message
    message.style.color = "green";

    message.textContent =
        "Registration details validated successfully!";

});
