
// Password Show / Hide

const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const eyeIcon = document.getElementById("eyeIcon");

showPassword.addEventListener("click", function () {

    if (password.type === "password") {

        // Show Password
        password.type = "text";

        showPassword.setAttribute("aria-label", "Hide password");

        eyeIcon.innerHTML = `
            <path d="M3 3l18 18"/>
            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
            <path d="M9.9 5.2A10.5 10.5 0 0 1 12 5c6.4 0 10 7 10 7a14 14 0 0 1-3 3.8"/>
            <path d="M6.6 6.6C3.5 8.5 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"/>
        `;

    } else {

        // Hide Password
        password.type = "password";

        showPassword.setAttribute("aria-label", "Show password");

        eyeIcon.innerHTML = `
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/>
            <circle cx="12" cy="12" r="3"/>
        `;

    }

});
