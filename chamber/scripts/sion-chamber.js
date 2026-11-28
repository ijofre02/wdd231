/* NAV BUTTON */
const navbutton = document.querySelector('#ham-btn');
const navlinks = document.querySelector('#nav-bar')

navbutton.addEventListener('click', () => {
  navbutton.classList.toggle('show');
  navlinks.classList.toggle('show');

  const isExpanded = navbutton.classList.contains('show');
  navbutton.setAttribute('aria-expanded', isExpanded);
});

/* ===== FOOTER ======== */
const year = document.querySelector('#currentYear');
year.textContent = new Date().getFullYear();

document.getElementById('lastModified').textContent = document.lastModified;
