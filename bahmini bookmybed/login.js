import { supabaseClient } from "./supabaseClient.js";

document.addEventListener("DOMContentLoaded", () => {
  console.log("Login/Register Page Loaded");

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const registerCard = document.getElementById("registerCard");
  const showRegister = document.getElementById("showRegister");
  const showLogin = document.getElementById("showLogin");

  // Toggle between login and register
  showRegister.addEventListener("click", e => {
    e.preventDefault();
    loginForm.parentElement.classList.add("hidden");
    registerCard.classList.remove("hidden");
  });
  showLogin.addEventListener("click", e => {
    e.preventDefault();
    registerCard.classList.add("hidden");
    loginForm.parentElement.classList.remove("hidden");
  });

  // Handle login
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      alert("⚠️ Login failed. Please check your credentials.");
    } else {
      alert("✔️ Login successful. Redirecting...");
      window.location.href = "hospitals.html";
    }
  });

  // Handle registration
registerForm.addEventListener("submit", async e => {
  e.preventDefault();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password
  });

  console.log("Signup response:", { data, error }); // <-- see exact reason

  if (error) {
    alert("⚠️ Registration failed: " + error.message);
  } else {
    alert("✔️ Registration successful. Check your email for confirmation.");
    registerCard.classList.add("hidden");
    loginForm.parentElement.classList.remove("hidden");
  }
});
});
