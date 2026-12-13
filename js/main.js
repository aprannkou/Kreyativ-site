const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});

const form = document.getElementById('contactForm');
if (form) {
  const note = document.getElementById('formNote');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name').trim();
    note.textContent = `Mèsi, ${name}! Nou t ap resevwa mesaj ou — nou ap reponn ou nan 24èdtan.`;
    form.reset();
  });
}

const galleryGrid = document.getElementById('galleryGrid');
if (galleryGrid) {
  const esc = (s) => s.replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const showEmpty = () => {
    galleryGrid.innerHTML =
      '<div class="gallery-empty">Pa gen foto ki disponib kounye a. Vin tounen plis ta!</div>';
  };

  fetch('img/galeri/manifest.json')
    .then((r) => {
      if (!r.ok) throw new Error('manifest pa jwenn');
      return r.json();
    })
    .then((data) => {
      const fotos = data.fotos || [];
      if (!fotos.length) {
        showEmpty();
        return;
      }
      galleryGrid.innerHTML = fotos
        .map(
          (f) => `
        <article class="gallery-card">
          <a href="img/galeri/${encodeURIComponent(f.file)}" target="_blank" rel="noopener" class="gallery-img">
            <img src="img/galeri/${encodeURIComponent(f.file)}" alt="${esc(f.tit)}" loading="lazy">
          </a>
          <div class="gallery-body">
            <h3>${esc(f.tit)}</h3>
            <p>${esc(f.dat || '')}</p>
            <div class="gallery-actions">
              <a href="img/galeri/${encodeURIComponent(f.file)}" download class="btn btn-primary btn-small">⬇ Telechaje</a>
              <a href="img/galeri/${encodeURIComponent(f.file)}" target="_blank" rel="noopener" class="btn btn-outline btn-small">Gade</a>
            </div>
          </div>
        </article>`
        )
        .join('');
    })
    .catch(showEmpty);
}
