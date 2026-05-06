// ─── Lookbook data ───
const lookbooks = {
  1: { title: 'Héritage', images: ['lb1-1.jpg','lb1-2.jpg','lb1-3.jpg','lb1-4.jpg','lb1-5.jpg'] },
  2: { title: 'Douceur',  images: ['lb2-1.jpg','lb2-2.jpg','lb2-3.jpg','lb2-4.jpg','lb2-5.jpg'] },
  3: { title: 'Reverie',  images: ['lb4-1.jpg','lb4-2.jpg','lb4-3.jpg','lb4-4.jpg'] },
  4: { title: 'Essor',    images: ['lb3-1.jpg','lb3-2.jpg','lb3-3.jpg','lb3-4.jpg','lb3-5.jpg'] }
};

let currentImages = [];
let currentIndex  = 0;

function openLightbox(lbId) {
  currentImages = lookbooks[lbId].images.map(f => `assets/images/${f}`);
  currentIndex  = 0;
  updateLightboxImage();
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightboxImage() {
  document.getElementById('lb-img').src = currentImages[currentIndex];
  document.getElementById('lb-counter').textContent =
    `${currentIndex + 1} / ${currentImages.length}`;
}

function prevImage() {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  updateLightboxImage();
}

function nextImage() {
  currentIndex = (currentIndex + 1) % currentImages.length;
  updateLightboxImage();
}

// ─── Lightbox events ───
document.querySelectorAll('.lb-card').forEach(card => {
  card.addEventListener('click', () => openLightbox(parseInt(card.dataset.lb)));
});

// ─── Personal Style lightbox ───
const styleImgs = [...document.querySelectorAll('.style-item img')].map(img => img.src);

document.querySelectorAll('.style-item').forEach((item, i) => {
  item.addEventListener('click', () => {
    currentImages = styleImgs;
    currentIndex  = i;
    updateLightboxImage();
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

// ─── OOTD Archive lightbox ───
const ootdImgs = [...document.querySelectorAll('.ootd-item img')].map(img => img.src);

document.querySelectorAll('.ootd-item').forEach((item, i) => {
  item.addEventListener('click', () => {
    currentImages = ootdImgs;
    currentIndex  = i;
    updateLightboxImage();
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', prevImage);
document.getElementById('lb-next').addEventListener('click', nextImage);

document.getElementById('lightbox').addEventListener('click', e => {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('active')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  prevImage();
  if (e.key === 'ArrowRight') nextImage();
});

// ─── Nav on scroll ───
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ─── Fade-in on scroll ───
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
