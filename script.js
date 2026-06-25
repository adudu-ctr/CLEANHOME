/* ============================================================
   CleanHome – script.js
   Kết hợp: app.js gốc + Dark Mode + Scroll Animations + UX
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     1. DARK MODE TOGGLE
     ========================================================= */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  // Load saved theme
  const savedTheme = localStorage.getItem('cleanhome-theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('cleanhome-theme', next);
    updateThemeIcon(next);

    // Rotate animation
    themeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => { themeToggle.style.transform = ''; }, 400);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-sun';
      themeIcon.title = 'Chuyển sang sáng';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
      themeIcon.title = 'Chuyển sang tối';
    }
  }

  /* =========================================================
     2. NAVBAR – Scroll shadow + Active link
     ========================================================= */
  const header = document.getElementById('site-header');
  const backTop = document.getElementById('backTop');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Navbar shadow
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top button
    if (window.scrollY > 400) {
      backTop.classList.add('show');
    } else {
      backTop.classList.remove('show');
    }

    // Active nav link
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 130) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* =========================================================
     3. HAMBURGER MENU
     ========================================================= */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });

  /* =========================================================
     4. SMOOTH SCROLL
     ========================================================= */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 75;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* =========================================================
     5. SCROLL ANIMATIONS (IntersectionObserver)
     ========================================================= */
  const animEls = document.querySelectorAll('[data-animate]');
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseInt(el.getAttribute('data-delay') || 0);
      setTimeout(() => el.classList.add('in-view'), delay);
      animObserver.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  animEls.forEach(el => animObserver.observe(el));

  /* =========================================================
     6. COUNTER ANIMATION (Proof Bar)
     ========================================================= */
  const proofNums = document.querySelectorAll('.proof-num[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-count'));
      const isDecimal = el.hasAttribute('data-decimal');
      const decimals = parseInt(el.getAttribute('data-decimal') || 0);
      const duration = 1600;
      const steps = 60;
      const increment = target / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        el.textContent = isDecimal
          ? current.toFixed(decimals)
          : Math.floor(current).toLocaleString('vi-VN');
      }, duration / steps);

      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  proofNums.forEach(el => countObserver.observe(el));

  /* =========================================================
     7. VIDEO INTERACTION SIMULATOR (giữ nguyên từ app.js gốc)
     ========================================================= */
  const videoOverlay  = document.getElementById('videoOverlay');
  const customVideo   = document.getElementById('customVideo');
  const videoPlayPause = document.getElementById('videoPlayPause');
  const videoSubtitle = document.getElementById('videoSubtitle');
  const progressBar   = document.getElementById('progressBar');
  const videoTime     = document.getElementById('videoTime');

  let isPlaying = false;
  let videoTimer = null;
  let videoSeconds = 0;

  const subtitles = [
    { time: 0,  text: '"Trước đây, cuối tuần của tôi là ác mộng với đống việc nhà chồng chất..."' },
    { time: 5,  text: '"Nhìn bạn bè đi chơi dã ngoại còn mình cặm cụi giặt giũ, tôi thấy tủi thân vô cùng."' },
    { time: 10, text: '"Nhưng từ khi biết đến CleanHome, mọi thứ đã thay đổi hoàn toàn!"' },
    { time: 15, text: '"Chỉ cần đặt lịch trong 60 giây, các bạn nhân viên đã đến làm sạch bóng mọi ngóc ngách."' },
    { time: 20, text: '"Giờ đây gia đình tôi có thể vui vẻ thảnh thơi nhâm nhi trà bánh cuối tuần."' },
    { time: 25, text: '"CleanHome thực sự là người cứu rỗi những ngày nghỉ của tôi! Rất khuyên dùng!"' },
  ];

  function startVideo() {
    videoOverlay.style.display = 'none';
    customVideo.style.display = 'flex';
    isPlaying = true;
    videoPlayPause.innerHTML = '<i class="fa-solid fa-pause"></i>';

    clearInterval(videoTimer);
    videoTimer = setInterval(() => {
      if (!isPlaying) return;
      videoSeconds++;
      if (videoSeconds > 30) {
        videoSeconds = 0;
      }
      // Progress
      progressBar.style.width = `${(videoSeconds / 30) * 100}%`;
      // Time display
      const sec = videoSeconds < 10 ? '0' + videoSeconds : videoSeconds;
      videoTime.textContent = `0:${sec} / 0:30`;
      // Subtitle
      const active = [...subtitles].reverse().find(s => videoSeconds >= s.time);
      if (active) videoSubtitle.textContent = active.text;
    }, 1000);
  }

  videoOverlay.addEventListener('click', startVideo);

  videoPlayPause.addEventListener('click', () => {
    isPlaying = !isPlaying;
    videoPlayPause.innerHTML = isPlaying
      ? '<i class="fa-solid fa-pause"></i>'
      : '<i class="fa-solid fa-play"></i>';
  });

  /* =========================================================
     8. PRICE ESTIMATOR (giữ nguyên từ app.js gốc)
     ========================================================= */
  const homeSizeSelect = document.getElementById('homeSize');
  const estimatedPrice = document.getElementById('estimatedPrice');

  const priceMap = {
    50: 280000,
    80: 390000,
    120: 590000,
    150: 890000,
  };

  function updatePrice() {
    const size = parseInt(homeSizeSelect.value);
    const price = priceMap[size] || 390000;
    // Animate price change
    estimatedPrice.style.transform = 'scale(0.85)';
    estimatedPrice.style.opacity = '0.5';
    setTimeout(() => {
      estimatedPrice.textContent = price.toLocaleString('vi-VN') + 'đ';
      estimatedPrice.style.transform = '';
      estimatedPrice.style.opacity = '';
    }, 180);
  }

  homeSizeSelect.addEventListener('change', updatePrice);
  updatePrice(); // initial

  /* =========================================================
     9. BOOKING FORM (giữ nguyên từ app.js gốc)
     ========================================================= */
  const bookingForm    = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const btnReset       = document.getElementById('btnResetBooking');
  const bookDate       = document.getElementById('bookDate');

  // Set min date = tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  bookDate.value = tomorrow.toISOString().split('T')[0];
  bookDate.min   = tomorrow.toISOString().split('T')[0];

  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    bookingForm.style.opacity = '0';
    bookingForm.style.transform = 'scale(0.95)';
    setTimeout(() => {
      bookingForm.style.display = 'none';
      bookingSuccess.style.display = 'flex';
      bookingSuccess.style.animation = 'fadeInUp 0.5s ease';
    }, 300);
  });

  btnReset.addEventListener('click', () => {
    bookingForm.reset();
    updatePrice();
    bookingSuccess.style.display = 'none';
    bookingForm.style.display = 'flex';
    bookingForm.style.flexDirection = 'column';
    bookingForm.style.opacity = '';
    bookingForm.style.transform = '';
    bookDate.value = tomorrow.toISOString().split('T')[0];
  });

  /* =========================================================
     10. LEAD FORM (giữ nguyên từ app.js gốc)
     ========================================================= */
  const leadForm    = document.getElementById('leadForm');
  const leadSuccess = document.getElementById('leadSuccess');

  leadForm.addEventListener('submit', e => {
    e.preventDefault();
    leadForm.style.opacity = '0';
    setTimeout(() => {
      leadForm.style.display = 'none';
      leadSuccess.style.display = 'flex';
    }, 300);
  });

  /* =========================================================
     11. FORM INPUT FOCUS EFFECTS
     ========================================================= */
  document.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('focus', () => {
      el.closest('.form-group')?.querySelector('label')
        ?.style.setProperty('color', 'var(--teal)');
    });
    el.addEventListener('blur', () => {
      el.closest('.form-group')?.querySelector('label')
        ?.style.removeProperty('color');
    });
  });

  /* =========================================================
     12. CTA BUTTON RIPPLE EFFECT
     ========================================================= */
  document.querySelectorAll('.cta-btn, .outline-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute;
        border-radius:50%;
        background:rgba(255,255,255,0.35);
        width:10px;height:10px;
        top:${e.clientY - rect.top - 5}px;
        left:${e.clientX - rect.left - 5}px;
        transform:scale(0);
        animation:ripple 0.5s ease-out forwards;
        pointer-events:none;
      `;
      if (getComputedStyle(this).position === 'static') {
        this.style.position = 'relative';
      }
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to { transform: scale(25); opacity: 0; }
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .price-amount { transition: transform 0.3s ease, opacity 0.3s ease; }
  `;
  document.head.appendChild(style);

  /* =========================================================
     INIT
     ========================================================= */
  window.dispatchEvent(new Event('scroll'));
  console.log('%c✦ CleanHome loaded!', 'color:#12b3a8;font-weight:bold;font-size:14px;');
});