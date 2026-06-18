let currUser = JSON.parse(localStorage.getItem("currUser"));

if (!currUser) {
  window.location.href = "../login.html";
}

let fName = document.getElementById("fName");
let lName = document.getElementById("lName");
let email = document.getElementById("email");

fName.value = currUser.fName;
lName.value = currUser.lName;
email.value = currUser.email;

document.getElementById("saveInfo").addEventListener("click", () => {

  currUser.fName = fName.value;
  currUser.lName = lName.value;

  localStorage.setItem("currUser", JSON.stringify(currUser));

  let users = JSON.parse(localStorage.getItem("users")) || [];

  users = users.map(user => {
    if(user.email === currUser.email){
      return currUser;
    }
    return user;
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Profile Updated");
});


// CHANGE PASSWORD CODE 

document.getElementById("changePassword").addEventListener("click", () => {

  let oldPassword =
    document.getElementById("oldPassword").value;

  let newPassword =
    document.getElementById("newPassword").value;

  let confirmPassword =
    document.getElementById("confirmPassword").value;

  if(oldPassword !== currUser.password){
    alert("Old Password Incorrect");
    return;
  }

  if(newPassword !== confirmPassword){
    alert("Passwords do not match");
    return;
  }

  currUser.password = newPassword;

  localStorage.setItem("currUser",
    JSON.stringify(currUser)
  );

  let users = JSON.parse(localStorage.getItem("users")) || [];

  users = users.map(user => {
    if(user.email === currUser.email){
      return currUser;
    }
    return user;
  });

  localStorage.setItem("users",
    JSON.stringify(users)
  );

  alert("Password Updated");
});



// LOGOUT CODE HERE

document.getElementById("logout")
.addEventListener("click", () => {

  localStorage.removeItem("currUser");

  window.location.href = "../login.html";
});