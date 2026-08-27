/* ========================================================================
   OLD FRIENDS COSTELARIA — RUNTIME MOTION CONTROLLER
   Authority: docs/05-REFERENCE-MOTION-MAP.md
   - Top Navigation Scroll Transition (scrollY > 40px)
   - Palco Central do Hero: Interactive Mouse Parallax & Depth
   - Dynamic Marquee Playback & Hover Pause
   - Interactive Menu Revealer with Smooth Image Crossfade (scale 1.02 -> 1.00)
   - CTA Micro-interactions & Arrow Offsets
   - Footer Monumental Watermark Parallax Scrub (0 to 20px)
   - Reduced Motion Compliance
   ======================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Top Navigation Scroll Transition (scrollY > 40px)
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const handleHeaderScroll = () => {
      if (window.scrollY > 40) {
        siteHeader.classList.add('is-scrolled');
      } else {
        siteHeader.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();
  }

  // 2. Hero Interactive Mouse Parallax
  const heroFrame = document.querySelector('.hero-frame');
  const parallaxImg = document.querySelector('.parallax-img');

  if (heroFrame && parallaxImg && !isReducedMotion) {
    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;

    heroFrame.addEventListener('mousemove', (e) => {
      const rect = heroFrame.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x;
      mouseY = y;
    }, { passive: true });

    heroFrame.addEventListener('mouseleave', () => {
      mouseX = 0;
      mouseY = 0;
    });

    const animateHeroParallax = () => {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;

      if (parallaxImg) {
        parallaxImg.style.transform = `scale(1.06) translate3d(${currentX * -18}px, ${currentY * -14}px, 0)`;
      }

      requestAnimationFrame(animateHeroParallax);
    };

    requestAnimationFrame(animateHeroParallax);
  }

  // 3. Dynamic Marquee Hover Control
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
      if (!isReducedMotion) {
        marqueeTrack.style.animationPlayState = 'running';
      }
    });
  }

  // 4. Interactive Menu Revealer with Smooth Crossfade (Cena 02)
  const menuRows = document.querySelectorAll('.menu-list-row');
  const previewImg = document.getElementById('menu-preview-img');
  const previewTitle = document.getElementById('menu-preview-title');
  const previewDesc = document.getElementById('menu-preview-desc');
  const previewTag = document.getElementById('menu-preview-tag');

  if (menuRows.length > 0 && previewImg) {
    let switchTimeout = null;

    menuRows.forEach((row) => {
      const activateRow = () => {
        if (row.classList.contains('is-active')) return;

        menuRows.forEach((r) => r.classList.remove('is-active'));
        row.classList.add('is-active');

        const imgSrc = row.getAttribute('data-dish-img');
        const title = row.getAttribute('data-dish-title');
        const desc = row.getAttribute('data-dish-desc');
        const tag = row.getAttribute('data-dish-tag');

        if (previewImg.getAttribute('src') !== imgSrc) {
          if (switchTimeout) clearTimeout(switchTimeout);

          if (isReducedMotion) {
            previewImg.setAttribute('src', imgSrc);
            previewImg.setAttribute('alt', title);
            if (previewTitle) previewTitle.textContent = title;
            if (previewDesc) previewDesc.textContent = desc;
            if (previewTag) previewTag.textContent = tag;
          } else {
            previewImg.classList.add('is-switching');

            switchTimeout = setTimeout(() => {
              previewImg.setAttribute('src', imgSrc);
              previewImg.setAttribute('alt', title);
              if (previewTitle) previewTitle.textContent = title;
              if (previewDesc) previewDesc.textContent = desc;
              if (previewTag) previewTag.textContent = tag;

              requestAnimationFrame(() => {
                previewImg.classList.remove('is-switching');
              });
            }, 100);
          }
        }
      };

      row.addEventListener('mouseenter', activateRow);
      row.addEventListener('click', activateRow);
      row.addEventListener('focus', activateRow);
    });
  }

  // 5. Footer Monumental Watermark Parallax Scrub
  const footerWatermark = document.querySelector('.footer-monumental-text');
  const footerFrame = document.querySelector('.footer-frame');

  if (footerWatermark && footerFrame && !isReducedMotion) {
    let footerTicking = false;

    const updateFooterParallax = () => {
      const rect = footerFrame.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = Math.min(Math.max((windowHeight - rect.top) / (windowHeight + rect.height), 0), 1);
        const translateY = (progress - 0.5) * 20;
        footerWatermark.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      }
      footerTicking = false;
    };

    window.addEventListener('scroll', () => {
      if (!footerTicking) {
        requestAnimationFrame(updateFooterParallax);
        footerTicking = true;
      }
    }, { passive: true });

    updateFooterParallax();
  }

  // 6. Smooth Scroll for Anchor Navigation Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || targetId === '#hero') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
