
// Mobile Menu
function toggleMenu() {
  document.getElementById("navbar").classList.toggle("show");
}

// Dark / Light Theme
function toggleTheme() {
  document.body.classList.toggle("light");

  const icon = document.querySelector(".nav-icons button i");
  icon.classList.toggle("fa-moon");
  icon.classList.toggle("fa-sun");
}

// Active Navigation
document.querySelectorAll("#navbar a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector("#navbar .active")?.classList.remove("active");
    link.classList.add("active");
    document.getElementById("navbar").classList.remove("show");
  });
});

// Contact Form Demo
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message form is ready. Connect a backend to receive messages.");
  this.reset();
});
