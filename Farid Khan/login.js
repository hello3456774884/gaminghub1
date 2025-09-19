document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("⚠ Please fill in all fields!");
    return;
  }

  // Example check (Replace with backend/PHP + MySQL later)
  if (username === "admin" && password === "1234") {
    alert("✅ Login Successful! Welcome " + username);
    window.location.href = "main.html"; // redirect to homepage
  } else {
    alert("❌ Invalid username or password");
  }
});


