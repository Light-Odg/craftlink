let currentRole = "artisan";

function showPage(id) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}

function setRole(role, btn) {
  currentRole = role;

  document.querySelectorAll(".role-tab").forEach((tab) => {
    tab.classList.remove("active");
  });

  btn.classList.add("active");

  const craftGroup = document.getElementById("craft-group");

  if (role === "customer") {
    craftGroup.style.display = "none";
  } else {
    craftGroup.style.display = "block";
  }
}

function doLogin() {
  const name = document.getElementById("inp-name").value.trim();
  const email = document.getElementById("inp-email").value.trim();
  const phone = document.getElementById("inp-phone").value.trim();

  if (!name || !email || !phone) {
    showToast("Please fill all fields");
    return;
  }

  if (currentRole === "artisan") {
    window.location.href = "Artisan dashboard.html";
    return;
  }

  window.location.href = "Customer dashboard.html";
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}
