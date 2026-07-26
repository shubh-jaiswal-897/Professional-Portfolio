/* ==========================================================================
   SHUBH JAISWAL PORTFOLIO - MAIN INTERACTIVE CONTROLLER
   ========================================================================== */

import { initZeroGravityCards, CODE_SNIPPETS } from './code-snippets.js';

// Global Web Audio Synth for Sci-Fi Sound Effects
class AudioFXEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playHover() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.02, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playClick() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.12);
  }
}

const audioEngine = new AudioFXEngine();

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Zero Gravity Floating Cards
  initZeroGravityCards();

  // 2. Custom Anti-Gravity Cursor
  initCustomCursor();

  // 3. Sound Toggle Button Listener
  initSoundToggle();

  // 4. Toast & Copy to Clipboard
  initCopyHandlers();

  // 5. Bento Grid Category Filter
  initBentoFilters();

  // 6. Project Modals & Code Viewers
  initProjectModals();

  // 7. Resume Modal
  initResumeModal();

  // 8. Contact Form Handler
  initContactForm();

  // 9. Interactive Samachar Tab Preview Widget
  initSamacharWidget();

  // 10. Nav Scroll Highlight
  initNavScroll();

  // 11. Responsive Mobile Menu
  initMobileMenu();

  // 12. Glassmorphic Preloader
  initPreloader();
});

/* CUSTOM CURSOR */
function initCustomCursor() {
  const glow = document.getElementById('cursor-glow');
  const dot = document.getElementById('cursor-dot');
  if (!glow || !dot) return;

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function renderCursor() {
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;
    glow.style.transform = `translate3d(${glowX - 200}px, ${glowY - 200}px, 0px)`;
    dot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0px)`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();
}

/* SOUND TOGGLE */
function initSoundToggle() {
  const soundBtn = document.getElementById('sound-toggle-btn');
  const soundIcon = document.getElementById('sound-icon');
  if (!soundBtn || !soundIcon) return;

  soundBtn.addEventListener('click', () => {
    audioEngine.init();
    audioEngine.enabled = !audioEngine.enabled;

    if (audioEngine.enabled) {
      soundIcon.className = 'fa-solid fa-volume-high text-cyan';
      showToast('Sci-Fi Ambient Audio Feedback Enabled!');
      audioEngine.playClick();
    } else {
      soundIcon.className = 'fa-solid fa-volume-xmark';
      showToast('Audio Feedback Muted');
    }
  });

  // Attach hover sounds to interactive elements
  document.querySelectorAll('button, a, .glass-card, .contact-item').forEach((elem) => {
    elem.addEventListener('mouseenter', () => audioEngine.playHover());
  });
}

/* TOAST NOTIFICATION SYSTEM */
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const msgElem = document.getElementById('toast-message');
  if (!toast || !msgElem) return;

  msgElem.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

function initCopyHandlers() {
  document.querySelectorAll('[data-copy]').forEach((elem) => {
    elem.addEventListener('click', () => {
      const textToCopy = elem.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy);
        audioEngine.playClick();
        showToast(`Copied "${textToCopy}" to clipboard!`);
      }
    });
  });

  // Snippet Copy Buttons
  document.querySelectorAll('.copy-snippet-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const snippetKey = btn.getAttribute('data-snippet');
      const code = CODE_SNIPPETS[snippetKey];
      if (code) {
        navigator.clipboard.writeText(code);
        audioEngine.playClick();
        showToast(`Copied ${snippetKey.toUpperCase()} snippet!`);
      }
    });
  });
}

/* BENTO GRID FILTERS */
function initBentoFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.bento-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      audioEngine.playClick();

      const filter = btn.getAttribute('data-filter');

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category') || '';
        if (filter === 'all' || cat.includes(filter)) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            if (!btn.classList.contains('active') || filter !== 'all') {
              card.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });
}

/* PROJECT DEMO MODALS */
const PROJECT_DETAILS = {
  samachar: {
    title: 'Samachar India — News Aggregator Platform',
    category: 'Django Full-Stack & News API',
    description: `Samachar India is a high-speed news aggregation web platform engineered with Python and Django backend. It automatically fetches and categorizes top national and international news into Politics, Business, Tech, and Sports. Features include live search, breaking news ticker, bookmarking articles, and responsive spatial layout.`,
    tech: ['Python', 'Django', 'SQLite3', 'HTML5', 'CSS3', 'JavaScript', 'REST API'],
    highlights: [
      'Categorized feeds (Politics, Business, Tech, Sports)',
      'Automated headline caching for sub-millisecond load times',
      'Clean readable article reader with dark theme focus'
    ]
  },
  inventory: {
    title: 'Inventory Management System — Restaurant POS & Billing',
    category: 'Enterprise POS & Inventory App',
    description: `Full-featured restaurant POS application engineered using Django, SQLite, and Bootstrap. Built with strict role-based access control (RBAC) allowing Admins, Cashiers, and Kitchen Managers tailored views. Handles real-time bill calculations with GST, table occupation status, and automated inventory stock alerts.`,
    tech: ['Python', 'Django', 'SQLite', 'Bootstrap 5', 'RBAC Security', 'JavaScript'],
    highlights: [
      'Role-based access control for Cashiers, Kitchen, & Admins',
      'Instant tax-inclusive bill generation & receipt print format',
      'Real-time ingredient inventory tracking and low stock warnings'
    ]
  },
  bigmart: {
    title: 'Big Mart — E-Commerce Web Application',
    category: 'Full-Stack E-Commerce & REST APIs',
    description: `Scalable e-commerce platform offering product discovery, search filtering, user authentication, cart management, and order checkout. Features dynamic REST APIs built with Django REST Framework consumed by a modern frontend UI.`,
    tech: ['Python', 'Django', 'React JS', 'Django REST Framework', 'SQLite3'],
    highlights: [
      'Dynamic product catalog search & instant filtering',
      'Customer order creation & tracking workflow',
      'RESTful endpoints for catalog, auth, and order status'
    ]
  }
};

function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body-content');
  const closeBtn = document.getElementById('modal-close');

  if (!modal || !modalBody) return;

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      const proj = PROJECT_DETAILS[projKey];
      if (!proj) return;

      audioEngine.playClick();
      modalBody.innerHTML = `
        <div class="badge-tag glass-tag" style="margin-bottom:0.75rem;">
          <i class="fa-solid fa-code text-cyan"></i>
          <span>${proj.category}</span>
        </div>
        <h2 style="font-size:2rem; margin-bottom:1rem; color:#FFFFFF;">${proj.title}</h2>
        <p style="color:var(--text-muted); line-height:1.6; margin-bottom:1.5rem;">${proj.description}</p>
        
        <h4 style="font-size:1.1rem; color:var(--cyan-electric); margin-bottom:0.5rem;">Key Technical Features:</h4>
        <ul style="padding-left:1.25rem; color:var(--slate-silver); margin-bottom:1.5rem; line-height:1.7;">
          ${proj.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>

        <h4 style="font-size:1.1rem; color:var(--violet-neon); margin-bottom:0.5rem;">Tech Stack Used:</h4>
        <div class="bento-tech-row" style="margin-bottom:2rem;">
          ${proj.tech.map(t => `<span class="bento-tech-tag">${t}</span>`).join('')}
        </div>

        <div style="display:flex; gap:1rem;">
          <a href="#contact" class="cta-btn primary-glass-btn" onclick="document.getElementById('project-modal').classList.add('hidden')">
            <span>Inquire About Source Code</span>
            <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      `;
      modal.classList.remove('hidden');
    });
  });

  document.querySelectorAll('.view-code-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      const snippet = CODE_SNIPPETS[projKey === 'inventory' ? 'django' : projKey === 'samachar' ? 'python' : 'java'];
      
      audioEngine.playClick();
      modalBody.innerHTML = `
        <div class="badge-tag glass-tag" style="margin-bottom:0.75rem;">
          <i class="fa-solid fa-file-code text-violet"></i>
          <span>Code Architecture Preview</span>
        </div>
        <h2 style="font-size:1.75rem; margin-bottom:1rem; color:#FFFFFF;">Backend Implementation Snippet</h2>
        <pre class="code-content" style="background:rgba(0,0,0,0.6); padding:1.25rem; border-radius:12px; font-size:0.85rem; max-height:350px; overflow-y:auto; border:1px solid rgba(0,240,255,0.2);"><code style="color:#E2E8F0;">${escapeHtml(snippet)}</code></pre>
      `;
      modal.classList.remove('hidden');
    });
  });

  closeBtn?.addEventListener('click', () => {
    audioEngine.playClick();
    modal.classList.add('hidden');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
    }
  });
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* RESUME MODAL */
function initResumeModal() {
  const resumeBtn = document.getElementById('resume-btn');
  const modal = document.getElementById('resume-modal');
  const closeBtn = document.getElementById('resume-close');
  const downloadBtn = document.getElementById('download-pdf-btn');

  if (!resumeBtn || !modal) return;

  resumeBtn.addEventListener('click', () => {
    audioEngine.playClick();
    modal.classList.remove('hidden');
  });

  closeBtn?.addEventListener('click', () => {
    audioEngine.playClick();
    modal.classList.add('hidden');
  });

  downloadBtn?.addEventListener('click', () => {
    audioEngine.playClick();
    showToast('Downloading Shubh Jaiswal Resume (PDF)...');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
}

/* CONTACT FORM */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    audioEngine.playClick();

    const name = document.getElementById('form-name')?.value || 'Friend';
    const email = document.getElementById('form-email')?.value;
    const subject = document.getElementById('form-subject')?.value;
    const message = document.getElementById('form-message')?.value;
    const submitBtn = document.getElementById('submit-btn');

    // Show sending state
    if (submitBtn) {
      submitBtn.disabled = true;
      const btnSpan = submitBtn.querySelector('.btn-content span');
      if (btnSpan) btnSpan.textContent = 'Sending Message...';
    }

    fetch('https://formsubmit.co/ajax/sj7518378908@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        subject: subject,
        message: message
      })
    })
    .then(response => response.json())
    .then(data => {
      showToast(`Thank you ${name}! Your message has been sent successfully.`);
      form.reset();
    })
    .catch(error => {
      console.error('Error submitting form:', error);
      showToast('Oops! Failed to send. Please try again or direct email.');
    })
    .finally(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        const btnSpan = submitBtn.querySelector('.btn-content span');
        if (btnSpan) btnSpan.textContent = "Let's Connect — Shubh Jaiswal";
      }
    });
  });
}

/* SAMACHAR WIDGET TAB CONTROLLER */
function initSamacharWidget() {
  const tabs = document.querySelectorAll('.widget-tab');
  const feedTitle = document.querySelector('.feed-title');
  const feedTag = document.querySelector('.feed-tag');

  const SAMPLE_HEADLINES = {
    tech: { tag: 'TECH BREAKING', title: 'India Achieves New Milestone in AI & Cloud Infrastructure Engineering' },
    politics: { tag: 'POLITICS TODAY', title: 'National IT Policy Framework Announced to Boost Developer Ecosystem' },
    business: { tag: 'MARKET WATCH', title: 'Tech Startups Raise Record Capital in Q3 Cloud & Web Services Boom' },
    sports: { tag: 'SPORTS HIGHLIGHT', title: 'National Tech Olympics Finals Announced for Engineering Graduates' }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      audioEngine.playHover();

      const key = tab.getAttribute('data-tab');
      const data = SAMPLE_HEADLINES[key];
      if (data && feedTitle && feedTag) {
        feedTag.textContent = data.tag;
        feedTitle.textContent = data.title;
      }
    });
  });
}

/* NAVIGATION SCROLL HIGHLIGHT */
function initNavScroll() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* MOBILE NAVIGATION MENU */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle the bars/xmark icon
    const icon = menuBtn.querySelector('i');
    if (icon) {
      if (navLinks.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars-staggered';
      }
    }
    audioEngine.playClick();
  });

  // Close menu on link click
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const icon = menuBtn.querySelector('i');
      if (icon) {
        icon.className = 'fa-solid fa-bars-staggered';
      }
    });
  });
}

/* PRELOADER CONTROLLER */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progress = document.querySelector('.bar-progress');
  if (!preloader) return;

  const fadeOut = () => {
    preloader.classList.add('fade-out');
  };

  const windowLoadPromise = new Promise(resolve => {
    if (document.readyState === 'complete') {
      resolve();
    } else {
      window.addEventListener('load', resolve);
    }
  });

  // Wait for both assets (load event) and all fonts/icons (document.fonts.ready) to be fully loaded
  Promise.all([
    windowLoadPromise,
    document.fonts ? document.fonts.ready : Promise.resolve()
  ]).then(() => {
    if (progress) {
      progress.style.transition = 'width 0.3s ease-out';
      progress.style.width = '100%';
    }
    setTimeout(fadeOut, 300);
  }).catch(() => {
    fadeOut();
  });

  // Fallback: don't let the user wait more than 3.5 seconds under any circumstances
  setTimeout(fadeOut, 3500);
}
