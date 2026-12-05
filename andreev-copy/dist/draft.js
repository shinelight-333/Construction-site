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

  function initMobileMenu() {
    const panel = document.getElementById('nav1078527061');
    const bar = document.querySelector('#rec1078527061 .tmenu-mobile');
    const toggle = bar?.querySelector('.t-menuburger');
    if (!panel || !toggle) return;
    toggle.setAttribute('aria-controls', panel.id);
    panel.addEventListener('click', e => {
      if (!e.target.closest('a[href]') || !bar.classList.contains('tmenu-mobile_opened')) return;
      // Collapse before the browser calculates the anchor's scroll position.
      // Keep the exported menu's toggle state in sync for the next opening.
      panel.style.display = 'none';
      bar.classList.remove('tmenu-mobile_opened');
      toggle.classList.remove('t-menuburger-opened');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('DOMContentLoaded', initMobileMenu);

  function initHome() {
    const services = document.getElementById('rec1058944676');
    const works = document.getElementById('rec1058944826');
    const gallery = document.getElementById('rec1061127406');
    if (!services || !works || !gallery) return;

    // Keep the document link in normal flow below the services heading,
    // outside the absolutely positioned elements of the exported artboard.
    const link = services.querySelector('[data-elem-id="1748349767265"] a');
    if (link) {
      const row = document.createElement('div');
      row.className = 'services-document';
      link.className = '';
      link.textContent = link.textContent.trim();
      link.title = 'Документ в Яндекс Документах, нужен интернет';
      row.append(link);
      services.append(row);
    }
    const style = document.createElement('style');
    style.textContent = `
      .services-document { max-width:1160px; margin:auto; padding:0 20px 16px }
      #rec1058944676 .services-document a {
        display:inline-flex; align-items:center; justify-content:center;
        min-height:48px; padding:0 28px; border-radius:24px;
        background:#222; color:white; text-decoration:none;
        font:600 16px/1.3 Arial,sans-serif;
      }
      .services-document a:focus-visible, #rec1058944826 [role=button]:focus-visible {
        outline:3px solid #176cba; outline-offset:3px;
      }
      #rec1058944826 [role=button] { cursor:pointer }
      @media(max-width:959px) {
        .services-document { text-align:center }
        #rec1058944826 .arrow-left, #rec1058944826 .arrow-right { display:none !important }
      }
      @media(min-width:960px) {
        #rec1061127406 [data-elem-type=image] { translate:var(--photo-shift,0px) 0 }
      }
    `;
    document.head.append(style);

    const header = document.querySelector('#rec1057858291 .t396__artboard');
    function offset() {
      const bottom = header?.getBoundingClientRect().bottom || 0;
      for (const section of [works, services]) {
        section.style.scrollMarginTop = bottom > 0 ? Math.ceil(bottom + 12) + 'px' : '0px';
      }
    }
    if (header) new ResizeObserver(offset).observe(header);
    window.addEventListener('resize', offset);
    offset();

    // Desktop uses a strip of individual photos in design coordinates.
    // Rotate that strip, leaving the separate mobile slider intact.
    const left = el => Number(el.dataset.fieldLeftValue);
    const strip = Array.from(gallery.querySelectorAll('[data-elem-type="image"]'))
      .sort((a, b) => left(a) - left(b));
    if (strip.length < 2) return;
    const last = strip[strip.length - 1];
    const gap = left(strip[1]) - left(strip[0]) - Number(strip[0].dataset.fieldWidthValue);
    const length = left(last) - left(strip[0]) + Number(last.dataset.fieldWidthValue) + gap;
    let first = 0;
    function step(delta) {
      first = (first + delta + strip.length) % strip.length;
      const shift = left(strip[0]) - left(strip[first]);
      strip.forEach((el, i) => el.style.setProperty('--photo-shift', (shift + (i < first ? length : 0)) + 'px'));
    }
    for (const [selector, delta, label] of [
      ['.arrow-left', -1, 'Предыдущее фото'],
      ['.arrow-right', 1, 'Следующее фото']
    ]) {
      const button = works.querySelector(selector);
      if (!button) continue;
      button.tabIndex = 0;
      button.setAttribute('role', 'button');
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-controls', gallery.id);
      button.addEventListener('click', () => step(delta));
      button.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          step(delta);
        }
      });
    }
  }
  document.addEventListener('DOMContentLoaded', initHome);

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
