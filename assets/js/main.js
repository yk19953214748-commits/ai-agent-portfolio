/* 作品集交互：目录高亮 / 懒加载 / 灯箱 / 全屏 —— 原生 JS，无依赖 */
(function () {
  'use strict';

  /* 1. 架构图懒加载：预览图进视口才请求 */
  var lazyImages = Array.prototype.slice.call(document.querySelectorAll('img[data-src]'));
  function loadImage(img) {
    if (img.dataset.loaded) return;
    img.src = img.dataset.src;
    img.dataset.loaded = '1';
    img.addEventListener('load', function () { img.classList.add('loaded'); });
    img.addEventListener('error', function () {
      img.classList.add('loaded');
      img.alt = '图片加载失败：' + img.alt;
    });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { loadImage(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '240px 0px' });
    lazyImages.forEach(function (img) { io.observe(img); });
  } else {
    lazyImages.forEach(loadImage);
  }

  /* 2. 目录高亮 + 移动端目录展开 */
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
  var targets = links.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);

  function activate(id) {
    links.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + id);
    });
  }
  if ('IntersectionObserver' in window && targets.length) {
    var navObs = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      if (visible[0]) activate(visible[0].target.id);
    }, { rootMargin: '-86px 0px -62% 0px', threshold: [0, .1, .3, .6] });
    targets.forEach(function (t) { navObs.observe(t); });
  }

  var toggle = document.querySelector('.navtoggle');
  var toc = document.querySelector('.toc');
  if (toggle && toc) {
    toggle.addEventListener('click', function () {
      toc.classList.toggle('mobile-show');
      toggle.setAttribute('aria-expanded', toc.classList.contains('mobile-show') ? 'true' : 'false');
    });
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        toc.classList.remove('mobile-show');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. 灯箱：预览 → 高清 SVG，支持全屏 */
  var box = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbTitle = document.getElementById('lb-title');
  var lbFull = document.getElementById('lb-full');
  if (!box || !lbImg) return;

  var currentFigure = null;

  function openLightbox(fig) {
    currentFigure = fig;
    var img = fig.querySelector('img');
    var title = fig.getAttribute('data-title') || img.alt || '架构图';
    lbImg.src = img.dataset.full || img.src;
    lbImg.alt = title;
    lbTitle.textContent = title;
    box.classList.add('open');
    document.body.classList.add('lb-open');
    document.getElementById('lb-close').focus();
  }
  function closeLightbox() {
    box.classList.remove('open');
    document.body.classList.remove('lb-open');
    lbImg.removeAttribute('src');
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  }

  document.querySelectorAll('.figure-frame').forEach(function (fig) {
    fig.setAttribute('role', 'button');
    fig.setAttribute('tabindex', '0');
    fig.setAttribute('aria-label', '放大查看：' + (fig.getAttribute('data-title') || '架构图'));
    fig.addEventListener('click', function () { openLightbox(fig); });
    fig.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(fig); }
    });
  });

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  box.addEventListener('click', function (e) { if (e.target === box) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) closeLightbox();
  });

  lbFull.addEventListener('click', function () {
    var target = document.getElementById('lb-stage') || lbImg;
    if (!document.fullscreenElement) {
      if (target.requestFullscreen) target.requestFullscreen().catch(function () {});
      else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
    }
  });
})();
