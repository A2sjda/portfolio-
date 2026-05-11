// ── NAVIGATION ──
function goTo(sectionId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('mainPage').classList.add('active');

  document.querySelectorAll('.sticky-nav a').forEach(a => {
    a.classList.toggle('on', a.getAttribute('data-target') === sectionId);
  });

  setTimeout(() => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 60);

  if (sectionId === 'competences') animateBars();
}

// ── VEILLE ──
function openVeille(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelectorAll('.sticky-nav a').forEach(a => {
    a.classList.toggle('on', a.getAttribute('data-target') === 'veille');
  });
}

function closeVeille() { goTo('veille'); }

// ── PROJETS DÉTAIL ──
function openProjet(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelectorAll('.sticky-nav a').forEach(a => {
    a.classList.toggle('on', a.getAttribute('data-target') === 'projets');
  });
}

function closeProjet() { goTo('projets'); }

// ── BARRES ──
function animateBars() {
  setTimeout(() => {
    document.querySelectorAll('.sk-fill').forEach(b => {
      b.style.width = b.getAttribute('data-w');
    });
  }, 100);
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  // Initialise les barres à 0
  document.querySelectorAll('.sk-fill').forEach(b => {
    b.setAttribute('data-w', b.getAttribute('data-w') || '0%');
    b.style.width = '0';
  });

  // Scroll spy sur la page principale
  const ids = ['accueil','profil','parcours','competences','projets','veille','contact'];
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = en.target.id;
        document.querySelectorAll('.sticky-nav a').forEach(a => {
          a.classList.toggle('on', a.getAttribute('data-target') === id);
        });
        if (id === 'competences') animateBars();
      }
    });
  }, { threshold: 0.25 });

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
});

// ── FORMULAIRE ──
function envoi() {
  const n = document.getElementById('fn').value.trim();
  const e = document.getElementById('fe').value.trim();
  const s = document.getElementById('fs').value.trim();
  const m = document.getElementById('fm').value.trim();
  window.location.href = `mailto:aissa.jdaini.pro@gmail.com?subject=${encodeURIComponent(s || 'Contact Portfolio')}&body=${encodeURIComponent('De : ' + n + ' (' + e + ')\n\n' + m)}`;
  document.getElementById('ok').style.display = 'block';
}
