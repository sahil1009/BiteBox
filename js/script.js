function login(){
  event.preventDefault();
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let error = document.getElementById("error");

  if(email === "admin@123" && password === "123"){
    localStorage.setItem("user", email)
    localStorage.setItem("user-password", password)

    window.location.href ="index.html";
  } 
  else {
    error.innerText = "Invalid email or password";
  }
}

function togglePassword(){
  let passwordInput = document.getElementById("password");

  if(passwordInput.type === "password"){
    passwordInput.type = "text";
  }
  else{
    passwordInput.type = "password";
  }
}