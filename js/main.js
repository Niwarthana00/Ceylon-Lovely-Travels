document.addEventListener('DOMContentLoaded', () => {
  // Sticky header + mobile navigation
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Destination region filter
  const filterPills = document.querySelectorAll('.filter-pill');
  const destCards = document.querySelectorAll('.dest-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const region = pill.dataset.region;
      destCards.forEach((card) => {
        const show = region === 'all' || card.dataset.region === region;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Seasonal guide switcher
  const seasonData = {
    south: {
      months: 'December - April | Peak Sun Season',
      title: 'South & West Coast Bliss + Cultural Heartlands',
      summary:
        'Calm waters along Galle, Mirissa, and Bentota make this the ideal window for whale watching, coastal stays, and sunlit ancient ruins.',
      highlights: [
        'Blue whale sightings off Mirissa',
        'Sunset walks on Galle Fort ramparts',
        'Clear sunrise climbs at Sigiriya',
        'Snorkeling in Hikkaduwa & Unawatuna'
      ]
    },
    east: {
      months: 'May - September | East Coast Season',
      title: 'East Coast Lagoons, Surf Breaks & Gathering Elephants',
      summary:
        'During mid-year, Sri Lanka’s eastern bays including Trincomalee, Pasikudah, and Arugam Bay enjoy calm seas and clear skies.',
      highlights: [
        'Surfing at Arugam Bay',
        'Pigeon Island reefs in Trincomalee',
        'Minneriya elephant gathering',
        'Kandy Esala Perahera festival'
      ]
    },
    highlands: {
      months: 'Year-Round Escape | Tea Country',
      title: 'Cool Mountain Air, Tea Estates & Scenic Rail',
      summary:
        'Ella, Nuwara Eliya, and Hatton offer crisp mornings, waterfalls, and estate tea tastings in every month.',
      highlights: [
        'Kandy-to-Ella heritage train ride',
        'Walking highland tea trails',
        'Tea factory tours and tastings',
        'Horton Plains cloud-forest walks'
      ]
    }
  };

  const seasonTabs = document.querySelectorAll('.season-tab');
  const seasonMonths = document.getElementById('seasonMonths');
  const seasonTitle = document.getElementById('seasonTitle');
  const seasonSummary = document.getElementById('seasonSummary');
  const seasonHighlights = document.getElementById('seasonHighlights');

  seasonTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      seasonTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const info = seasonData[tab.dataset.season];
      if (!info) return;

      seasonMonths.textContent = info.months;
      seasonTitle.textContent = info.title;
      seasonSummary.textContent = info.summary;
      seasonHighlights.innerHTML = info.highlights.map((h) => `<li>${h}</li>`).join('');
    });
  });

  // Travel essentials accordion
  const essentialItems = document.querySelectorAll('.essential-item');
  essentialItems.forEach((item) => {
    item.querySelector('.essential-trigger').addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      essentialItems.forEach((other) => other.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Custom route preview form
  const plannerForm = document.getElementById('tripPlannerForm');
  const plannerResult = document.getElementById('plannerResult');

  if (plannerForm && plannerResult) {
    plannerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('travellerName').value.trim() || 'Guest';
      const style = document.getElementById('tripStyle').value;
      const days = document.getElementById('tripDuration').value;
      const month = document.getElementById('tripMonth').value;
      const stayTier = document.getElementById('stayPreference').value;

      const routes = {
        'Coast & Heritage': 'Negombo → Sigiriya → Kandy → Ella → Galle & Mirissa',
        'Wildlife & Wilderness': 'Wilpattu → Sigiriya → Minneriya → Yala → Tangalle',
        'Tea Hills & Slow Travel': 'Kandy → Hatton → Nuwara Eliya → Ella → Haputale',
        'Family & Culinary Discovery': 'Colombo → Dambulla → Kandy → Bentota → Galle'
      };

      const route = routes[style] || 'Colombo → Cultural Triangle → Tea Country → South Coast';
      plannerResult.innerHTML = `
        <strong>Suggested Plan for ${name}:</strong><br />
        ${days} focused on <em>${style}</em> in ${month} (${stayTier}).<br />
        <span style="display:inline-block;margin-top:0.35rem;">
          Route: <strong>${route}</strong>
        </span>
      `;
      plannerResult.classList.add('visible');
    });
  }

  // Destination & journal modal
  const modal = document.getElementById('detailModal');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalClose = document.getElementById('modalClose');

  const openModal = ({ img, tag, title, desc, highlights }) => {
    modalImg.src = img;
    modalImg.alt = title;
    modalTag.textContent = tag;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalTags.innerHTML = highlights
      .split(',')
      .map((t) => `<span>${t.trim()}</span>`)
      .join('');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-modal-title]').forEach((el) => {
    el.addEventListener('click', () => {
      openModal({
        img: el.dataset.modalImg,
        tag: el.dataset.modalTag,
        title: el.dataset.modalTitle,
        desc: el.dataset.modalDesc,
        highlights: el.dataset.modalHighlights || 'Local Guides, Scenic Routes, Boutique Stays'
      });
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal();
  });

  // Stay inquiry button prefill
  document.querySelectorAll('.stay-request-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const notesField = document.getElementById('tripNotes');
      if (notesField) {
        notesField.value = `Interested in staying at: ${btn.dataset.stayName}. Please share availability and rates.`;
      }
      document.getElementById('plan-trip').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Newsletter message
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterMsg = document.getElementById('newsletterMsg');
  if (newsletterForm && newsletterMsg) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value.trim();
      newsletterMsg.textContent = `Thanks! Updates will be sent to ${email}.`;
      newsletterForm.reset();
    });
  }

  // Hero background video playback & toggle
  const heroVideo = document.getElementById('heroVideo');
  const heroVideoToggle = document.getElementById('heroVideoToggle');
  const heroVideoIcon = document.getElementById('heroVideoIcon');
  const heroVideoLabel = document.getElementById('heroVideoLabel');

  if (heroVideo) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const showVideo = () => heroVideo.classList.add('is-ready');

    if (heroVideo.readyState >= 3) {
      showVideo();
    } else {
      heroVideo.addEventListener('canplay', showVideo, { once: true });
    }

    if (reducedMotion) {
      heroVideo.pause();
      if (heroVideoIcon && heroVideoLabel) {
        heroVideoIcon.textContent = '▶';
        heroVideoLabel.textContent = 'Play Video';
      }
    } else {
      const p = heroVideo.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }

    if (heroVideoToggle) {
      heroVideoToggle.addEventListener('click', () => {
        if (heroVideo.paused) {
          heroVideo.play();
          showVideo();
          heroVideoIcon.textContent = '❚❚';
          heroVideoLabel.textContent = 'Pause Video';
          heroVideoToggle.setAttribute('aria-label', 'Pause background video');
        } else {
          heroVideo.pause();
          heroVideoIcon.textContent = '▶';
          heroVideoLabel.textContent = 'Play Video';
          heroVideoToggle.setAttribute('aria-label', 'Play background video');
        }
      });
    }
  }
});
