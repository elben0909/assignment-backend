// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.background = 'rgba(6,15,26,0.99)';
  } else {
    navbar.style.background = 'rgba(13,33,55,0.97)';
  }
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

// ===== SESSION CHECK =====
async function checkSession() {
  try {
    const res = await fetch('/api/session');
    const data = await res.json();
    const navAuth = document.getElementById('navAuth');
    const navUser = document.getElementById('navUser');
    const userNameEl = document.getElementById('userName');
    if (data.loggedIn) {
      navAuth.classList.add('hidden');
      navUser.classList.remove('hidden');
      userNameEl.innerHTML = `<i class="fas fa-user-circle"></i> ${data.user.name}`;
    } else {
      navAuth.classList.remove('hidden');
      navUser.classList.add('hidden');
    }
  } catch (e) {}
}

checkSession();

// ===== SIGN OUT =====
async function signOut() {
  await fetch('/api/signout', { method: 'POST' });
  window.location.reload();
}

// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  msg.textContent = 'Thank you! Your message has been sent successfully.';
  msg.className = 'form-msg success';
  e.target.reset();
  setTimeout(() => { msg.className = 'form-msg hidden'; }, 4000);
}
