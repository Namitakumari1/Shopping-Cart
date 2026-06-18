let email = document.getElementById("email");
let password = document.getElementById("password");
let login = document.getElementById("login");

function generateToken() {
  return (
    Math.random().toString(36).substring(2) +
    Date.now().toString(36)
  );
}

login.addEventListener("click", () => {

    if(email.value === "" || password.value === ""){
        alert("Please enter email and password");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users") ?? "[]");

    let obj = users.find(
        (user) => user.email === email.value
    );

    if(!obj){
        alert("User not found. Please Signup.");
        window.location.href = "./index.html";
        return;
    }

    if(obj.password !== password.value){
        alert("Incorrect Password");
        return;
    }

    localStorage.setItem("currUser", JSON.stringify({...obj, token: generateToken()}));

    window.location.href = "./profile/index.html";
});