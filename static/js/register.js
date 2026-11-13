document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();

  let phone = document.getElementById("phone").value;
  let pass = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

 
  if(phone.length !== 10 || isNaN(phone)){
    document.getElementById("phoneError").style.display = "block";
    return;
  } else {
    document.getElementById("phoneError").style.display = "none";
  }

  
  if(pass !== confirm){
    document.getElementById("passError").style.display = "block";
    return;
  } else {
    document.getElementById("passError").style.display = "none";
  }

  alert("Account Created Successfully! 🎉");
 
});