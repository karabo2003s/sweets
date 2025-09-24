// Initialize EmailJS
(function() {
  emailjs.init("w3YrnImUs9U0KxZjn"); // Replace with your EmailJS User ID
})();

// Handle Order Form Submission
document.addEventListener("DOMContentLoaded", function() {
  const orderForm = document.getElementById("orderForm");
  const formMessage = document.getElementById("formMessage");

  if(orderForm) {
    orderForm.addEventListener("submit", function(e) {
      e.preventDefault();

      emailjs.sendForm('service_h5t52jk', '_urzisds', this)
        .then(() => {
          formMessage.textContent = "✅ Order sent successfully!";
          formMessage.style.color = "green";
          orderForm.reset();
        }, (err) => {
          formMessage.textContent = "❌ Oops! Something went wrong.";
          formMessage.style.color = "red";
        });
    });
  }

  // Responsive Navbar Toggle (Optional)
  const nav = document.querySelector("nav");
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "☰ Menu";
  toggleBtn.classList.add("nav-toggle");
  nav.prepend(toggleBtn);

  toggleBtn.addEventListener("click", () => {
    nav.querySelector("ul").classList.toggle("nav-open");
  });
});

// Add hover animation to product cards dynamically
const cards = document.querySelectorAll(".card");
cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-5px)";
    card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
  });
});

// Optional: Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
      });
  });
});
