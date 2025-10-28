document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const yearSpan = document.getElementById('year');

  // Update copyright year
  yearSpan.textContent = new Date().getFullYear();

  // Toggle menu
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
});
