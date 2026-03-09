// Parallax Effect
const layers = document.querySelectorAll('.layer');
document.addEventListener('mousemove', e => {
  layers.forEach((layer, i) => {
    const speed = (i + 1) * 0.02;
    const x = (window.innerWidth / 2 - e.pageX) * speed;
    const y = (window.innerHeight / 2 - e.pageY) * speed;
    layer.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// Typed.js Animation
new Typed("#typed", {
  strings: [
    "a Data Analyst.",
    "a Storyteller with Data.",
    "an Insight Explorer.",
  ],
  typeSpeed: 60,
  backSpeed: 30,
  backDelay: 1500,
  loop: true,
  smartBackspace: true,
  showCursor: true,
  cursorChar: "|",
});

// Navigation Handling
const navLinks = document.querySelectorAll('.nav-links ul li a');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((link) => link.classList.remove('active'));
    link.classList.add('active');
  });
});

// Hamburger Menu
const hamburger = document.querySelector('.hamburger-menu');
const nav = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  nav.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Progress Bars Animation (Fixed)
window.addEventListener('scroll', function() {
  const progressBars = document.querySelectorAll('.progress-bar');
  progressBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.8) {
      bar.style.setProperty('--progress', bar.dataset.progress + '%');
    }
  });
});

// Read More Functionality
function toggleDescription(element) {
  const description = element.parentElement;
  description.classList.toggle('expanded');
  element.textContent = description.classList.contains('expanded') ? 'Show Less' : 'Read More';
}