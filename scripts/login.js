
let signupBtn = document.getElementById('signupBtn');

if (signupBtn) {
  signupBtn.onclick = function () {
    let username = document.getElementById('username').value;
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;
    let confirm = document.getElementById('confirm').value;
    let msg = document.getElementById('signupMessage');

    if (!username || !email || !password || !confirm) {
      msg.innerText = "Please fill all fields.";
      msg.style.color = "red";
      return;
    }

    if (password !== confirm) {
      msg.innerText = "Passwords do not match.";
      msg.style.color = "red";
      return;
    }

    if (localStorage.getItem(username)) {
      msg.innerText = "Username already exists.";
      msg.style.color = "red";
      return;
    }

    let user = {
      email: email,
      password: password
    };

    localStorage.setItem(username, JSON.stringify(user));
    msg.innerText = "Signup successful!";
    msg.style.color = "green";
  }
}

// Login
let loginBtn = document.getElementById('loginBtn');
if (loginBtn) {
  loginBtn.onclick = function () {
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    let msg = document.getElementById('loginMessage');

    let user = localStorage.getItem(username);

    if (!user) {
      msg.innerText = "User not found.";
      msg.style.color = "red";
      return;
    }

    user = JSON.parse(user);

    if (user.password === password) {
      msg.innerText = "Login successful!";
      msg.style.color = "green";
    } else {
      msg.innerText = "Incorrect password.";
      msg.style.color = "red";
    }
  }
}