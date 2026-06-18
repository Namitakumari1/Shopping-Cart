let fName = document.getElementById("fName");
let lName = document.getElementById("lName");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");
let error = document.getElementById("error");
let success = document.getElementById("success");

error.style.color = "red";

document.getElementById("signup").addEventListener("click", (e) => {
    if(fName.value == "" || lName.value == "" || email.value == "" || password.value == "" || confirmPassword.value == ""){
        error.textContent = "Please enter all required fields!!";
    }else if(password.value == confirmPassword.value){
        //signup
        let users = JSON.parse(localStorage.getItem('users') ?? "[]");
        let filteredUsers = users.filter((user) => user.email === email.value);

        if(filteredUsers.length > 0){
            error.textContent = "User already exists!!";
        }else{
            users.push({
                fName:fName.value,
                lName:lName.value,
                email:email.value,
                password:password.value,
                createdAt: new Date(),
            })

            localStorage.setItem("users", JSON.stringify(users));

            window.location.href = "./login.html";

            error.textContent = "";
            fName.value = "";
            lName.value = "";
            email.value = ""; 
            password.value = ""; 
            confirmPassword.value = "";

        }
    }else{
        error.textContent = "Please make sure, password and confrim password are equal!!";
    }
});