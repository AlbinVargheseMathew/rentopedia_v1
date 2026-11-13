const form = document.getElementById("settingsForm");
const saveMessage = document.getElementById("saveMessage");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const profile = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        dob: document.getElementById("dob").value,
        gender: document.querySelector('input[name="gender"]:checked')?.value || "",
        address: document.getElementById("address").value.trim(),
        country: document.getElementById("country").value,
        postal: document.getElementById("postal").value.trim()
    };

    try {
        localStorage.setItem("rentopediaProfile", JSON.stringify(profile));
        saveMessage.textContent = "Changes saved on this browser!";
    } catch {
        saveMessage.textContent = "Could not save changes in this browser.";
    }
});

try {
    const saved = JSON.parse(localStorage.getItem("rentopediaProfile") || "null");

    if (saved) {
        for (const key of ["fullName", "email", "phone", "dob", "address", "country", "postal"]) {
            const field = document.getElementById(key);
            if (field && saved[key] !== undefined) field.value = saved[key];
        }

        if (saved.gender) {
            const gender = document.querySelector(
                `input[name="gender"][value="${saved.gender}"]`
            );
            if (gender) gender.checked = true;
        }
    }
} catch {
    // Continue if saved browser data cannot be read.
}

const profileInput = document.getElementById("profileInput");
const profilePreview = document.getElementById("profilePreview");
const defaultPicture = profilePreview.src;

document.getElementById("chooseImage").addEventListener("click", function () {
    profileInput.click();
});

profileInput.addEventListener("change", function () {
    const file = profileInput.files[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/gif"].includes(file.type)) {
        alert("Please choose a JPG, PNG, or GIF image.");
        profileInput.value = "";
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Image size must be 2MB or less.");
        profileInput.value = "";
        return;
    }

    profilePreview.src = URL.createObjectURL(file);
});

document.getElementById("removeImage").addEventListener("click", function () {
    profileInput.value = "";
    profilePreview.src = defaultPicture;
});

document.getElementById("passwordForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const password = document.getElementById("newPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    const message = document.getElementById("passwordMessage");

    if (password !== confirm) {
        message.style.color = "#c62828";
        message.textContent = "Passwords do not match.";
        return;
    }

    message.style.color = "#16824a";
    message.textContent = "Password fields validated. Connect a backend to securely change your password.";
    this.reset();
});

document.getElementById("deleteAccount").addEventListener("click", function () {
    alert("Account deletion needs a backend connection. No account was deleted.");
});