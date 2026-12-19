/* ==========================================================================
   THE HELLO, WORLD GRIMOIRE — Vanilla JS
   Easy-to-edit Project Data | Dust Particles | Parallax | 3D Tilt | Easter Egg
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PROJECT ARCHIVE DATA (Edit this array to update your portfolio!)
     ------------------------------------------------------------------------
     Fields:
     - id: unique string
     - category: 'web' (left column) or 'video' (right column)
     - roman: folio index shown on the card
     - title: project name
     - role: discipline subtitle
     - year: year completed
     - summary: short 1–2 sentence description
     - details: longer description shown in the folio modal
     - metrics: highlight stat or outcome badge
     - tags: array of 2–3 short skill tags
     - url: live link (set to '#' to open the folio inspection modal only)
     - thumbnail: optional path to a card/modal thumbnail image (e.g. 'assets/codex-thumb.webp')
     - previewVideo: optional path to a short muted .mp4/.webm loop (video cards)
     - art: artwork preset ('codex', 'nocturne', 'vesper', 'documentary', 'thumbnails', 'motion')
  ------------------------------------------------------------------------ */
  const PROJECTS = [
    // LEFT COLUMN — WEB DESIGN & CUSTOM CODE
    {
      id: 'codex-saas',
      category: 'web',
      roman: 'I',
      title: 'Codex — Editorial Notes Platform',
      role: 'Web Design & Front-End',
      year: '2026',
      summary:
        'A distraction-free browser writing environment built with a Swiss grid, keyboard-first flows, and sub-second page loads.',
      details:
        'Designed and hand-coded from blank canvas to production deployment. Engineered a custom zero-dependency markdown previewer, fluid typography scale, and accessible dark theme that scored 100 across Lighthouse Performance and Accessibility.',
      metrics: '99 Lighthouse Score',
      tags: ['UI Design', 'Vanilla JS', 'Design System'],
      url: '#',
      thumbnail: '', // Optional: e.g. 'assets/codex-thumb.webp'
      art: 'codex',
    },
    {
      id: 'nocturne-audio',
      category: 'web',
      roman: 'II',
      title: 'Nocturne Audio — Boutique Synth Store',
      role: 'Interface & Custom Code',
      year: '2025',
      summary:
        'An atmospheric product showcase for analog synthesizers featuring tactile sound previews and bespoke micro-interactions.',
      details:
        'Crafted a bold, conversion-focused storefront combining minimalist editorial layouts with Web Audio API interactive sample pads. Reduced bundle size by 74% compared to the client’s previous theme.',
      metrics: '+38% Conversion Lift',
      tags: ['E-Commerce', 'HTML / CSS', 'Motion UI'],
      url: '#',
      thumbnail: '', // Optional: e.g. 'assets/nocturne-thumb.webp'
      art: 'nocturne',
    },
    {
      id: 'vesper-studio',
      category: 'web',
      roman: 'III',
      title: 'Vesper — Independent Film Collective',
      role: 'Art Direction & Build',
      year: '2025',
      summary:
        'A cinema-inspired studio portfolio pairing asymmetric film frames with buttery 60fps scroll choreography.',
      details:
        'Built an ultra-lean static site with custom video-hover reels, responsive grid typography, and seamless archive filtering so producers can screen reels without waiting on heavy frameworks.',
      metrics: '0.6s First Paint',
      tags: ['Art Direction', 'Responsive Grid', 'Deployment'],
      url: '#',
      thumbnail: '', // Optional: e.g. 'assets/vesper-thumb.webp'
      art: 'vesper',
    },

    // RIGHT COLUMN — VIDEO EDITING, THUMBNAILS & MOTION GRAPHICS
    {
      id: 'kinetic-doc',
      category: 'video',
      roman: 'I',
      title: 'The Architecture of Silence — Mini-Doc',
      role: 'Lead Video Editor',
      year: '2026',
      summary:
        'A 22-minute documentary essay paced with rhythmic cuts, layered foley, and bespoke kinetic chapter cards.',
      details:
        'Handled full offline/online edit, sound design, and color grade. Structured the opening 45-second cold open to hold 78% audience retention through the first act.',
      metrics: '2.4M+ Organic Views',
      tags: ['Documentary Edit', 'Sound Design', 'Pacing'],
      url: '#',
      thumbnail: '', // Optional: e.g. 'assets/doc-thumb.webp'
      previewVideo: '', // Add e.g. 'assets/doc-preview.mp4' to play a real video on hover
      art: 'documentary',
    },
    {
      id: 'creator-thumbnails',
      category: 'video',
      roman: 'II',
      title: 'High-CTR Thumbnail Suite — Tech Creator',
      role: 'Thumbnail Designer',
      year: '2025',
      summary:
        'A visual overhaul of 24 YouTube thumbnails built around instant focal contrast, clean silhouette staging, and curiosity gaps.',
      details:
        'Established a repeatable visual language balancing bold color contrast with minimal text (3 words max). A/B tested compositions lifted channel average click-through rate from 4.8% to 9.1%.',
      metrics: '9.1% Avg CTR',
      tags: ['Thumbnails', 'Visual Hierarchy', 'A/B Strategy'],
      url: '#',
      thumbnail: '', // Optional: e.g. 'assets/thumbnails-thumb.webp'
      previewVideo: '',
      art: 'thumbnails',
    },
    {
      id: 'arcane-motion',
      category: 'video',
      roman: 'III',
      title: 'Arcane Type — Broadcast Motion Package',
      role: 'Motion Graphics Artist',
      year: '2025',
      summary:
        'A modular toolkit of kinetic typography intros, lower thirds, and seamless geometric transitions for creator channels.',
      details:
        'Designed and animated 18 reusable motion graphics templates with ease-out-expo curves, paper-grain textures, and crisp audio cues for rapid turnaround in live production workflows.',
      metrics: '18 Reusable Templates',
      tags: ['Motion Graphics', 'Kinetic Type', 'After Effects'],
      url: '#',
      thumbnail: '', // Optional: e.g. 'assets/motion-thumb.webp'
      previewVideo: '',
      art: 'motion',
    },
  ];

  /* ------------------------------------------------------------------------
     1B. AUDIO TRACKS DATA (Loaded from ./assets/)
     ------------------------------------------------------------------------
     - file: exact filename inside ./assets/
     - explicit: true if the track contains explicit lyrics
     - cover: { bg, accent, ink, motif } for bespoke SVG cover art
     - coverImage: optional path to a custom .jpg/.png/.webp cover
  ------------------------------------------------------------------------ */
  const AUDIO_TRACKS = [
    {
      id: 'tame-let-it-happen',
      title: 'Let It Happen',
      artist: 'Tame Impala',
      file: 'Tame Impala - Let It Happen (Official Video).mp3',
      explicit: false,
      cover: { bg: '#161b26', accent: '#a22c29', ink: '#b9baa3', motif: 'rings' },
    },
    {
      id: 'laufey-from-the-start',
      title: 'From The Start',
      artist: 'Laufey',
      file: 'Laufey - From The Start (Official Music Video).mp3',
      explicit: false,
      cover: { bg: '#1f1716', accent: '#b9baa3', ink: '#a22c29', motif: 'vinyl' },
    },
    {
      id: 'taaron-se',
      title: 'Taaron Se',
      artist: 'Indie',
      file: 'Taaron Se.mp3',
      explicit: false,
      cover: { bg: '#0c1520', accent: '#1b4965', ink: '#b9baa3', motif: 'stars' },
    },
    {
      id: 'kanye-flashing-lights',
      title: 'Flashing Lights (Alt Intro)',
      artist: 'Kanye West',
      file: 'Kanye West - Flashing Lights (Alternate Intro).mp3',
      explicit: true,
      cover: { bg: '#171018', accent: '#a22c29', ink: '#d6d5c9', motif: 'bars' },
    },
    {
      id: 'tame-dracula',
      title: 'Dracula',
      artist: 'Tame Impala',
      file: 'Tame Impala - Dracula (Official Video).mp3',
      explicit: false,
      cover: { bg: '#140b0e', accent: '#a22c29', ink: '#b9baa3', motif: 'sigil' },
    },
    {
      id: 'dracula-pinched',
      title: 'Dracula × Gorillaz (Pinched)',
      artist: 'Tame Impala & Gorillaz',
      file: 'Dracula - Tame Impala -26 Gorillaz (PINCHED Music Video Animation).mp3',
      explicit: false,
      cover: { bg: '#0e1920', accent: '#1b4965', ink: '#b9baa3', motif: 'sigil' },
    },
    {
      id: 'tame-loser',
      title: 'Loser',
      artist: 'Tame Impala',
      file: 'Tame Impala - Loser.mp3',
      explicit: false,
      cover: { bg: '#18141c', accent: '#a22c29', ink: '#b9baa3', motif: 'rings' },
    },
    {
      id: 'laufey-falling-behind',
      title: 'Falling Behind',
      artist: 'Laufey',
      file: 'Laufey - Falling Behind (Official Audio).mp3',
      explicit: false,
      cover: { bg: '#1a1514', accent: '#b9baa3', ink: '#1b4965', motif: 'vinyl' },
    },
    {
      id: 'laufey-lover-girl',
      title: 'Lover Girl',
      artist: 'Laufey',
      file: 'Laufey - Lover Girl.mp3',
      explicit: false,
      cover: { bg: '#1d1216', accent: '#a22c29', ink: '#b9baa3', motif: 'vinyl' },
    },
    {
      id: 'krsna-hola-amigo',
      title: 'Hola Amigo',
      artist: 'KR$NA ft. Seedhe Maut',
      file: 'KR$NA ft. Seedhe Maut - Hola Amigo Official Music Video.mp3',
      explicit: true,
      cover: { bg: '#160c0c', accent: '#a22c29', ink: '#b9baa3', motif: 'prism' },
    },
    {
      id: 'sm-khatta-flow',
      title: 'Khatta Flow',
      artist: 'Seedhe Maut ft. KR$NA',
      file: 'Khatta Flow - Seedhe Maut ft KR$NA.mp3',
      explicit: true,
      cover: { bg: '#120b0d', accent: '#a22c29', ink: '#d6d5c9', motif: 'prism' },
    },
    {
      id: 'sm-raat-ki-rani',
      title: 'Raat Ki Rani',
      artist: 'Seedhe Maut',
      file: 'Seedhe Maut - Raat ki Rani Shakti dl91.mp3',
      explicit: true,
      cover: { bg: '#10141c', accent: '#a22c29', ink: '#b9baa3', motif: 'stars' },
    },
    {
      id: 'kodak-king-sm',
      title: 'KODAK',
      artist: 'King & Seedhe Maut',
      file: 'KODAK King -26 @SeedheMaut MM Official Music Video.mp3',
      explicit: true,
      cover: { bg: '#191112', accent: '#a22c29', ink: '#b9baa3', motif: 'bars' },
    },
    {
      id: 'don-toliver-e85',
      title: 'E85',
      artist: 'Don Toliver',
      file: 'Don Toliver - E85 [Official Visualizer].mp3',
      explicit: true,
      cover: { bg: '#101722', accent: '#1b4965', ink: '#b9baa3', motif: 'bars' },
    },
    {
      id: 'in-the-pool',
      title: 'In The Pool',
      artist: 'Kensuke Ushio',
      file: 'in the pool.mp3',
      explicit: false,
      cover: { bg: '#0c1b24', accent: '#1b4965', ink: '#b9baa3', motif: 'wave' },
    },
    {
      id: 'stranger-than-heaven',
      title: 'Stranger Than Heaven',
      artist: 'Remake',
      file: 'STRANGER THAN HEAVEN but we remade the whole song.mp3',
      explicit: false,
      cover: { bg: '#141219', accent: '#a22c29', ink: '#b9baa3', motif: 'sigil' },
    },
    {
      id: 'champakali',
      title: 'Champakali',
      artist: 'Indie',
      file: 'Champakali.mp3',
      explicit: false,
      cover: { bg: '#171812', accent: '#b9baa3', ink: '#a22c29', motif: 'stars' },
    },
    {
      id: 'pyari-amaanat',
      title: 'Pyari Amaanat',
      artist: 'Indie',
      file: 'Pyari Amaanat.mp3',
      explicit: false,
      cover: { bg: '#191513', accent: '#a22c29', ink: '#b9baa3', motif: 'stars' },
    },
    {
      id: 'rakhlo-tum-chupaake',
      title: 'Rakhlo Tum Chupaake',
      artist: 'Indie',
      file: 'Rakhlo Tum Chupaake.mp3',
      explicit: false,
      cover: { bg: '#11161e', accent: '#1b4965', ink: '#b9baa3', motif: 'wave' },
    },
    {
      id: 'knaan-bang-bang',
      title: 'Bang Bang',
      artist: "K'NAAN ft. Adam Levine",
      file: 'KNAAN - Bang Bang (Official Music Video) ft. Adam Levine.mp3',
      explicit: false,
      cover: { bg: '#181412', accent: '#a22c29', ink: '#b9baa3', motif: 'prism' },
    },
  ];

  /* ------------------------------------------------------------------------
     2. REDUCED MOTION & ENVIRONMENT DETECTION
  ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  // Strict palette values for Canvas & SVG rendering
  const PALETTE = {
    ink: '#0a100d',
    parchment: '#b9baa3',
    blue: '#2f6690',
    red: '#a22c29',
    deepRed: '#902923',
  };

  /* ------------------------------------------------------------------------
     3. BESPOKE GEOMETRIC SVG ARTWORK GENERATOR (Zero Broken Image Links)
  ------------------------------------------------------------------------ */
  function getProjectArtworkSVG(artType) {
    const common = 'viewBox="0 0 480 270" width="480" height="270" aria-hidden="true" class="project-card__art"';

    switch (artType) {
      case 'codex':
        return `
          <svg ${common}>
            <rect width="480" height="270" fill="${PALETTE.ink}" />
            <rect x="44" y="34" width="392" height="202" fill="none" stroke="${PALETTE.parchment}" stroke-width="1" opacity="0.45" />
            <line x1="154" y1="34" x2="154" y2="236" stroke="${PALETTE.parchment}" stroke-width="1" opacity="0.35" />
            <rect x="64" y="58" width="70" height="8" fill="${PALETTE.red}" />
            <rect x="64" y="80" width="54" height="4" fill="${PALETTE.parchment}" opacity="0.5" />
            <rect x="64" y="94" width="64" height="4" fill="${PALETTE.parchment}" opacity="0.35" />
            <rect x="64" y="108" width="48" height="4" fill="${PALETTE.parchment}" opacity="0.35" />
            <rect x="180" y="60" width="160" height="14" fill="${PALETTE.parchment}" />
            <rect x="180" y="92" width="224" height="5" fill="${PALETTE.parchment}" opacity="0.55" />
            <rect x="180" y="108" width="200" height="5" fill="${PALETTE.parchment}" opacity="0.45" />
            <rect x="180" y="124" width="212" height="5" fill="${PALETTE.parchment}" opacity="0.35" />
            <rect x="180" y="156" width="104" height="56" fill="${PALETTE.red}" opacity="0.85" />
            <rect x="298" y="156" width="106" height="56" fill="none" stroke="${PALETTE.parchment}" stroke-width="1" />
            <circle cx="351" cy="184" r="14" fill="none" stroke="${PALETTE.blue}" stroke-width="2" />
          </svg>`;

      case 'nocturne':
        return `
          <svg ${common}>
            <rect width="480" height="270" fill="${PALETTE.ink}" />
            <circle cx="240" cy="135" r="88" fill="none" stroke="${PALETTE.parchment}" stroke-width="1" opacity="0.35" />
            <circle cx="240" cy="135" r="56" fill="none" stroke="${PALETTE.red}" stroke-width="1.5" />
            <path d="M40 135 Q 110 55, 175 135 T 310 135 T 440 135" fill="none" stroke="${PALETTE.parchment}" stroke-width="1.5" />
            <path d="M40 135 Q 110 195, 175 135 T 310 135 T 440 135" fill="none" stroke="${PALETTE.blue}" stroke-width="1.2" opacity="0.85" />
            <rect x="208" y="198" width="64" height="16" fill="${PALETTE.red}" />
            <circle cx="240" cy="135" r="6" fill="${PALETTE.parchment}" />
          </svg>`;

      case 'vesper':
        return `
          <svg ${common}>
            <rect width="480" height="270" fill="${PALETTE.ink}" />
            <rect x="36" y="42" width="128" height="186" fill="${PALETTE.red}" opacity="0.9" />
            <rect x="176" y="42" width="128" height="186" fill="none" stroke="${PALETTE.parchment}" stroke-width="1" />
            <rect x="316" y="42" width="128" height="186" fill="${PALETTE.blue}" opacity="0.85" />
            <line x1="176" y1="42" x2="304" y2="228" stroke="${PALETTE.parchment}" stroke-width="0.8" opacity="0.5" />
            <line x1="304" y1="42" x2="176" y2="228" stroke="${PALETTE.parchment}" stroke-width="0.8" opacity="0.5" />
            <circle cx="240" cy="135" r="24" fill="${PALETTE.ink}" stroke="${PALETTE.parchment}" stroke-width="1.2" />
            <polygon points="234,125 252,135 234,145" fill="${PALETTE.parchment}" />
          </svg>`;

      case 'documentary':
        return `
          <svg ${common}>
            <rect width="480" height="270" fill="${PALETTE.ink}" />
            <rect x="30" y="28" width="420" height="166" fill="none" stroke="${PALETTE.parchment}" stroke-width="1" opacity="0.45" />
            <rect x="30" y="206" width="420" height="36" fill="none" stroke="${PALETTE.parchment}" stroke-width="1" opacity="0.35" />
            <!-- Timeline clips -->
            <rect x="38" y="214" width="110" height="20" fill="${PALETTE.blue}" />
            <rect x="156" y="214" width="144" height="20" fill="${PALETTE.red}" />
            <rect x="308" y="214" width="134" height="20" fill="${PALETTE.blue}" opacity="0.7" />
            <line x1="224" y1="200" x2="224" y2="248" stroke="${PALETTE.parchment}" stroke-width="2" />
            <!-- Cinema framing crosshair -->
            <circle cx="240" cy="111" r="42" fill="none" stroke="${PALETTE.parchment}" stroke-width="1" opacity="0.6" />
            <polygon points="231,96 258,111 231,126" fill="${PALETTE.parchment}" />
          </svg>`;

      case 'thumbnails':
        return `
          <svg ${common}>
            <rect width="480" height="270" fill="${PALETTE.ink}" />
            <polygon points="0,270 210,0 480,0 270,270" fill="${PALETTE.blue}" opacity="0.32" />
            <rect x="46" y="44" width="184" height="182" fill="${PALETTE.red}" />
            <circle cx="138" cy="118" r="36" fill="${PALETTE.ink}" stroke="${PALETTE.parchment}" stroke-width="2" />
            <path d="M98 202 Q 138 156, 178 202" fill="none" stroke="${PALETTE.parchment}" stroke-width="2" />
            <rect x="256" y="66" width="174" height="24" fill="${PALETTE.parchment}" />
            <rect x="256" y="104" width="132" height="24" fill="${PALETTE.blue}" />
            <rect x="256" y="148" width="160" height="8" fill="${PALETTE.parchment}" opacity="0.55" />
            <rect x="256" y="168" width="116" height="8" fill="${PALETTE.parchment}" opacity="0.4" />
            <circle cx="406" cy="206" r="16" fill="none" stroke="${PALETTE.parchment}" stroke-width="1.5" />
          </svg>`;

      case 'motion':
      default:
        return `
          <svg ${common}>
            <rect width="480" height="270" fill="${PALETTE.ink}" />
            <g opacity="0.9">
              <polygon points="240,36 334,135 240,234 146,135" fill="none" stroke="${PALETTE.blue}" stroke-width="2" />
              <polygon points="240,62 308,135 240,208 172,135" fill="none" stroke="${PALETTE.parchment}" stroke-width="1.2" />
              <rect x="198" y="93" width="84" height="84" fill="${PALETTE.red}" opacity="0.85" />
              <circle cx="240" cy="135" r="24" fill="${PALETTE.ink}" stroke="${PALETTE.parchment}" stroke-width="1.5" />
              <!-- Keyframe diamonds -->
              <polygon points="94,135 104,125 114,135 104,145" fill="${PALETTE.parchment}" />
              <polygon points="366,135 376,125 386,135 376,145" fill="${PALETTE.parchment}" />
              <line x1="114" y1="135" x2="146" y2="135" stroke="${PALETTE.parchment}" stroke-width="1" stroke-dasharray="4 4" />
              <line x1="334" y1="135" x2="366" y2="135" stroke="${PALETTE.parchment}" stroke-width="1" stroke-dasharray="4 4" />
            </g>
          </svg>`;
    }
  }

  function isSafeUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith('#') || trimmed.startsWith('assets/')) return true;
    try {
      const parsed = new URL(trimmed, window.location.origin);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
    } catch (_) {
      return false;
    }
  }

  function getProjectStageMedia(project) {
    if (isSafeUrl(project.thumbnail)) {
      return `<img class="project-card__thumb" src="${project.thumbnail}" alt="${project.title} thumbnail" loading="lazy" decoding="async" draggable="false" />`;
    }
    return getProjectArtworkSVG(project.art);
  }

  /* ------------------------------------------------------------------------
     4. RENDER PROJECT CARDS INTO MIRRORED WORK COLUMNS
  ------------------------------------------------------------------------ */
  function renderProjects() {
    const webContainer = document.getElementById('web-projects');
    const videoContainer = document.getElementById('video-projects');
    if (!webContainer || !videoContainer) return;

    PROJECTS.forEach((project) => {
      const isVideo = project.category === 'video';
      const card = document.createElement('article');
      card.className = `project-card project-card--${project.category}${
        project.previewVideo ? ' has-video' : ''
      }`;
      card.dataset.projectId = project.id;

      const tagsHTML = project.tags
        .map((tag) => `<li class="project-card__tag">${tag}</li>`)
        .join('');

      const videoMarkup = isSafeUrl(project.previewVideo)
        ? `<video class="project-card__video" muted loop playsinline preload="none" aria-hidden="true">
             <source src="${project.previewVideo}" type="video/mp4" />
           </video>`
        : '';

      const videoOverlayMarkup = isVideo
        ? `<div class="video-reel" aria-hidden="true">
             <div class="video-reel__top">
               <span class="video-reel__rec"><span class="video-reel__dot"></span>PREVIEW</span>
               <span>24 FPS &middot; ${project.metrics}</span>
             </div>
             <div class="video-reel__frames">
               <span class="video-reel__bar"></span>
               <span class="video-reel__bar"></span>
               <span class="video-reel__bar"></span>
               <span class="video-reel__bar"></span>
               <span class="video-reel__bar"></span>
             </div>
             <div class="video-reel__timeline">
               <div class="video-reel__progress"></div>
             </div>
           </div>`
        : '';

      card.innerHTML = `
        <div class="project-card__stage">
          ${getProjectStageMedia(project)}
          ${videoMarkup}
          ${videoOverlayMarkup}
        </div>
        <div class="project-card__meta">
          <span>Folio ${project.roman} &middot; ${project.role}</span>
          <span>${project.year}</span>
        </div>
        <h4 class="project-card__title">${project.title}</h4>
        <p class="project-card__summary">${project.summary}</p>
        <div class="project-card__footer">
          <ul class="project-card__tags" aria-label="Skills used">${tagsHTML}</ul>
          <button
            type="button"
            class="project-card__cta"
            data-open-project="${project.id}"
            aria-label="Inspect folio for ${project.title}"
          >
            Inspect <span aria-hidden="true">→</span>
          </button>
        </div>
      `;

      // Play/pause real video previews on hover if a previewVideo URL is supplied
      const videoEl = card.querySelector('.project-card__video');
      if (videoEl && !prefersReducedMotion) {
        card.addEventListener('mouseenter', () => {
          videoEl.play().catch(() => {});
        });
        card.addEventListener('mouseleave', () => {
          videoEl.pause();
          videoEl.currentTime = 0;
        });
      }

      // Clicking the card opens the inspection folio modal (unless clicking a nested link)
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openProjectModal(project.id);
      });

      if (isVideo) {
        videoContainer.appendChild(card);
      } else {
        webContainer.appendChild(card);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. PROJECT FOLIO MODAL (Accessible Focus Return & Escape Key)
  ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const modalCloseBtn = document.getElementById('modal-close');
  let lastFocusedElement = null;

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modal || !modalContent) return;

    lastFocusedElement = document.activeElement;

    const tagsHTML = project.tags
      .map((tag) => `<li class="project-card__tag">${tag}</li>`)
      .join('');

    const hasLiveUrl = isSafeUrl(project.url) && project.url !== '#';

    const modalStageMedia = isSafeUrl(project.previewVideo)
      ? `<video class="project-card__video" style="opacity: 1; position: relative;" controls playsinline preload="metadata" ${
          isSafeUrl(project.thumbnail) ? `poster="${project.thumbnail}"` : ''
        }><source src="${project.previewVideo}" type="video/mp4" /></video>`
      : getProjectStageMedia(project);

    modalContent.innerHTML = `
      <p class="modal__eyebrow">
        ${project.category === 'web' ? 'Tome I — Web Design' : 'Tome II — Video & Motion'} &middot; ${project.year}
      </p>
      <h3 id="modal-title" class="modal__title">${project.title}</h3>
      <span class="modal__metrics ${project.category === 'web' ? 'modal__metrics--web' : ''}">
        ✦ ${project.metrics}
      </span>
      <div class="project-card__stage" style="margin-bottom: 24px;">
        ${modalStageMedia}
      </div>
      <p class="modal__desc">${project.details}</p>
      <ul class="project-card__tags" aria-label="Skills used">${tagsHTML}</ul>
      <div class="modal__actions">
        ${
          hasLiveUrl
            ? `<a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">View Live Project →</a>`
            : `<a href="#contact" class="btn btn--primary" data-close-modal>Ask About This Project</a>`
        }
        <button type="button" class="btn btn--ghost" data-close-modal>Close Folio</button>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modalContent.querySelectorAll('video').forEach((v) => {
      v.pause();
    });
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-close-modal') || e.target === modalCloseBtn) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      if (e.key === 'Escape') {
        closeProjectModal();
        return;
      }
      /* [Audit #4] Trap Tab focus inside open project modal */
      if (e.key === 'Tab') {
        const focusables = Array.from(
          modal.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
        ).filter((el) => !el.hidden && el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* Expose safe modal controls for tour.js without synthetic .click() */
  window.__grimoireModal = {
    open: openProjectModal,
    close: closeProjectModal,
  };

  /* ------------------------------------------------------------------------
     6. PAGE-LOAD CURTAIN REVEAL
  ------------------------------------------------------------------------ */
  function initCurtain() {
    const curtain = document.getElementById('curtain');
    if (!curtain) return;

    if (prefersReducedMotion) {
      curtain.classList.add('is-done');
      return;
    }

    // Brief beat so initial frame paints cleanly before curtains part
    window.setTimeout(() => {
      curtain.classList.add('is-open');
      window.setTimeout(() => {
        curtain.classList.add('is-done');
      }, 1100);
    }, 180);
  }

  /* ------------------------------------------------------------------------
     7. SCROLL-TRIGGERED REVEALS (IntersectionObserver)
  ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (!revealEls.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. 3D TILT ON PROJECT CARDS (Max 6deg, GPU Transform Only)
  ------------------------------------------------------------------------ */
  function initCardTilt() {
    if (prefersReducedMotion || !hasFinePointer) return;

    const MAX_TILT = 6; // degrees
    const cards = document.querySelectorAll('.project-card');

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 2 * MAX_TILT;
        const rotateX = (0.5 - y) * 2 * MAX_TILT;

        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. MAGNETIC BUTTONS
  ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (prefersReducedMotion || !hasFinePointer) return;

    const MAGNETIC_STRENGTH = 0.24;
    const magnets = document.querySelectorAll('.magnetic');

    magnets.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const offsetX = (e.clientX - (rect.left + rect.width / 2)) * MAGNETIC_STRENGTH;
        const offsetY = (e.clientY - (rect.top + rect.height / 2)) * MAGNETIC_STRENGTH;
        el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. CUSTOM CURSOR (Parchment Dot + Smooth Trailing Ring)
  ------------------------------------------------------------------------ */
  function initCustomCursor() {
    if (prefersReducedMotion || !hasFinePointer) return;

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let cursorActivated = false;

    const interactiveSelector = 'a, button, .project-card, .hero-panel';

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!cursorActivated) {
          cursorActivated = true;
          ringX = mouseX;
          ringY = mouseY;
          document.body.classList.add('has-custom-cursor');
        }

        const isInteractive = Boolean(e.target.closest(interactiveSelector));
        ring.classList.toggle('is-expanded', isInteractive);
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('has-custom-cursor');
      cursorActivated = false;
    });

    function animateCursor() {
      if (cursorActivated) {
        // Smooth trailing lerp for the outer ring
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;

        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      }
      window.requestAnimationFrame(animateCursor);
    }

    window.requestAnimationFrame(animateCursor);
  }

  /* ------------------------------------------------------------------------
     11. FLOATING DUST PARTICLES, PARALLAX SIGIL & EASTER EGG SPARKS (60fps)
  ------------------------------------------------------------------------ */
  const pointer = { x: -9999, y: -9999 };
  let scrollYCurrent = window.scrollY;
  let spawnConfettiSparks = () => {};

  function initCanvasAndParallax() {
    if (prefersReducedMotion) return;

    const canvas = document.getElementById('grimoire-canvas');
    const sigil = document.getElementById('hero-sigil');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const dustParticles = [];
    const sparkParticles = [];

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createDustParticle(randomY = true) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 12,
        r: Math.random() * 1.6 + 0.5,
        vy: -(Math.random() * 0.34 + 0.12),
        vx: (Math.random() - 0.5) * 0.16,
        alpha: Math.random() * 0.28 + 0.08,
        phase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.5 + 0.3, // parallax multiplier
      };
    }

    function populateDust() {
      dustParticles.length = 0;
      const count = Math.min(54, Math.max(24, Math.floor((width * height) / 28000)));
      for (let i = 0; i < count; i++) {
        dustParticles.push(createDustParticle(true));
      }
    }

    // Burst of sparks for the Easter Egg color-swap transmutation
    spawnConfettiSparks = () => {
      const sparkColors = [PALETTE.parchment, PALETTE.blue, PALETTE.red, PALETTE.deepRed];
      const origins = [
        { x: width * 0.2, y: height * 0.48 },
        { x: width * 0.5, y: height * 0.42 },
        { x: width * 0.8, y: height * 0.48 },
      ];

      origins.forEach((origin) => {
        for (let i = 0; i < 34; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 6.5 + 2.2;
          sparkParticles.push({
            x: origin.x,
            y: origin.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 2.4,
            size: Math.random() * 4.5 + 2,
            color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
            alpha: 1,
            life: 0,
            maxLife: Math.random() * 48 + 42,
            rotation: Math.random() * Math.PI,
            vr: (Math.random() - 0.5) * 0.22,
          });
        }
      });
    };

    window.addEventListener(
      'mousemove',
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      },
      { passive: true }
    );

    window.addEventListener(
      'scroll',
      () => {
        scrollYCurrent = window.scrollY;
      },
      { passive: true }
    );

    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeCanvas();
        populateDust();
      }, 150);
    });

    resizeCanvas();
    populateDust();

    let sigilOffsetX = 0;
    let sigilOffsetY = 0;

    function tick(time) {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        // 1. Update & draw ambient floating dust motes
        for (let i = 0; i < dustParticles.length; i++) {
          const p = dustParticles[i];
          p.y += p.vy;
          p.x += p.vx + Math.sin(time * 0.0007 + p.phase) * 0.14;

          // Parallax vertical offset based on scroll
          let renderY = (p.y - scrollYCurrent * 0.14 * p.depth) % (height + 24);
          if (renderY < -12) renderY += height + 24;

          // Soft cursor reaction
          const dx = p.x - pointer.x;
          const dy = renderY - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radius = 125;

          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 0.65;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }

          // Wrap around smoothly
          if (p.y < -14) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          ctx.beginPath();
          ctx.arc(p.x, renderY, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(185, 186, 163, ${p.alpha})`;
          ctx.fill();
        }

        // 2. Update & draw Easter Egg confetti sparks
        for (let i = sparkParticles.length - 1; i >= 0; i--) {
          const s = sparkParticles[i];
          s.life += 1;
          s.vx *= 0.965;
          s.vy = s.vy * 0.965 + 0.14; // gentle gravity
          s.x += s.vx;
          s.y += s.vy;
          s.rotation += s.vr;
          s.alpha = Math.max(0, 1 - s.life / s.maxLife);

          if (s.life >= s.maxLife) {
            sparkParticles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rotation);
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          // Draw tiny runic diamond spark
          ctx.beginPath();
          ctx.moveTo(0, -s.size);
          ctx.lineTo(s.size * 0.65, 0);
          ctx.lineTo(0, s.size);
          ctx.lineTo(-s.size * 0.65, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // 3. Smooth 60fps Parallax on the Hero Rotating Sigil (transform only)
        if (sigil && scrollYCurrent < height * 1.4) {
          const targetX =
            pointer.x > 0 ? ((pointer.x / width) - 0.5) * -18 : 0;
          const targetY =
            (pointer.y > 0 ? ((pointer.y / height) - 0.5) * -18 : 0) +
            scrollYCurrent * 0.16;

          sigilOffsetX += (targetX - sigilOffsetX) * 0.08;
          sigilOffsetY += (targetY - sigilOffsetY) * 0.08;
          sigil.style.transform = `translate3d(${sigilOffsetX.toFixed(1)}px, ${sigilOffsetY.toFixed(1)}px, 0)`;
        }
      }

      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     12. TOAST HELPER & COPY EMAIL BUTTON
  ------------------------------------------------------------------------ */
  let toastTimeout;
  function showToast(message) {
    const toast = document.getElementById('grimoire-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
      const email = copyBtn.dataset.email || 'catchimark@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(() => showToast(`✦ Copied ${email} to clipboard ✦`))
          .catch(() => showToast(`✦ Email: ${email} ✦`));
      } else {
        showToast(`✦ Email: ${email} ✦`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. HIDDEN EASTER EGG ("abracadabra" OR Konami Code)
         Swaps the mirrored panel colors + triggers a confetti burst of sparks
  ------------------------------------------------------------------------ */
  function initEasterEgg() {
    const MAGIC_WORD = 'abracadabra';
    const KONAMI_SEQ = [
      'arrowup',
      'arrowup',
      'arrowdown',
      'arrowdown',
      'arrowleft',
      'arrowright',
      'arrowleft',
      'arrowright',
      'b',
      'a',
    ];

    let typedBuffer = '';
    let konamiIndex = 0;

    function triggerTransmutation() {
      const swapped = document.body.classList.toggle('is-swapped');
      spawnConfettiSparks();
      showToast(
        swapped
          ? '✦ Abracadabra! The grimoire panels swapped colors. ✦'
          : '✦ Spell reversed! Original symmetry restored. ✦'
      );
    }

    document.addEventListener('keydown', (e) => {
      // Ignore typing inside inputs/textareas if any are ever added
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      const key = e.key.toLowerCase();

      // Check Konami Code sequence
      if (key === KONAMI_SEQ[konamiIndex]) {
        konamiIndex += 1;
        if (konamiIndex === KONAMI_SEQ.length) {
          konamiIndex = 0;
          typedBuffer = '';
          triggerTransmutation();
          return;
        }
      } else {
        konamiIndex = key === KONAMI_SEQ[0] ? 1 : 0;
      }

      // Check magic word "abracadabra"
      if (key.length === 1 && /[a-z]/.test(key)) {
        typedBuffer = (typedBuffer + key).slice(-MAGIC_WORD.length);
        if (typedBuffer === MAGIC_WORD) {
          typedBuffer = '';
          triggerTransmutation();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     14. HERO TYPEWRITER ("Hello, <Word>" + Synchronized Tagline)
  ------------------------------------------------------------------------ */
  function initHeroTypewriter() {
    const worldEl = document.getElementById('hero-world');
    const worldWrapEl = document.getElementById('hero-world-wrap');
    const taglineEl = document.getElementById('hero-tagline');
    if (!worldEl || !taglineEl || prefersReducedMotion) return;

    const HERO_ENTRIES = [
      {
        word: 'World',
        tagline: 'Designing bold interfaces and engineering fast, custom code, from blank canvas to live deployment.',
      },
      {
        word: 'Creators',
        tagline: 'Crafting scroll-stopping thumbnails, crisp pacing, and motion graphics that keep audiences watching.',
      },
      {
        word: 'People',
        tagline: 'Building thoughtful digital experiences that feel human, effortless, and memorable on every screen.',
      },
      {
        word: 'Viewers',
        tagline: 'Turning raw footage into sharp visual stories with rhythm, sound design, and frame-accurate cuts.',
      },
      {
        word: 'Clients',
        tagline: 'Translating your vision into high-converting websites and polished edits—on time, without the fluff.',
      },
      {
        word: 'Recruiters',
        tagline: 'Full-stack craft meets visual storytelling: clean code, accessible UI, and production-ready motion.',
      },
      {
        word: 'Founders',
        tagline: 'Shipping fast, distinctive brand sites and launch visuals that help early ideas punch above their weight.',
      },
      {
        word: 'Designers',
        tagline: 'Sweating the typography, spacing, and micro-interactions so every pixel lands with intention.',
      },
      {
        word: 'Developers',
        tagline: 'Semantic HTML, modular CSS, zero-bloat vanilla JavaScript, and performance-first architecture.',
      },
      {
        word: 'Travelers',
        tagline: 'Welcome to the grimoire—explore custom-coded worlds, editorial cuts, and a few hidden spells.',
      },
    ];

    const HOLD_MS = 5000;
    const DELETE_MS = 45;
    const TYPE_MS = 75;
    const PAUSE_BETWEEN_MS = 180;

    let entryIndex = 0;
    let charIndex = HERO_ENTRIES[0].word.length;
    let isDeleting = false;

    function tick() {
      const currentWord = HERO_ENTRIES[entryIndex].word;

      if (!isDeleting) {
        if (charIndex < currentWord.length) {
          charIndex += 1;
          worldEl.textContent = currentWord.slice(0, charIndex);
          window.setTimeout(tick, TYPE_MS);
        } else {
          if (worldWrapEl) worldWrapEl.classList.remove('is-typing');
          isDeleting = true;
          window.setTimeout(() => {
            if (worldWrapEl) worldWrapEl.classList.add('is-typing');
            taglineEl.classList.add('is-transitioning');
            tick();
          }, HOLD_MS);
        }
      } else {
        if (charIndex > 0) {
          charIndex -= 1;
          worldEl.textContent = currentWord.slice(0, charIndex);
          window.setTimeout(tick, DELETE_MS);
        } else {
          isDeleting = false;
          entryIndex = (entryIndex + 1) % HERO_ENTRIES.length;
          taglineEl.textContent = HERO_ENTRIES[entryIndex].tagline;
          taglineEl.classList.remove('is-transitioning');
          window.setTimeout(tick, PAUSE_BETWEEN_MS);
        }
      }
    }

    // Start by holding the initial "World" for 5 seconds
    window.setTimeout(() => {
      if (worldWrapEl) worldWrapEl.classList.add('is-typing');
      taglineEl.classList.add('is-transitioning');
      isDeleting = true;
      tick();
    }, HOLD_MS);
  }

  function getTrackCoverHTML(track) {
    if (isSafeUrl(track.coverImage)) {
      return `<img src="${track.coverImage}" alt="${track.title} cover" loading="lazy" draggable="false" />`;
    }
    const c = track.cover || { bg: '#141219', accent: '#a22c29', ink: '#b9baa3', motif: 'sigil' };
    const motifs = {
      rings: `
        <circle cx="32" cy="32" r="22" fill="none" stroke="${c.accent}" stroke-width="2" />
        <circle cx="32" cy="32" r="14" fill="none" stroke="${c.ink}" stroke-width="1.2" stroke-dasharray="3 3" />
        <circle cx="32" cy="32" r="5" fill="${c.accent}" />`,
      vinyl: `
        <circle cx="32" cy="32" r="23" fill="none" stroke="${c.ink}" stroke-width="1.5" opacity="0.7" />
        <circle cx="32" cy="32" r="17" fill="none" stroke="${c.ink}" stroke-width="0.9" opacity="0.45" />
        <circle cx="32" cy="32" r="9" fill="${c.accent}" />
        <circle cx="32" cy="32" r="2.5" fill="${c.bg}" />`,
      stars: `
        <path d="M32 10 L36 28 L54 32 L36 36 L32 54 L28 36 L10 32 L28 28 Z" fill="none" stroke="${c.ink}" stroke-width="1.5" />
        <circle cx="16" cy="16" r="2" fill="${c.accent}" />
        <circle cx="48" cy="48" r="2" fill="${c.accent}" />
        <circle cx="32" cy="32" r="3" fill="${c.accent}" />`,
      bars: `
        <rect x="14" y="22" width="5" height="24" fill="${c.accent}" />
        <rect x="24" y="14" width="5" height="32" fill="${c.ink}" />
        <rect x="34" y="26" width="5" height="20" fill="${c.accent}" />
        <rect x="44" y="18" width="5" height="28" fill="${c.ink}" opacity="0.75" />`,
      sigil: `
        <rect x="16" y="16" width="32" height="32" fill="none" stroke="${c.ink}" stroke-width="1.3" />
        <rect x="16" y="16" width="32" height="32" fill="none" stroke="${c.accent}" stroke-width="1.3" transform="rotate(45 32 32)" />
        <circle cx="32" cy="32" r="4" fill="${c.accent}" />`,
      prism: `
        <polygon points="32,11 53,48 11,48" fill="none" stroke="${c.ink}" stroke-width="1.6" />
        <polygon points="32,21 44,44 20,44" fill="${c.accent}" opacity="0.75" />`,
      wave: `
        <path d="M8 26 Q 20 14, 32 26 T 56 26" fill="none" stroke="${c.ink}" stroke-width="2" />
        <path d="M8 38 Q 20 26, 32 38 T 56 38" fill="none" stroke="${c.accent}" stroke-width="2" />`,
    };
    return `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" fill="${c.bg}" />
        ${motifs[c.motif] || motifs.sigil}
      </svg>`;
  }

  /* ------------------------------------------------------------------------
     15. AMBIENT AUDIO PLAYER & TRACKLIST MENU
  ------------------------------------------------------------------------ */
  function initAudioPlayer() {
    const dock = document.getElementById('audio-dock');
    const audioEl = document.getElementById('bg-audio');
    const barCoverEl = document.getElementById('audio-bar-cover');
    const playBtn = document.getElementById('audio-play');
    const playIcon = document.getElementById('audio-play-icon');
    const prevBtn = document.getElementById('audio-prev');
    const nextBtn = document.getElementById('audio-next');
    const menuToggle = document.getElementById('audio-menu-toggle');
    const shrinkToggle = document.getElementById('audio-shrink-toggle');
    const menuClose = document.getElementById('audio-menu-close');
    const explicitToggle = document.getElementById('audio-explicit-toggle');
    const menuEl = document.getElementById('audio-menu');
    const trackListEl = document.getElementById('audio-track-list');
    const titleEl = document.getElementById('audio-track-title');
    const moodEl = document.getElementById('audio-track-mood');
    const progressEl = document.getElementById('audio-progress-fill');
    const timeEl = document.getElementById('audio-time');
    const volumeSlider = document.getElementById('audio-volume');

    if (!dock || !audioEl || !playBtn || !menuEl || !trackListEl || AUDIO_TRACKS.length === 0) {
      return;
    }

    let currentIndex = 0;
    let isPlaying = false;
    let allowExplicit = true;
    let isDuckedForVideo = false;
    let shrinkTimer = null;
    let ignoreHoverUntilLeave = false;
    const AUTO_SHRINK_DELAY_MS = 4000;

    function canAutoShrink() {
      return (
        menuEl.hidden &&
        !dock.matches(':hover') &&
        !dock.querySelector(':focus-visible')
      );
    }

    function shrinkDock(manual = false) {
      if (shrinkTimer) {
        window.clearTimeout(shrinkTimer);
        shrinkTimer = null;
      }
      if (!menuEl.hidden) {
        setMenuOpen(false);
      }
      if (manual) {
        ignoreHoverUntilLeave = true;
      }
      dock.classList.add('is-shrunk');
    }

    function scheduleShrink(delay = AUTO_SHRINK_DELAY_MS) {
      if (shrinkTimer) {
        window.clearTimeout(shrinkTimer);
        shrinkTimer = null;
      }
      if (!menuEl.hidden) return;
      shrinkTimer = window.setTimeout(() => {
        shrinkTimer = null;
        if (canAutoShrink()) {
          dock.classList.add('is-shrunk');
        }
      }, delay);
    }

    function expandDock(autoShrink = true) {
      if (shrinkTimer) {
        window.clearTimeout(shrinkTimer);
        shrinkTimer = null;
      }
      ignoreHoverUntilLeave = false;
      dock.classList.remove('is-shrunk');
      if (autoShrink) {
        scheduleShrink(AUTO_SHRINK_DELAY_MS);
      }
    }

    function formatTime(seconds) {
      if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
      const m = Math.floor(seconds / 60);
      const s = Math.floor(seconds % 60);
      return `${m}:${String(s).padStart(2, '0')}`;
    }

    const preloadedAudioMap = new Map();

    function getRawTrackSrc(track) {
      if (isSafeUrl(track.src)) return track.src;
      if (track.file) return `assets/${encodeURIComponent(track.file)}`;
      return '';
    }

    function getTrackSrc(track) {
      const raw = getRawTrackSrc(track);
      return (raw && preloadedAudioMap.get(raw)) || raw;
    }

    function preloadAllTracks() {
      if (typeof fetch !== 'function') return;
      Promise.allSettled(
        AUDIO_TRACKS.map((track) => {
          const raw = getRawTrackSrc(track);
          if (!raw || preloadedAudioMap.has(raw)) return Promise.resolve();
          return fetch(raw, { cache: 'force-cache' })
            .then((res) => (res.ok ? res.blob() : null))
            .then((blob) => {
              if (blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
                preloadedAudioMap.set(raw, URL.createObjectURL(blob));
              }
            })
            .catch(() => {});
        })
      );
    }

    function isTrackAllowed(track) {
      return allowExplicit || !track.explicit;
    }

    function findNextAllowedIndex(startIdx, step = 1) {
      const total = AUDIO_TRACKS.length;
      for (let i = 0; i < total; i += 1) {
        const idx = (startIdx + i * step + total * 10) % total;
        if (isTrackAllowed(AUDIO_TRACKS[idx])) return idx;
      }
      return -1;
    }

    function updateUI() {
      const track = AUDIO_TRACKS[currentIndex];
      if (titleEl) titleEl.textContent = track.title;
      if (moodEl) {
        moodEl.textContent = isDuckedForVideo
          ? 'Muted for video'
          : `${track.artist}${track.explicit ? ' · E' : ''}`;
      }
      if (barCoverEl) barCoverEl.innerHTML = getTrackCoverHTML(track);

      dock.classList.toggle('is-playing', isPlaying && !isDuckedForVideo);
      dock.classList.toggle('is-ducked', isDuckedForVideo);
      playBtn.setAttribute('aria-pressed', String(isPlaying));
      playBtn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
      if (playIcon) playIcon.textContent = isPlaying ? '❚❚' : '▶';

      if (explicitToggle) {
        explicitToggle.setAttribute('aria-checked', String(allowExplicit));
      }

      trackListEl.querySelectorAll('.audio-track').forEach((btn, idx) => {
        const item = AUDIO_TRACKS[idx];
        const active = idx === currentIndex;
        const blocked = !isTrackAllowed(item);
        btn.classList.toggle('is-active', active);
        btn.classList.toggle('is-blocked', blocked);
        btn.disabled = blocked;
        btn.setAttribute('aria-selected', String(active));
        btn.setAttribute('aria-disabled', String(blocked));
      });
    }

    function playCurrent() {
      const track = AUDIO_TRACKS[currentIndex];
      if (!isTrackAllowed(track)) {
        const nextAllowed = findNextAllowedIndex(currentIndex + 1, 1);
        if (nextAllowed === -1) {
          showToast('✦ No non-explicit tracks available ✦');
          return;
        }
        currentIndex = nextAllowed;
      }

      const activeTrack = AUDIO_TRACKS[currentIndex];
      const src = getTrackSrc(activeTrack);
      if (!src) return;

      isPlaying = true;
      if (audioEl.getAttribute('src') !== src) {
        audioEl.src = src;
      }
      audioEl.volume = volumeSlider ? Number(volumeSlider.value) : 0.4;
      audioEl.muted = isDuckedForVideo;
      updateUI();

      audioEl.play().catch(() => {
        isPlaying = false;
        updateUI();
      });
    }

    function pauseCurrent() {
      isPlaying = false;
      audioEl.pause();
      updateUI();
    }

    function selectTrack(index, autoplay = isPlaying) {
      const target = AUDIO_TRACKS[(index + AUDIO_TRACKS.length) % AUDIO_TRACKS.length];
      if (!isTrackAllowed(target)) {
        showToast('✦ Explicit tracks are currently disabled ✦');
        return;
      }
      currentIndex = (index + AUDIO_TRACKS.length) % AUDIO_TRACKS.length;
      if (progressEl) progressEl.style.width = '0%';
      if (timeEl) timeEl.textContent = '0:00 / 0:00';
      if (autoplay) {
        playCurrent();
      } else {
        audioEl.pause();
        const src = getTrackSrc(AUDIO_TRACKS[currentIndex]);
        if (src) audioEl.src = src;
        updateUI();
      }
    }

    function stepTrack(direction) {
      const nextIdx = findNextAllowedIndex(currentIndex + direction, direction);
      if (nextIdx === -1) {
        showToast('✦ No non-explicit tracks available ✦');
        return;
      }
      selectTrack(nextIdx, isPlaying);
    }

    function renderTrackList() {
      trackListEl.innerHTML = AUDIO_TRACKS.map((track, idx) => {
        const blocked = !isTrackAllowed(track);
        return `
          <li>
            <button
              type="button"
              class="audio-track ${idx === currentIndex ? 'is-active' : ''} ${blocked ? 'is-blocked' : ''}"
              role="option"
              aria-selected="${idx === currentIndex}"
              aria-disabled="${blocked}"
              ${blocked ? 'disabled' : ''}
              data-track-index="${idx}"
            >
              <span class="audio-track__cover">${getTrackCoverHTML(track)}</span>
              <span class="audio-track__main">
                <span class="audio-track__title-row">
                  <span class="audio-track__title">${track.title}</span>
                  ${track.explicit ? '<span class="audio-track__badge" title="Explicit">E</span>' : ''}
                </span>
                <span class="audio-track__mood">${track.artist}</span>
              </span>
              <span class="audio-track__duration">${track.explicit ? 'Explicit' : 'Clean'}</span>
            </button>
          </li>
        `;
      }).join('');
    }

    function setMenuOpen(open) {
      menuEl.hidden = !open;
      if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
      if (open) {
        expandDock(false);
      } else {
        scheduleShrink(2500);
      }
    }

    // Mute background music whenever any <video> plays with unmuted audio
    function syncVideoAudioDucking() {
      const videos = Array.from(document.querySelectorAll('video'));
      const anyVideoPlayingWithAudio = videos.some(
        (v) => !v.paused && !v.ended && !v.muted && v.volume > 0
      );
      if (anyVideoPlayingWithAudio !== isDuckedForVideo) {
        isDuckedForVideo = anyVideoPlayingWithAudio;
        audioEl.muted = isDuckedForVideo;
        updateUI();
      }
    }

    ['play', 'pause', 'ended', 'volumechange'].forEach((evt) => {
      document.addEventListener(
        evt,
        (e) => {
          if (e.target && e.target.tagName === 'VIDEO') {
            syncVideoAudioDucking();
          }
        },
        true
      );
    });

    renderTrackList();
    updateUI();
    if (timeEl) timeEl.textContent = '0:00 / 0:00';

    playBtn.addEventListener('click', (e) => {
      if (e.detail > 0) playBtn.blur();
      if (isPlaying) pauseCurrent();
      else playCurrent();
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        if (e.detail > 0) prevBtn.blur();
        stepTrack(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        if (e.detail > 0) nextBtn.blur();
        stepTrack(1);
      });
    }

    if (menuToggle) {
      menuToggle.addEventListener('click', (e) => {
        if (e.detail > 0) menuToggle.blur();
        setMenuOpen(menuEl.hidden);
      });
    }

    if (shrinkToggle) {
      shrinkToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.detail > 0) shrinkToggle.blur();
        shrinkDock(true);
      });
    }

    if (menuClose) {
      menuClose.addEventListener('click', () => setMenuOpen(false));
    }

    if (explicitToggle) {
      explicitToggle.addEventListener('click', () => {
        allowExplicit = !allowExplicit;
        if (!allowExplicit && AUDIO_TRACKS[currentIndex].explicit) {
          const cleanIdx = findNextAllowedIndex(currentIndex + 1, 1);
          if (cleanIdx !== -1) {
            selectTrack(cleanIdx, isPlaying);
          } else {
            pauseCurrent();
          }
        }
        updateUI();
        showToast(
          allowExplicit
            ? '✦ Explicit tracks enabled ✦'
            : '✦ Explicit tracks hidden & skipped ✦'
        );
      });
    }

    trackListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-track-index]');
      if (!btn || btn.disabled) return;
      const idx = Number(btn.dataset.trackIndex);
      selectTrack(idx, true);
    });

    if (volumeSlider) {
      volumeSlider.addEventListener('input', () => {
        audioEl.volume = Number(volumeSlider.value);
      });
    }

    audioEl.addEventListener('loadedmetadata', () => {
      if (timeEl && audioEl.duration) {
        timeEl.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
      }
    });

    audioEl.addEventListener('timeupdate', () => {
      if (!audioEl.duration) return;
      const pct = (audioEl.currentTime / audioEl.duration) * 100;
      if (progressEl) progressEl.style.width = `${pct}%`;
      if (timeEl) {
        timeEl.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
      }
    });

    audioEl.addEventListener('ended', () => {
      const nextIdx = findNextAllowedIndex(currentIndex + 1, 1);
      if (nextIdx !== -1) {
        selectTrack(nextIdx, true);
      } else {
        pauseCurrent();
      }
    });

    document.addEventListener('click', (e) => {
      if (!dock.contains(e.target)) {
        if (!menuEl.hidden) {
          setMenuOpen(false);
        } else {
          scheduleShrink(900);
        }
      }
    });

    dock.addEventListener('pointerenter', () => {
      if (ignoreHoverUntilLeave) return;
      expandDock(false);
    });
    dock.addEventListener('pointerleave', () => {
      ignoreHoverUntilLeave = false;
      scheduleShrink(2200);
    });
    dock.addEventListener('focusin', () => {
      if (dock.querySelector(':focus-visible')) {
        expandDock(false);
      }
    });
    dock.addEventListener('focusout', () => {
      window.setTimeout(() => {
        if (!dock.querySelector(':focus-visible')) {
          scheduleShrink(2200);
        }
      }, 0);
    });
    dock.addEventListener('click', () => expandDock(true));

    scheduleShrink(AUTO_SHRINK_DELAY_MS);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menuEl.hidden) {
        setMenuOpen(false);
      }
    });

    preloadAllTracks();
  }

  /* ------------------------------------------------------------------------
     15B. BACK TO TOP SMOOTH SCROLL
  ------------------------------------------------------------------------ */
  function initBackToTop() {
    document.querySelectorAll('a[href="#top"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     15C. DISABLE DRAG & DROP OF ELEMENTS
  ------------------------------------------------------------------------ */
  function initDragDropProtection() {
    document.querySelectorAll('img, a, svg, video').forEach((el) => {
      el.setAttribute('draggable', 'false');
    });

    document.addEventListener('dragstart', (e) => {
      if (e.target && e.target.closest('input, textarea, select')) return;
      e.preventDefault();
    });

    document.addEventListener('dragover', (e) => {
      e.preventDefault();
    });

    document.addEventListener('drop', (e) => {
      e.preventDefault();
    });
  }

  /* ------------------------------------------------------------------------
     16. INITIALIZE EVERYTHING ON DOM READY
  ------------------------------------------------------------------------ */
  function init() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderProjects();
    initCurtain();
    initHeroTypewriter();
    initAudioPlayer();
    initBackToTop();
    initDragDropProtection();
    initScrollReveals();
    initCardTilt();
    initMagneticButtons();
    initCustomCursor();
    initCanvasAndParallax();
    initCopyEmail();
    initEasterEgg();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();