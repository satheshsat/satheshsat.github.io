$(function () {
  const skills = [['Ionic','Expert'],['Cordova','Expert'],['Angular','Expert'],['JavaScript','Advanced'],
    ['PHP','Master'],['WordPress','Expert'],['Node.js','Advanced'],['Express.js','Advanced'],['React','Advanced'],['Capacitor','Advanced']];
  const width = { Master: 95, Expert: 90, Advanced: 75 };
  skills.forEach(([name, level]) => $('#skillList').append(
    `<div class="col-md-6 reveal"><div class="d-flex justify-content-between mb-1"><strong>${name}</strong><span>${level}</span></div>
     <div class="progress" aria-hidden="true"><div class="progress-bar" data-w="${width[level]}"></div></div></div>`));

  const links = { YouTube:'https://www.youtube.com/@satheshsatvnr', Twitter:'https://twitter.com/Satheshssat',
    Facebook:'https://www.facebook.com/satheshs.sat', Instagram:'https://www.instagram.com/satheshssat',
    LinkedIn:'https://www.linkedin.com/in/satheshsat/', GitHub:'https://github.com/satheshsat' };
  $.each(links, (n, u) => $('.social').append(`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><i class="bi bi-${n === 'Twitter' ? 'twitter-x' : n.toLowerCase()}" aria-hidden="true"></i></a>`));

  const show = el => $(el).addClass('in').find('.progress-bar').css('width', function () { return $(this).data('w') + '%'; });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    }), { threshold: .15 });
    $('.reveal').each((i, el) => io.observe(el));
  } else $('.reveal').each((i, el) => show(el));

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const words = ['web apps', 'mobile apps', 'APIs', 'WordPress sites'];
    let w = 0, n = words[0].length, del = true;
    (function type() {
      n += del ? -1 : 1;
      $('#typed').text(words[w].slice(0, n));
      let wait = del ? 50 : 100;
      if (del && n === 0) { del = false; w = (w + 1) % words.length; }
      else if (!del && n === words[w].length) { del = true; wait = 1600; }
      setTimeout(type, wait);
    })();
  }

  $('#menu .nav-link').on('click', () => $('#menu').removeClass('show'));

  let prompt;
  $(window).on('beforeinstallprompt', e => { e.preventDefault(); prompt = e.originalEvent; $('#install').prop('hidden', false); });
  $('#install').on('click', function () { prompt.prompt(); $(this).prop('hidden', true); });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tags = $.map(skills, s => `<span>${s[0]} ✦</span>`).join('');
  $('.marquee div').html(tags + tags + tags + tags);

  $('#education .col-md-6, .project').each(function () {
    if (!$(this).hasClass('project')) $(this).wrapInner('<div class="tilt"></div>');
  });
  if (!still) {
    $('.tilt, .project, .orbit img').on('pointermove', function (e) {
      const r = this.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $(this).css('transform', `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`);
    }).on('pointerleave', function () { $(this).css('transform', ''); });
  }

  $(window).on('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $('#scrollbar').css('transform', `scaleX(${max ? scrollY / max : 0})`);
  });

  if (!still) $('[data-count]').each(function () {
    const el = $(this);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      $({ n: 0 }).animate({ n: el.data('count') }, { duration: 1500, step() { el.text(Math.round(this.n)); }, complete() { el.text(el.data('count')); } });
    });
    io.observe(this);
  });

  // Particle constellation that reacts to the pointer
  const cv = $('#stars')[0], ctx = cv.getContext('2d'), mouse = { x: -999, y: -999 };
  let dots = [], visible = true;
  function size() {
    cv.width = cv.clientWidth; cv.height = cv.clientHeight;
    dots = Array.from({ length: Math.min(90, cv.width / 12 | 0) }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height, dx: Math.random() - .5, dy: Math.random() - .5 }));
  }
  function line(a, b, max) {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > max) return;
    ctx.strokeStyle = `rgba(123,92,255,${1 - d / max})`;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  function draw() {
    if (visible) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#3df5d0';
      dots.forEach((p, i) => {
        if (!still) { p.x += p.dx; p.y += p.dy; }
        if (p.x < 0 || p.x > cv.width) p.dx *= -1;
        if (p.y < 0 || p.y > cv.height) p.dy *= -1;
        ctx.fillRect(p.x, p.y, 2, 2);
        dots.slice(i + 1).forEach(q => line(p, q, 110));
        line(p, mouse, 170);
      });
    }
    if (!still) requestAnimationFrame(draw);
  }
  $('.hero').on('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; })
    .on('pointerleave', () => { mouse.x = mouse.y = -999; });
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(cv);
  let lastWidth = innerWidth;
  $(window).on('resize', () => { if (innerWidth !== lastWidth) { lastWidth = innerWidth; size(); if (still) draw(); } });
  size(); draw();
});
