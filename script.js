// Smooth scroll for nav links
// Navbar scroll + active link effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Active nav link highlight on click
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// Scroll animations
const elements = document.querySelectorAll('.animate-fade-in, .animate-up');

function checkVisibility() {
  const triggerBottom = window.innerHeight * 0.85;

  elements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);

// Add smooth navbar background change on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    nav.classList.add('shadow-sm');
  } else {
    nav.classList.remove('shadow-sm');
  }
});


// Fade-up animation when elements come into view
const element = document.querySelectorAll(".animate-fade-up");

function animateOnScroll() {
  element.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add("in-view");
    }
  });
}

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);


const iconElements = document.querySelectorAll(".icon-img.animate-icon");

function animateIcons() {
  iconElements.forEach(icon => {
    const position = icon.getBoundingClientRect().top;
    if(position < window.innerHeight - 100) {
      icon.style.animationPlayState = "running";
    }
  });
}

window.addEventListener("scroll", animateIcons);
window.addEventListener("load", animateIcons);
