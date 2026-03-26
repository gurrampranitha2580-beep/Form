// Get list element
let list = document.getElementById("userList");

// 🔥 1. LOAD SAVED USERS FIRST (localStorage)
let savedUsers = JSON.parse(localStorage.getItem("myUsers")) || [];

savedUsers.forEach(user => {
  let li = document.createElement("li");
  li.innerText = user.name + " - " + user.email;
  list.appendChild(li);
});


// 🔥 2. FETCH API USERS
fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => response.json())
  .then(data => {
    data.forEach(user => {
      let li = document.createElement("li");
      li.innerText = user.name + " - " + user.email;
      list.appendChild(li);
    });
  });


// 🔥 3. FORM SUBMIT FUNCTION
function submitForm() {

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let error = document.getElementById("error");

  if (name === "" || email === "") {
    error.innerText = "Please fill all fields";
    return;
  }

  error.innerText = "";

  // Add to UI
  let li = document.createElement("li");
  li.innerText = name + " - " + email;
  list.appendChild(li);

  // 🔥 SAVE TO LOCAL STORAGE
  let users = JSON.parse(localStorage.getItem("myUsers")) || [];

  users.push({ name: name, email: email });

  localStorage.setItem("myUsers", JSON.stringify(users));

  alert("User added & saved!");

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
}