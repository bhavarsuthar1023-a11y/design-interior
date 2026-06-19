// Mobile Navigation Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

// Create overlay element for mobile menu
const overlay = document.createElement('div');
overlay.classList.add('nav-overlay');
document.body.appendChild(overlay);

function openMenu() {
  navLinks.classList.add('nav-active');
  overlay.classList.add('active');
  mobileMenuBtn.innerHTML = '&#10005;';
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navLinks.classList.remove('nav-active');
  overlay.classList.remove('active');
  mobileMenuBtn.innerHTML = '&#9776;';
  document.body.style.overflow = '';
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    if (navLinks.classList.contains('nav-active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

// Close menu when clicking overlay
overlay.addEventListener('click', closeMenu);

// Close menu when clicking a nav link (not dropdown trigger)
navLinks.querySelectorAll('a:not(.dropbtn)').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 1024) {
      closeMenu();
    }
  });
});

// Mobile Dropdown Toggle
const dropdownBtns = document.querySelectorAll('.dropbtn');

dropdownBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
      e.preventDefault();
      const dropdownContent = btn.nextElementSibling;
      dropdownContent.classList.toggle('mobile-open');
      // Toggle arrow direction
      if (dropdownContent.classList.contains('mobile-open')) {
        btn.textContent = 'Pages ▴';
      } else {
        btn.textContent = 'Pages ▾';
      }
    }
  });
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  const elementVisible = 100;

  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// Active Link highlighting
const currentPath = window.location.pathname;
const links = document.querySelectorAll('.nav-links a');

links.forEach(link => {
  const linkPath = link.getAttribute('href');
  if (linkPath && linkPath !== '#' && (currentPath.endsWith(linkPath) || (currentPath.endsWith('/') && linkPath === 'index.html'))) {
    link.classList.add('active');
  }
});
// Hero Image Slider
const heroImg = document.querySelector('.hero-bg');
const heroImages = ['assets/images/hero1.png', 'assets/images/hero2.png'];
let heroIndex = 0;
function rotateHero() {
  heroIndex = (heroIndex + 1) % heroImages.length;
  heroImg.src = heroImages[heroIndex];
}
setInterval(rotateHero, 5000); // change every 5 seconds
// About Preview Image Slider
const aboutImg = document.querySelector('.about-preview-img');
const aboutImages = ['assets/images/e1.png', 'assets/images/e2.png', 'assets/images/e3.png', 'assets/images/e4.png'];
let aboutIndex = 0;
function rotateAbout() {
  aboutIndex = (aboutIndex + 1) % aboutImages.length;
  aboutImg.src = aboutImages[aboutIndex];
}
setInterval(rotateAbout, 5000); // change every 5 seconds
