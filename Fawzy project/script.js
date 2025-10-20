// Typing Effect
const words = ["AI Student", "Cybersecurity Enthusiast", "Web Developer"];
let wIndex = 0, cIndex = 0;
const typingEl = document.getElementById("typing");

function typeLoop() {
  if (!typingEl) return;
  const current = words[wIndex];
  if (cIndex <= current.length) {
    typingEl.textContent = current.slice(0, cIndex);
    cIndex++;
    setTimeout(typeLoop, 100);
  } else {
    setTimeout(eraseLoop, 1000);
  }
}
function eraseLoop() {
  if (!typingEl) return;
  const current = words[wIndex];
  if (cIndex >= 0) {
    typingEl.textContent = current.slice(0, cIndex);
    cIndex--;
    setTimeout(eraseLoop, 50);
  } else {
    wIndex = (wIndex + 1) % words.length;
    setTimeout(typeLoop, 300);
  }
}
document.addEventListener("DOMContentLoaded", typeLoop);

// Scroll Animation (Reveal)
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const revealTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 150;
    if (revealTop < windowHeight - revealPoint) {
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
}
window.addEventListener('scroll', revealOnScroll);

// Back to Top Button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
