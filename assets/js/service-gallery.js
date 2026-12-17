document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-service-gallery]').forEach((gallery) => {
    const track = gallery.querySelector('.service-gallery-track');
    const slides = Array.from(track.querySelectorAll('[data-gallery-slide]'));
    const position = gallery.querySelector('[data-gallery-position]');
    const buttons = Array.from(gallery.querySelectorAll('[data-gallery-step]'));
    if (!slides.length) return;
    const current = () => slides.reduce((closest, slide, index) => (
      Math.abs(slide.offsetLeft - slides[0].offsetLeft - track.scrollLeft)
        < Math.abs(slides[closest].offsetLeft - slides[0].offsetLeft - track.scrollLeft)
        ? index : closest
    ), 0);
    const update = () => {
      const index = current();
      position.textContent = `${index + 1} / ${slides.length}`;
      buttons.forEach((button) => {
        button.disabled = Number(button.dataset.galleryStep) < 0 ? index === 0 : index === slides.length - 1;
      });
    };
    const move = (step) => {
      const index = Math.max(0, Math.min(slides.length - 1, current() + step));
      track.scrollTo({
        left: slides[index].offsetLeft - slides[0].offsetLeft,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    };
    buttons.forEach((button) => button.addEventListener('click', () => move(Number(button.dataset.galleryStep))));
    track.addEventListener('keydown', (event) => {
      if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
});
