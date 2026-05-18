// Burger menu
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

if (burger && navLinks) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Navbar scroll opacity
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(5,6,12,.98)';
  } else {
    navbar.style.background = 'rgba(8,10,18,.92)';
  }
});
