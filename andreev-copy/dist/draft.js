(() => {
  // Match Tilda's resized images at standard density and keep the full
  // source for high-density displays.
  const small = matchMedia('(max-width: 639px)');
  const retina = matchMedia('(min-resolution: 1.5dppx)');
  function photos() {
    document.querySelectorAll('img[data-photo-mobile], img[data-photo-desktop]').forEach(img => {
      const url = small.matches ? img.dataset.photoMobile : img.dataset.photoDesktop;
      const next = url && !retina.matches ? url + ' 1x' : '';
      if (img.srcset !== next) {
        if (next) img.srcset = next;
        else img.removeAttribute('srcset');
      }
    });
  }
  document.addEventListener('DOMContentLoaded', photos);
  small.addEventListener('change', photos);
  retina.addEventListener('change', photos);
  function explain(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    alert('Черновик. Отправка отключена, заявка не передана.');
  }
  document.addEventListener('submit', explain, true);
  document.addEventListener('click', e => {
    if (e.target.closest('.t-submit, [type="submit"], .tn-form__submit button')) explain(e);
  }, true);
})();
