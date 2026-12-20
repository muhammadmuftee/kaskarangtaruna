
// js/auth.js

const Auth = {

  isLoggedIn() {
    // Demo otomatis dianggap sudah login
    if (window.DEMO_MODE) return true;

    return localStorage.getItem("is_logged_in") === "true";
  },

  checkAuth() {
    const loginScreen = document.getElementById("login-screen");
    const sidebar = document.getElementById("sidebar");
    const content = document.getElementById("content");
    const demoBanner = document.getElementById("demo-banner");

    // Tampilkan pemberitahuan demo
    if (demoBanner) {
      demoBanner.hidden = !window.DEMO_MODE;
    }

    if (this.isLoggedIn()) {
      if (loginScreen) loginScreen.classList.add("hidden");
      if (sidebar) sidebar.classList.remove("hidden");
      if (content) content.classList.remove("hidden");

    } else {
      if (loginScreen) loginScreen.classList.remove("hidden");
      if (sidebar) sidebar.classList.add("hidden");
      if (content) content.classList.add("hidden");
    }
  },

  handleLogin(e) {
    e.preventDefault();

    const usernameInput = document.getElementById("login-username");
    const passwordInput = document.getElementById("login-password");

    const user = usernameInput ? usernameInput.value.trim() : "";
    const pass = passwordInput ? passwordInput.value.trim() : "";

    if (user === "admin" && pass === "123456") {
      localStorage.setItem("is_logged_in", "true");

      if (usernameInput) usernameInput.value = "";
      if (passwordInput) passwordInput.value = "";

      this.checkAuth();

      if (window.app) {
        window.app.navigate("dashboard");
      }

    } else {
      alert("Username atau Password salah!");
    }
  },

  handleLogout() {

    // Keluar dari demo tanpa menghapus sesi aplikasi normal
    if (window.DEMO_MODE) {
      if (confirm("Keluar dari mode demo?")) {
        window.location.href = window.location.pathname;
      }

      return;
    }

    if (confirm("Apakah Anda yakin ingin keluar dari aplikasi?")) {

      localStorage.removeItem("is_logged_in");

      const usernameInput = document.getElementById("login-username");
      const passwordInput = document.getElementById("login-password");

      if (usernameInput) usernameInput.value = "";
      if (passwordInput) passwordInput.value = "";

      this.checkAuth();
    }
  }

};

document.addEventListener("DOMContentLoaded", () => {

  window.Auth = Auth;

  const btnLogout = document.getElementById("btn-logout");

  if (btnLogout) {
    btnLogout.addEventListener("click", () => Auth.handleLogout());
  }

});
