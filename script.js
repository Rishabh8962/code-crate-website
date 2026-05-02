const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

// Custom Cursor
const cursor = document.createElement('div');
cursor.className = 'cursor';
document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function updateCursor() {
  const dx = mouseX - cursorX;
  const dy = mouseY - cursorY;

  cursorX += dx * 0.15;
  cursorY += dy * 0.15;

  cursor.style.left = `${cursorX - 10}px`;
  cursor.style.top = `${cursorY - 10}px`;

  requestAnimationFrame(updateCursor);
}
updateCursor();

// Cursor hover effects
document.addEventListener('mouseenter', (e) => {
  if (e.target.matches('a, button, .event-card, .partner-card, .founder-card, .avatar, input, select, textarea')) {
    cursor.classList.add('hover');
  }
}, true);

document.addEventListener('mouseleave', (e) => {
  if (e.target.matches('a, button, .event-card, .partner-card, .founder-card, .avatar, input, select, textarea')) {
    cursor.classList.remove('hover');
  }
}, true);

// Cursor click effect
document.addEventListener('mousedown', () => {
  cursor.classList.add('click');
});

document.addEventListener('mouseup', () => {
  cursor.classList.remove('click');
});

// Hide cursor on mobile
if ('ontouchstart' in window) {
  cursor.style.display = 'none';
}

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 18);
};

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open") ?? false;
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

// Enhanced form interaction
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const eventType = String(data.get("eventType") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !email || !eventType || !message) {
    if (formStatus) formStatus.textContent = "Please complete every field before sending.";
    return;
  }

  const subject = encodeURIComponent(`Code Crate ${eventType} enquiry`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nEvent type: ${eventType}\n\n${message}`);
  window.location.href = `mailto:hello@rishabhgautam.com?subject=${subject}&body=${body}`;

  if (formStatus) formStatus.textContent = "Opening your email app with the event details.";
});

// Add magnetic effect to buttons
document.querySelectorAll('.primary-btn, .secondary-btn, .nav-cta').forEach(button => {
  button.addEventListener('mousemove', (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
  });
});

// Add parallax effect to hero
let heroOffset = 0;
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  if (hero) {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    hero.style.transform = `translateY(${rate}px)`;
  }
});

// Add typing effect to hero title
const heroTitle = document.querySelector('.hero h1');
if (heroTitle) {
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      heroTitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  }

  // Start typing effect after a delay
  setTimeout(typeWriter, 1000);
}

// Add particle effect on hover for special elements
document.querySelectorAll('.event-card, .partner-card').forEach(card => {
  card.addEventListener('mouseenter', createParticles);
});

function createParticles(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();

  for (let i = 0; i < 8; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: 4px;
      height: 4px;
      background: ${['var(--cyan)', 'var(--pink)', 'var(--orange)'][Math.floor(Math.random() * 3)]};
      border-radius: 50%;
      pointer-events: none;
      z-index: 1000;
      left: ${e.clientX - rect.left}px;
      top: ${e.clientY - rect.top}px;
      animation: particleFloat 1s ease-out forwards;
    `;

    card.appendChild(particle);

    setTimeout(() => particle.remove(), 1000);
  }
}

// Add particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleFloat {
    0% {
      transform: translate(0, 0) scale(1);
      opacity: 1;
    }
    100% {
      transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0);
      opacity: 0;
    }
  }
`;
document.head.appendChild(particleStyle);
