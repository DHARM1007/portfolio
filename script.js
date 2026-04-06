// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', function(e) {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx - 6 + 'px';
  cursor.style.top = my - 6 + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx - 18 + 'px';
  follower.style.top = fy - 18 + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();


// ===== TYPING EFFECT =====
const words = ['Frontend Developer', 'Web Designer', 'Problem Solver', 'Freelancer'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed');

function type() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    // Type forward
    charIndex++;
    typedEl.textContent = currentWord.slice(0, charIndex);

    if (charIndex === currentWord.length) {
      // Word complete — wait then delete
      isDeleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    // Delete backward
    charIndex--;
    typedEl.textContent = currentWord.slice(0, charIndex);

    if (charIndex === 0) {
      // Word deleted — go to next word
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(type, isDeleting ? 60 : 100);
}

type();


// ===== SCROLL REVEAL ANIMATION =====
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      // Show the element
      entry.target.classList.add('visible');

      // Animate skill bars if inside this element
      entry.target.querySelectorAll('.skill-bar').forEach(function(bar) {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.15 });

reveals.forEach(function(el) {
  observer.observe(el);
});


// ===== CONTACT FORM =====
function sendMsg() {
  alert('Message sent! I will get back to you soon. 🚀');
}
