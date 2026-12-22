/* ==========================================================================
   Mani & Jinu — Digital Wedding Card Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initDoors();
  initScrollReveal();
  initDressCodeModal();
  initCalendarDownload();
  initCountdown();
  initRsvpForm();
  initPetalsCanvas();
  initAmbientMusic();
  initTimelinePearl();
});

/* --------------------------------------------------------------------------
   1. Opening Sage Green Doors
   -------------------------------------------------------------------------- */
let musicController = null;

function initDoors() {
  const doorOverlay = document.getElementById('door-overlay');
  if (!doorOverlay) return;

  const openDoors = () => {
    if (doorOverlay.classList.contains('is-opening')) return;
    doorOverlay.classList.add('is-opening');
    document.body.classList.remove('doors-locked');

    if (musicController && !musicController.isPlaying()) {
      musicController.start();
    }

    setTimeout(() => {
      doorOverlay.classList.add('is-opened');
      window.dispatchEvent(new Event('scroll'));
    }, 950);
  };

  doorOverlay.addEventListener('click', openDoors);
  doorOverlay.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openDoors();
    }
  });
}

/* --------------------------------------------------------------------------
   2. Scroll Reveal
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const sections = document.querySelectorAll('.reveal');
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   3. Dress Code Modal (Pale Yellow & Sage Green Theme)
   -------------------------------------------------------------------------- */
const DRESS_CODE_DATA = {
  men: {
    title: 'Men’s Attire',
    description:
      'Classic tailored suits, linen blazers, or crisp kurtas in soothing sage green, olive, cream, and soft butter-yellow accents.',
    swatches: [
      { label: 'Sage Mist', hex: '#8fa682' },
      { label: 'Olive Moss', hex: '#5e7753' },
      { label: 'Ivory Linen', hex: '#f8f3dc' },
      { label: 'Butter Cream', hex: '#f1df9a' }
    ],
    tips: [
      'Sage or olive linen suits paired with an ivory shirt',
      'Warm cream mundu / kurta with a pale yellow or sage pocket square',
      'Tan, cognac, or classic espresso leather footwear'
    ]
  },
  women: {
    title: 'Women’s Attire',
    description:
      'Graceful silk sarees, organza drapes, lehengas, or evening gowns in pale butter-yellow, pastel lemon, and botanical sage green.',
    swatches: [
      { label: 'Pale Yellow', hex: '#f3e4a8' },
      { label: 'Soft Lemon', hex: '#f8efc4' },
      { label: 'Sage Leaf', hex: '#94aa87' },
      { label: 'Gold Thread', hex: '#c8ad67' }
    ],
    tips: [
      'Tissue kasavu, pastel yellow silk, or sage organza sarees',
      'Pearl, antique gold, or delicate floral jewellery accents',
      'Breathable flowing silhouettes ideal for Kerala’s festive evenings'
    ]
  },
  kids: {
    title: 'Kids’ Attire',
    description:
      'Playful, comfortable festive outfits blending butter-yellow florals, soft ivory linen, and gentle sage green tones.',
    swatches: [
      { label: 'Buttercup', hex: '#f5e6ab' },
      { label: 'Cream Silk', hex: '#faf5df' },
      { label: 'Sprout Green', hex: '#a5b89a' },
      { label: 'Warm Gold', hex: '#d6c080' }
    ],
    tips: [
      'Pastel yellow frocks, pattu pavadai, or floral linen dresses',
      'Sage green waistcoats or crisp ivory shirt & trouser sets',
      'Soft comfortable shoes ready for dancing and celebration'
    ]
  }
};

function initDressCodeModal() {
  const modal = document.getElementById('dresscode-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const titleEl = document.getElementById('modal-title');
  const descEl = document.getElementById('modal-description');
  const swatchesEl = document.getElementById('modal-swatches');
  const tipsEl = document.getElementById('modal-tips');

  if (!modal) return;

  const openModal = (group) => {
    const data = DRESS_CODE_DATA[group];
    if (!data) return;

    titleEl.textContent = data.title;
    descEl.textContent = data.description;

    swatchesEl.innerHTML = data.swatches
      .map(
        (s) => `
      <div class="swatch-item">
        <span class="swatch-dot" style="background:${s.hex}"></span>
        <span class="swatch-label">${s.label}</span>
      </div>`
      )
      .join('');

    tipsEl.innerHTML = data.tips.map((t) => `<li>${t}</li>`).join('');
    modal.classList.remove('hidden');
  };

  const closeModal = () => modal.classList.add('hidden');

  document.querySelectorAll('.dresscode-card').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.group));
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

/* --------------------------------------------------------------------------
   4. Calendar (.ics) Download for Wedding & Reception
   -------------------------------------------------------------------------- */
function initCalendarDownload() {
  const btn = document.getElementById('download-ics-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ManiAndJinu//WeddingInvitation//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:mani-jinu-wedding-20270124@weddingcard',
      'DTSTAMP:20261211T090000Z',
      'DTSTART:20270124T060000Z',
      'DTEND:20270124T080000Z',
      'SUMMARY:Wedding Ceremony of Mani & Jinu',
      "LOCATION:St. Mary's Orthodox Cathedral, Mannookkunnu, Mulakulam (South), Diocese of Kandanad (West)",
      'DESCRIPTION:"And now these three remain: faith, hope and love. But the greatest of these is love." — 1 Corinthians 13:13. Wedding Ceremony at 11:30 AM.',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:mani-jinu-reception-20270124@weddingcard',
      'DTSTAMP:20261211T090000Z',
      'DTSTART:20270124T080000Z',
      'DTEND:20270124T120000Z',
      'SUMMARY:Wedding Reception — Mani & Jinu',
      'LOCATION:Marian Convention Centre, Thazhathupally, Kaduthuruthy, Kottayam',
      'DESCRIPTION:Reception from 1:30 PM onwards.',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Mani-and-Jinu-Wedding-Dates.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
}

/* --------------------------------------------------------------------------
   4b. Live Wedding Countdown (24 January 2027, 11:30 AM IST)
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const statusEl = document.getElementById('cd-status');
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetTime = new Date('2027-01-24T11:30:00+05:30').getTime();
  const pad = (n) => String(n).padStart(2, '0');

  const update = () => {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      if (statusEl) statusEl.classList.remove('hidden');
      return false;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
    return true;
  };

  if (update()) {
    const timer = setInterval(() => {
      if (!update()) clearInterval(timer);
    }, 1000);
  }
}

/* --------------------------------------------------------------------------
   5. Interactive RSVP Options & Google Sheets Integration
   -------------------------------------------------------------------------- */
// Google Apps Script Web App URL for Sheet Integration:
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw3xs_np5vPsV9tJ9sa2QTy60p7tIEW-yUgsx23y0qhVulbOd98uiLk0N5DA0i0IwlxXw/exec';

function initRsvpForm() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const nameInput = document.getElementById('rsvp-name');
  const radios = form.querySelectorAll('input[name="attendance"]');
  const noteText = document.getElementById('rsvp-note-text');
  const submitBtn = document.getElementById('rsvp-submit-btn');
  const statusEl = document.getElementById('rsvp-status');

  const STORAGE_NAME_KEY = 'mani_jinu_rsvp_name';
  const STORAGE_CHOICE_KEY = 'mani_jinu_rsvp_choice';

  const updateMessage = (value) => {
    if (!noteText) return;
    if (value === 'coming') {
      noteText.textContent = 'We look forward to celebrating with you! ✨';
    } else {
      noteText.textContent = 'You will be dearly missed & in our prayers! 🤍';
    }
  };

  // Restore saved details from previous visit
  try {
    const savedName = localStorage.getItem(STORAGE_NAME_KEY);
    if (savedName && nameInput) {
      nameInput.value = savedName;
    }
    const savedChoice = localStorage.getItem(STORAGE_CHOICE_KEY);
    if (savedChoice) {
      const matchRadio = form.querySelector(`input[name="attendance"][value="${savedChoice}"]`);
      if (matchRadio) {
        matchRadio.checked = true;
        updateMessage(savedChoice);
      }
    }
  } catch {}

  // Radio button change listener
  radios.forEach((radio) => {
    radio.addEventListener('change', () => {
      updateMessage(radio.value);
    });
  });

  // Clear error highlight on input typing
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      nameInput.classList.remove('input-error');
      if (statusEl && statusEl.classList.contains('is-error')) {
        statusEl.className = 'rsvp-status-msg';
        statusEl.textContent = '';
      }
    });
  }

  // Handle Form Submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) {
      if (nameInput) {
        nameInput.classList.add('input-error');
        nameInput.focus();
      }
      showStatus('Please enter your name to confirm your RSVP.', 'error');
      return;
    }

    const selectedRadio = form.querySelector('input[name="attendance"]:checked');
    const attendanceValue = selectedRadio ? selectedRadio.value : 'coming';
    const attendanceLabel = attendanceValue === 'coming' ? 'I will be coming' : "I won't be able to make it";

    // Set Loading State
    setLoading(true);

    const payload = {
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      name: name,
      attendance: attendanceLabel
    };

    try {
      if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.trim() !== '') {
        // Send to Google Sheets via Apps Script Web App
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: JSON.stringify(payload)
        });
      }

      // Save locally
      try {
        localStorage.setItem(STORAGE_NAME_KEY, name);
        localStorage.setItem(STORAGE_CHOICE_KEY, attendanceValue);
      } catch {}

      if (attendanceValue === 'coming') {
        showStatus(`Thank you, ${name}! Your RSVP has been confirmed. We can't wait to celebrate with you! ✨`, 'success');
      } else {
        showStatus(`Thank you, ${name}. Your response has been recorded. You will be dearly missed! 🤍`, 'success');
      }
    } catch (err) {
      console.error('RSVP submission error:', err);
      showStatus('Something went wrong. Please try again or let us know directly.', 'error');
    } finally {
      setLoading(false);
    }
  });

  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    if (isLoading) {
      submitBtn.classList.add('is-loading');
    } else {
      submitBtn.classList.remove('is-loading');
    }
  }

  function showStatus(msg, type) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = `rsvp-status-msg is-visible is-${type}`;
  }
}

/* --------------------------------------------------------------------------
   6. Ambient Floating Pale-Yellow & Sage Petals
   -------------------------------------------------------------------------- */
function initPetalsCanvas() {
  const canvas = document.getElementById('petals-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const colors = [
    'rgba(243, 228, 168, 0.52)',
    'rgba(255, 250, 224, 0.55)',
    'rgba(165, 184, 154, 0.35)'
  ];

  const petals = Array.from({ length: 16 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 3 + Math.random() * 4.5,
    speedY: 0.25 + Math.random() * 0.45,
    speedX: -0.25 + Math.random() * 0.5,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.015,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  const tick = () => {
    ctx.clearRect(0, 0, width, height);
    petals.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.y * 0.012) * 0.25;
      p.angle += p.spin;

      if (p.y > height + 16) {
        p.y = -16;
        p.x = Math.random() * width;
      }
      if (p.x > width + 16) p.x = -16;
      if (p.x < -16) p.x = width + 16;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

/* --------------------------------------------------------------------------
   7. Background Wedding Music (MP3 Audio Player)
   -------------------------------------------------------------------------- */
function initAmbientMusic() {
  const toggleBtn = document.getElementById('sound-toggle');
  const iconOff = document.getElementById('icon-sound-off');
  const iconOn = document.getElementById('icon-sound-on');
  if (!toggleBtn) return;

  const audio = new Audio('assets/wedding-music.mp3?v=2');
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.6;

  let playing = false;

  const updateIcon = () => {
    toggleBtn.setAttribute('aria-pressed', String(playing));
    iconOff.classList.toggle('hidden', playing);
    iconOn.classList.toggle('hidden', !playing);
  };

  audio.addEventListener('play', () => {
    playing = true;
    updateIcon();
  });

  audio.addEventListener('pause', () => {
    playing = false;
    updateIcon();
  });

  const start = () => {
    if (playing) return;
    playing = true;
    updateIcon();

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        playing = false;
        updateIcon();
      });
    }
  };

  const stop = () => {
    playing = false;
    audio.pause();
    updateIcon();
  };

  toggleBtn.addEventListener('click', () => {
    if (playing) {
      stop();
    } else {
      start();
    }
  });

  musicController = {
    start,
    stop,
    isPlaying: () => playing
  };
}

/* --------------------------------------------------------------------------
   8. Interactive Timeline Pearl Slider (Scroll Animated)
   -------------------------------------------------------------------------- */
function initTimelinePearl() {
  const wrapper = document.querySelector('.timeline-wrapper');
  const pearl = document.getElementById('timelineMovingPearl');
  if (!wrapper || !pearl) return;

  let startY = 14;
  let endY = 350;
  let ticking = false;

  function measureStops() {
    const wrapH = wrapper.offsetHeight || wrapper.clientHeight || 360;
    startY = 14;
    // Travel all the way down to the very bottom of the dotted line
    endY = Math.max(startY + 200, wrapH - 14);
  }

  function update() {
    ticking = false;
    measureStops();

    const rect = wrapper.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;

    // Slide starts as top of timeline enters the screen (~75% vh)
    // Finishes all the way at the bottom of the line as user scrolls through the section
    const startScroll = vh * 0.75;
    const endScroll = vh * 0.40 - (rect.height * 0.75);

    const scrollSpan = startScroll - endScroll;
    let progress = 0;
    if (scrollSpan > 0) {
      progress = (startScroll - rect.top) / scrollSpan;
      progress = Math.max(0, Math.min(1, progress));
    }

    const currentY = startY + progress * (endY - startY);
    pearl.style.top = `${currentY.toFixed(1)}px`;
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('touchmove', requestTick, { passive: true });
  window.addEventListener('wheel', requestTick, { passive: true });
  window.addEventListener('resize', () => {
    measureStops();
    requestTick();
  });

  // Re-measure after initial layout and resource loads
  measureStops();
  update();
  window.addEventListener('load', () => {
    measureStops();
    update();
  });
  setTimeout(() => {
    measureStops();
    update();
  }, 300);
  setTimeout(() => {
    measureStops();
    update();
  }, 1000);
}


