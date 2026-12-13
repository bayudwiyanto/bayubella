const galleryButtons = [...document.querySelectorAll('.gallery-item')];
const dialog = document.getElementById('galleryLightbox');

if (galleryButtons.length && dialog) {
  const image = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');
  const counter = document.getElementById('lightboxCounter');
  const closeButton = dialog.querySelector('.lightbox-close');
  const previousButton = dialog.querySelector('.lightbox-prev');
  const nextButton = dialog.querySelector('.lightbox-next');
  const photos = galleryButtons.map((button) => {
    const img = button.querySelector('img');
    return { src: img.src, alt: img.alt };
  });
  let activeIndex = 0;

  function showPhoto(index) {
    activeIndex = (index + photos.length) % photos.length;
    const photo = photos[activeIndex];
    image.src = photo.src;
    image.alt = photo.alt;
    caption.textContent = 'Bayu & Bella';
    counter.textContent = `${activeIndex + 1} / ${photos.length}`;
    previousButton.disabled = photos.length < 2;
    nextButton.disabled = photos.length < 2;
  }

  galleryButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      showPhoto(index);
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  previousButton.addEventListener('click', () => showPhoto(activeIndex - 1));
  nextButton.addEventListener('click', () => showPhoto(activeIndex + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  document.addEventListener('keydown', (event) => {
    if (!dialog.open) return;
    if (event.key === 'ArrowLeft') showPhoto(activeIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(activeIndex + 1);
  });
}
