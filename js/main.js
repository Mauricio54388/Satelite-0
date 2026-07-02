/* ══════════════════════════════════════
   SATÉLITE 0 — PAMER-J
   main.js
   Fundación Afro Crecemos · Chapinero
   ══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. VIDEO DE FONDO CONTROLADO POR SCROLL ──
     El video avanza conforme bajas y retrocede si subes.
     Funciona como una "película" sincronizada con el scroll.
  ------------------------------------------------ */
  const bgVideo = document.getElementById('bg-video');

  if (bgVideo) {
    // Esperamos a que el video cargue metadata para conocer su duración
    bgVideo.addEventListener('loadedmetadata', () => {

      const totalScroll = () =>
        document.body.scrollHeight - window.innerHeight;

      const syncVideo = () => {
        const progress = window.scrollY / totalScroll();
        // Mapeamos el progreso de scroll (0–1) al tiempo del video
        bgVideo.currentTime = progress * bgVideo.duration;
      };

      // Escuchamos scroll con passive:true para mejor rendimiento
      window.addEventListener('scroll', syncVideo, { passive: true });

      // Sincronizamos al cargar por si ya hay scroll guardado
      syncVideo();
    });

    // Pausamos el video (el scroll lo controla, no el tiempo)
    bgVideo.pause();
  }


  /* ── 2. QR — SUBIDA DE IMAGEN ──
  --------------------------------- */
  const qrInput       = document.getElementById('qr-input');
  const qrImg         = document.getElementById('qr-img');
  const qrPlaceholder = document.getElementById('qr-ph');

  if (qrInput) {
    qrInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        qrImg.src = ev.target.result;
        qrImg.style.display = 'block';
        qrPlaceholder.style.display = 'none';
      };
      reader.readAsDataURL(file);
    });
  }


  /* ── 3. CARGADOR DE VIDEO YOUTUBE / VIMEO ──
  --------------------------------------------- */
  window.loadVideo = () => {
    const url   = document.getElementById('video-url').value.trim();
    const frame = document.getElementById('video-frame');

    if (!url) return;

    let embedUrl = '';

    // Detectar YouTube
    const yt = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([A-Za-z0-9_-]{11})/
    );
    if (yt) embedUrl = `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`;

    // Detectar Vimeo
    const vm = url.match(/vimeo\.com\/(\d+)/);
    if (vm) embedUrl = `https://player.vimeo.com/video/${vm[1]}?autoplay=1`;

    if (!embedUrl) {
      alert('Pega un enlace válido de YouTube o Vimeo.');
      return;
    }

    frame.style.position = 'relative';
    frame.innerHTML = `
      <iframe
        src="${embedUrl}"
        width="100%" height="100%"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        style="position:absolute;inset:0;width:100%;height:100%;">
      </iframe>`;
  };


  /* ── 4. FADE-IN DE TARJETAS AL HACER SCROLL ──
     Animación suave cuando las tarjetas entran en viewport
  ------------------------------------------------------- */
  const cards = document.querySelectorAll('.txt-card, .fase-card, .prox-card, .stat-box, .q-stat');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // solo una vez
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card) => {
    card.style.opacity    = '0';
    card.style.transform  = 'translateY(20px)';
    card.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(card);
  });

  // Clase que activa la animación
  document.head.insertAdjacentHTML('beforeend', `
    <style>
      .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    </style>
  `);


  /* ── 5. NAV ACTIVO SEGÚN SECCIÓN ──
  ------------------------------------ */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.style.color = 'var(--gold)';
            }
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((sec) => navObserver.observe(sec));

}); // fin DOMContentLoaded

  /* ── QR 1 y QR 2 ── */
  [1, 2].forEach(n => {
    const input = document.getElementById(`qr-input-${n}`);
    const img   = document.getElementById(`qr-img-${n}`);
    const ph    = document.getElementById(`qr-ph-${n}`);
    if (!input) return;
    input.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        img.src = ev.target.result;
        img.style.display = 'block';
        ph.style.display = 'none';
      };
      reader.readAsDataURL(file);
    });
  });
