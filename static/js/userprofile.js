
let editBtn = document.getElementById("editBtn");

editBtn.addEventListener("click", function () {

  let newName = prompt("Enter your name:");

  if (newName && newName.trim() !== "") {
    document.getElementById("name").innerText = newName;
    document.getElementById("fullName").innerText = newName;
  }

  let newEmail = prompt("Enter your email:");

  if (newEmail && newEmail.trim() !== "") {
    document.getElementById("email").innerText = "✉ " + newEmail;
    document.getElementById("fullEmail").innerText = newEmail;
  }

  let newPhone = prompt("Enter your phone number:");

  if (newPhone && newPhone.trim() !== "") {
    document.getElementById("phone").innerText = "☎ " + newPhone;
    document.getElementById("fullPhone").innerText = newPhone;
  }

  let newPlace = prompt("Enter your location:");

  if (newPlace && newPlace.trim() !== "") {
    document.getElementById("place").innerText = "📍 " + newPlace;
  }
});


let addressBtn = document.getElementById("addressBtn");

addressBtn.addEventListener("click", function () {

  let oldAddress = document.getElementById("address").innerText;
  let newAddress = prompt("Enter your address:", oldAddress);

  if (newAddress && newAddress.trim() !== "") {
    document.getElementById("address").innerText = newAddress;
  }
});
