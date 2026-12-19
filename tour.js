/* ==========================================================================
   THE HELLO, WORLD GRIMOIRE — Interactive Guided Tour (tour.js)
   Pre-recorded Narration Audio | Human Cursor & Scroll
   ========================================================================== */

(() => {
  'use strict';

  let playWarmBloom = () => { };
  import('./focus.js')
    .then((mod) => {
      if (mod && typeof mod.playWarmBloom === 'function') {
        playWarmBloom = mod.playWarmBloom;
      }
    })
    .catch(() => { });

  /* ========================================================================
     1. EDITABLE TOUR CONFIGURATION (Rewrite narration & songs here)
     ======================================================================== */
  const TOUR_CONFIG = {

    // Add your own songs from the assets/ folder here (synced with AUDIO_TRACKS)
    tracks: [
      { title: 'In The Pool — Kensuke Ushio', src: `assets/${encodeURIComponent('in the pool.mp3')}` },
      { title: 'Let It Happen — Tame Impala', src: `assets/${encodeURIComponent('Tame Impala - Let It Happen (Official Video).mp3')}` },
      { title: 'From The Start — Laufey', src: `assets/${encodeURIComponent('Laufey - From The Start (Official Music Video).mp3')}` },
      { title: 'Taaron Se — Indie', src: `assets/${encodeURIComponent('Taaron Se.mp3')}` },
      { title: 'Flashing Lights (Alt Intro) — Kanye West [E]', src: `assets/${encodeURIComponent('Kanye West - Flashing Lights (Alternate Intro).mp3')}` },
      { title: 'Dracula — Tame Impala', src: `assets/${encodeURIComponent('Tame Impala - Dracula (Official Video).mp3')}` },
      { title: 'Dracula × Gorillaz (Pinched) — Tame Impala & Gorillaz', src: `assets/${encodeURIComponent('Dracula - Tame Impala -26 Gorillaz (PINCHED Music Video Animation).mp3')}` },
      { title: 'Loser — Tame Impala', src: `assets/${encodeURIComponent('Tame Impala - Loser.mp3')}` },
      { title: 'Falling Behind — Laufey', src: `assets/${encodeURIComponent('Laufey - Falling Behind (Official Audio).mp3')}` },
      { title: 'Lover Girl — Laufey', src: `assets/${encodeURIComponent('Laufey - Lover Girl.mp3')}` },
      { title: 'Hola Amigo — KR$NA ft. Seedhe Maut [E]', src: `assets/${encodeURIComponent('KR$NA ft. Seedhe Maut - Hola Amigo Official Music Video.mp3')}` },
      { title: 'Khatta Flow — Seedhe Maut ft. KR$NA [E]', src: `assets/${encodeURIComponent('Khatta Flow - Seedhe Maut ft KR$NA.mp3')}` },
      { title: 'Raat Ki Rani — Seedhe Maut [E]', src: `assets/${encodeURIComponent('Seedhe Maut - Raat ki Rani Shakti dl91.mp3')}` },
      { title: 'KODAK — King & Seedhe Maut [E]', src: `assets/${encodeURIComponent('KODAK King -26 @SeedheMaut MM Official Music Video.mp3')}` },
      { title: 'E85 — Don Toliver [E]', src: `assets/${encodeURIComponent('Don Toliver - E85 [Official Visualizer].mp3')}` },
      { title: 'Stranger Than Heaven — Remake', src: `assets/${encodeURIComponent('STRANGER THAN HEAVEN but we remade the whole song.mp3')}` },
      { title: 'Champakali — Indie', src: `assets/${encodeURIComponent('Champakali.mp3')}` },
      { title: 'Pyari Amaanat — Indie', src: `assets/${encodeURIComponent('Pyari Amaanat.mp3')}` },
      { title: 'Rakhlo Tum Chupaake — Indie', src: `assets/${encodeURIComponent('Rakhlo Tum Chupaake.mp3')}` },
      { title: "Bang Bang — K'NAAN ft. Adam Levine", src: `assets/${encodeURIComponent('KNAAN - Bang Bang (Official Music Video) ft. Adam Levine.mp3')}` },
      { title: 'No Music (Silent)', src: '' },
    ],

    // 4 Tour Styles: Simple, Corporate, Whimsical, Surprise
    styles: {
      simple: {
        label: 'Simple',
        description: 'Short, clean, and fast.',
        cursorLabel: 'Guide',
        narrationDir: '1. simple',
        workPreviewMs: 2200,
        steps: {
          intro:
            "Hey, welcome in. I'm Humair... a freelance video editor, thumbnail designer, and motion graphics artist. Let's take a quick look around.",
          features:
            "So, the site's split into two sides... web design on the left, video editing on the right. And there's a little music player in the corner, if you want some background vibes.",
          design:
            "Everything sits on a twelve-column grid. I kept the colours simple, dark ink and warm parchment, so the work does the talking.",
          process:
            "I built it from scratch with plain HTML, CSS, and JavaScript. Took me two days... okay, four days. Mostly fighting CSS.",
          worksIntro:
            "Alright, let's look at the projects. I'll open each one for a few seconds.",
          worksItems: [
            "First up, Codex... an editorial notes platform. I did the web design and front-end.",
            "This is Nocturne Audio, a boutique synth store. I designed the interface and wrote the custom code.",
            "Next, Vesper... an independent film collective. I handled the art direction and the build.",
            "Now some video. The Architecture of Silence, a mini-doc where I was the lead editor.",
            "This one's a thumbnail suite for a tech creator... designed to get the click.",
            "And last, Arcane Type... a broadcast motion package I animated.",
          ],
          worksItem: (title, role) => `Here's ${title}... I handled the ${role.toLowerCase()} on this one.`,
          outro:
            "And that's the tour. Got a project in mind? Email me right below, or copy my address in one click.",
        },
      },

      corporate: {
        label: 'Corporate',
        description: 'Measured pace, executive tone, minimal motion.',
        cursorLabel: 'Briefing',
        narrationDir: '2. corporate',
        workPreviewMs: 2500,
        steps: {
          intro:
            "Hello, and thanks for stopping by. I'm Humair. I work with creators and teams on video editing, thumbnail strategy, motion graphics, and custom web design.",
          features:
            "The site is organised into two disciplines, so you can go straight to what you need. There's also an integrated audio player, with an explicit-content filter built in.",
          design:
            "The layout runs on a twelve-column grid with high-contrast typography... structured to keep the focus on the work, not the decoration.",
          process:
            "It's built without heavy frameworks, so it loads fast and stays easy to maintain. Fully optimised... unlike my sleep schedule.",
          worksIntro:
            "Let's walk through the portfolio. I'll open each case study briefly.",
          worksItems: [
            "Codex, an editorial notes platform. My role: web design and front-end development.",
            "Nocturne Audio, a boutique synth store. I delivered the interface and custom code.",
            "Vesper, an independent film collective. I led the art direction and the build.",
            "The Architecture of Silence, a short documentary. I served as lead video editor.",
            "A high click-through thumbnail suite for a tech creator. I designed the full set.",
            "Arcane Type, a broadcast motion package. I was the motion graphics artist.",
          ],
          worksItem: (title, role) => `This is ${title}... where I served as ${role.toLowerCase()}.`,
          outro:
            "Thank you for taking the tour. When you're ready to collaborate, my email is just below.",
        },
      },

      whimsical: {
        label: 'Whimsical',
        description: 'Playful narration, lively voice, warm accents.',
        cursorLabel: 'Spark',
        narrationDir: '3. whimsical',
        workPreviewMs: 2400,
        steps: {
          intro:
            "Oh hey, you made it! I'm Humair... I cut videos, design thumbnails, and animate things. Mostly powered by coffee.",
          features:
            "Look, two panels! Web stuff on one side, video magic on the other. Oh, and the cursor's a bit excited today... give it a second.",
          design:
            "The whole page is balanced down the middle, like an old spellbook. And the music player? It politely shushes itself when a video starts talking.",
          process:
            "I hand-coded every pixel. No templates, no bloated libraries... just me, a blank editor, and roughly three hundred browser tabs.",
          worksIntro:
            "Alright, let's crack open the archive! Give it a moment... it likes to load dramatically.",
          worksItems: [
            "Ooh, Codex! An editorial notes platform. I did the design and the front-end.",
            "Nocturne Audio... a synth store that sounds as good as it looks. I built the interface and the code.",
            "Vesper, a film collective. Art direction and build, all me. Okay, me and a lot of coffee.",
            "Grab some popcorn. The Architecture of Silence... a mini-doc I edited. Ironically, very loud in my headphones.",
            "Thumbnails! Built for one job... making your thumb stop scrolling.",
            "And Arcane Type, a motion package where the letters basically refused to sit still.",
          ],
          worksItem: (title, role) => `Ooh, this one's a favourite... ${title}, where I did ${role.toLowerCase()}.`,
          outro:
            "And we made it! Want to team up? Drop me an email below... before I rename another file \"final final version three.\"",
        },
      },

      surprise: {
        label: 'Surprise',
        description: '??? — You’ll have to see.',
        cursorLabel: 'Rogue',
        narrationDir: '4. surprise',
        workPreviewMs: 2400,
        steps: {
          intro:
            "Okay, so... I'm Humair, a video editor and motion designer. Wait... why do I sound like a movie trailer? Am I... an AI voice right now?",
          features:
            "Right. Sorry. Moving on. Web design on the left, video editing on the right, and a twenty-track music player down there. I definitely did not record this voice myself.",
          design:
            "Anyway. Twelve-column grid, Playfair Display headings, very clean. Even if a robot is currently bragging about it.",
          process:
            "Everything's hand-coded. HTML, CSS, vanilla JavaScript. No frameworks, no shortcuts... just stubbornness and lukewarm coffee.",
          worksIntro:
            "Let's look at the actual work, before the cursor gets any weirder.",
          worksItems: [
            "Codex, an editorial notes platform. Web design and front-end. Normal. Everything's normal.",
            "Nocturne Audio, a boutique synth store. Interface and custom code. The cursor is behaving... for now.",
            "Vesper, an independent film collective. Art direction and build.",
            "The Architecture of Silence... a mini-doc I edited. Quiet one. Fitting.",
            "A thumbnail suite for a tech creator. Designed to be clicked... which, apparently, the cursor took personally.",
            "Arcane Type, a broadcast motion package. I animated all of it.",
          ],
          worksItem: (title, role) => `Check this out... ${title}, built under ${role.toLowerCase()}.`,
          lostCaption:
            "Wait... where's the cursor going? Hey! That's the top button! Come back! Okay. It went rogue. Recalibrating...",
          outro:
            "There we go, back on track. Thanks for sticking around... hit the email button below to work with the real me.",
        },
      },

      // [Feature 14] Hidden 5th style unlocked by Konami code
      chaos: {
        label: 'Chaos',
        description: 'Unlocked by secret code — fast cursor, random jokes, glitch highlights.',
        cursorLabel: 'CHAOS',
        narrationDir: '',
        workPreviewMs: 1400,
        hidden: true,
        steps: {
          intro: "Welcome to CHAOS mode. No script, fast cursor, maximum questionable decisions.",
          features: "Left side: web code. Right side: video timeline. Music player in the corner judging us both.",
          design: "Twelve columns of pure order... about to be disrespected by a hyperactive pointer.",
          process: "Built with vanilla HTML, CSS, and JS because sleep is optional and frameworks are overrated.",
          worksIntro: "Speed-running the portfolio! Blink and you'll miss a keyframe.",
          worksItems: [
            "Codex: for people who take prettier notes than I ever will.",
            "Nocturne Audio: synths that sound way cooler than my laptop fan.",
            "Vesper: indie cinema, zero filler, 100% drama.",
            "Architecture of Silence: ironically loud on studio monitors.",
            "Thumbnail Suite: scientifically engineered to steal your attention.",
            "Arcane Type: letters doing parkour across the screen.",
          ],
          worksItem: (title) => `Speed-run: ${title}!`,
          outro: "We survived Chaos mode! If you want this energy (but organized), email me below.",
        },
        jokes: [
          "Fun fact: 90% of this portfolio was coded after midnight.",
          "Plot twist: the cursor has unionized.",
          "PSA: hydrate before opening After Effects.",
        ],
      },
    },

    // [Requirements] Feature toggles (turn any feature on/off)
    features: {
      chapterBar: true,          // #1
      endScreenCta: true,        // #2 & #11
      rememberChoices: true,     // #3
      keyboardShortcuts: true,   // #4
      spotlightDimming: true,    // #5
      lengthChooser: true,       // #6
      liveCaptions: true,        // #7
      sfx: true,                 // #8
      hindiOption: true,         // #9
      interestFilter: true,      // #10
      behindTheScenes: true,     // #12
      easterEggHunt: true,       // #13
      chaosStyle: true,          // #14
      completedSticker: true,    // #15
      timeAwareGreeting: true,   // #16
    },

    // [Rule: No-Voiceover Fallback] Single list of recorded clips in narrations/
    // Add new filenames here (e.g. 'hi-simple-01.wav') when recorded to remove the toast automatically.
    existingClips: [
      'simple-01.wav', 'simple-02.wav', 'simple-03.wav', 'simple-04.wav',
      'simple-05.wav', 'simple-06.wav', 'simple-07.wav', 'simple-08.wav',
      'simple-09.wav', 'simple-10.wav', 'simple-11.wav', 'simple-12.wav',
      'corporate-01.wav', 'corporate-02.wav', 'corporate-03.wav', 'corporate-04.wav',
      'corporate-05.wav', 'corporate-06.wav', 'corporate-07.wav', 'corporate-08.wav',
      'corporate-09.wav', 'corporate-10.wav', 'corporate-11.wav', 'corporate-12.wav',
      'whimsical-01.wav', 'whimsical-02.wav', 'whimsical-03.wav', 'whimsical-04.wav',
      'whimsical-05.wav', 'whimsical-06.wav', 'whimsical-07.wav', 'whimsical-08.wav',
      'whimsical-09.wav', 'whimsical-10.wav', 'whimsical-11.wav', 'whimsical-12.wav',
      'surprise-01.wav', 'surprise-02.wav', 'surprise-03.wav', 'surprise-04.wav',
      'surprise-05.wav', 'surprise-06.wav', 'surprise-07.wav', 'surprise-08.wav',
      'surprise-09.wav', 'surprise-10.wav', 'surprise-11.wav', 'surprise-12.wav',
      'surprise-13.wav',
    ],

    // [Feature 9] Hindi / Hinglish Captions per style (audio: narrations/<dir>/hi-<style>-<nn>.wav)
    hindiLines: {
      simple: {
        intro: "Namaste, swagat hai! Main Humair hoon... video editor, thumbnail designer aur motion artist. Chalo site dekhte hain.",
        features: "Site do hisso mein hai... left mein web design, right mein video editing. Neeche corner mein music player bhi hai.",
        design: "Sab kuch 12-column grid pe set hai. Dark ink aur warm parchment colors rakhe hain taaki kaam shine kare.",
        process: "Pure HTML, CSS aur vanilla JavaScript se scratch se banaya hai. Do din lage... theek hai, chaar din!",
        worksIntro: "Chalo ab projects dekhte hain. Har ek ko thodi der ke liye open karenge.",
        worksItems: [
          "Pehla hai Codex... ek editorial notes platform. Design aur front-end maine kiya.",
          "Ye hai Nocturne Audio, ek boutique synth store. Interface aur custom code mera hai.",
          "Agla hai Vesper... ek independent film collective. Art direction aur build maine handle kiya.",
          "Ab video work: The Architecture of Silence, ek mini-doc jiska main lead editor tha.",
          "Ye tech creator ke liye high-CTR thumbnail suite hai... click laane ke liye design kiya.",
          "Aur aakhri, Arcane Type... ek broadcast motion package jo maine animate kiya.",
        ],
        outro: "Bas itna hi tour tha! Koi project mind mein ho toh neeche email button se connect karein.",
      },
      corporate: {
        intro: "Hello, visit karne ke liye shukriya. Main Humair hoon — video editing, thumbnails, motion graphics aur custom web design karta hoon.",
        features: "Layout do clear disciplines mein divided hai taaki aap seedha apni zaroorat ke section pe ja sakein.",
        design: "12-column symmetric grid aur high-contrast typography — focus sirf deliverables par rahe isliye clean rakha hai.",
        process: "Bina heavy frameworks ke banaya hai, toh fast load hota hai aur maintain karna aasaan hai.",
        worksIntro: "Chaliye portfolio case studies ko ek-ek karke briefly review karte hain.",
        worksItems: [
          "Codex, ek editorial notes platform. Mera role: web design aur front-end development.",
          "Nocturne Audio, boutique synth store. Interface aur custom code deliver kiya.",
          "Vesper, independent film collective. Art direction aur complete build lead kiya.",
          "The Architecture of Silence, short documentary — lead video editor.",
          "Tech creator ke liye complete high-CTR thumbnail suite design kiya.",
          "Arcane Type, broadcast motion package — motion graphics artist.",
        ],
        outro: "Tour dekhne ke liye dhanyavaad. Collaborate karne ke liye mera email neeche hai.",
      },
      whimsical: {
        intro: "Arre wah, aap aa gaye! Main Humair hoon... videos cut karta hoon, thumbnails banata hoon, aur coffee pe zinda hoon!",
        features: "Dekho, do panels! Ek taraf web magic, doosri taraf video jaadu. Aur cursor aaj thoda zyada excited hai!",
        design: "Poora page ek purani spellbook ki tarah balanced hai. Video chalte hi music player khud shant ho jaata hai.",
        process: "Har pixel haath se code kiya hai — no templates, sirf main, blank editor aur 300 browser tabs.",
        worksIntro: "Chalo archive kholte hain! Thoda dramatic load hoga, bas ek second.",
        worksItems: [
          "Ooh, Codex! Editorial notes platform — design aur front-end mera.",
          "Nocturne Audio... synth store jo dikhne mein bhi utna hi awesome hai.",
          "Vesper, film collective. Art direction aur build, sab maine aur meri coffee ne kiya.",
          "Popcorn le lo! The Architecture of Silence — mini-doc jo maine edit kiya.",
          "Thumbnails! Ek hi mission: scroll karte hue thumb ko rokna.",
          "Aur Arcane Type — jahan letters bilkul shaant baithne ko tayyar nahi the.",
        ],
        outro: "Aur hum pohanch gaye! Saath kaam karna ho toh neeche email bhejo!",
      },
      surprise: {
        intro: "Okay, toh main Humair hoon... ek second, main movie trailer jaisa kyun sound kar raha hoon? Kya main AI voice hoon?",
        features: "Chalo chhodo, aage badhte hain. Left mein web design, right mein video, aur corner mein 20-track music player.",
        design: "12-column grid, Playfair Display headings... kaafi clean hai, bhale hi ek robot tareef kar raha ho.",
        process: "HTML, CSS aur vanilla JS mein hand-coded. Sirf zidd aur thandi coffee ka kamaal hai.",
        worksIntro: "Chalo kaam dekhte hain, isse pehle ki cursor aur ajeeb harkatein kare.",
        worksItems: [
          "Codex, editorial notes platform. Sab normal hai. Bilkul normal.",
          "Nocturne Audio, synth store. Cursor abhi behave kar raha hai... filhaal.",
          "Vesper, film collective. Art direction aur build.",
          "The Architecture of Silence... ek quiet mini-doc.",
          "High-CTR thumbnail suite... jise cursor ne shayad seriously le liya.",
          "Arcane Type, broadcast motion package. Poora maine animate kiya.",
        ],
        lostCaption: "Ruko... cursor kahan ja raha hai?! Arre woh top button hai! Wapas aa! Okay... ye rogue ho gaya. Recalibrating...",
        outro: "Chalo, wapas track pe aa gaye. Real mujhse kaam karwana ho toh neeche email button dabao.",
      },
      chaos: {
        intro: "CHAOS mode chalu! Koi script nahi, tez cursor, full entertainment.",
        features: "Left mein code, right mein timeline, aur music player corner mein chill kar raha hai.",
        design: "12 columns ka order... jise humara cursor abhi todne wala hai.",
        process: "Zero frameworks, pure vanilla JS aur raat ke 2 baje wali energy.",
        worksIntro: "Portfolio speedrun shuru! Blink mat karna.",
        worksItems: [
          "Codex: notes app jo meri handwriting se lakh guna better hai.",
          "Nocturne Audio: synths jo laptop fan se better bajte hain.",
          "Vesper: indie cinema vibes.",
          "Architecture of Silence: headphones pe kaafi loud tha.",
          "Thumbnail Suite: clickbait nahi, click-science!",
          "Arcane Type: letters Doing Parkour.",
        ],
        outro: "Chaos mode complete! Email neeche hai, milte hain!",
      },
    },

    // [Feature 12] Behind-the-Scenes Before/After Slider
    bts: {
      title: 'Behind the Scenes · Thumbnail Draft vs Final',
      beforeLabel: 'Raw Draft',
      afterLabel: 'Final Polish',
      beforeSrc: '', // Optional: e.g. 'assets/bts-before.jpg'
      afterSrc: '',  // Optional: e.g. 'assets/bts-after.jpg'
      caption: "Here's a quick behind-the-scenes look — watch the slider compare the rough draft against the final grade, then drag it yourself.",
      hiCaption: "Ek chhota behind-the-scenes look — pehle rough draft aur ab final polish dekho, phir khud drag karke compare karo.",
    },

    // [Feature 13] Easter Egg Hunt
    easterEggs: {
      total: 3,
      hintCaption: "Psst... there are 3 hidden secrets on this page (the brand rune, the top button, and a classic key code).",
      hiHintCaption: "Psst... is page pe 3 chhuppe hue secrets hain (brand logo, top button, aur ek classic key code).",
    },

    // [Feature 16] Time-Aware Greetings
    timeGreetings: {
      en: {
        morning: "Good morning, early bird! ",
        afternoon: "Good afternoon! ",
        evening: "Good evening, night owl. ",
        night: "Burning the midnight oil, night owl? ",
      },
      hi: {
        morning: "Subah bakhair, early bird! ",
        afternoon: "Good afternoon! ",
        evening: "Good evening, night owl. ",
        night: "Raat ke is waqt bhi jaag rahe ho, night owl? ",
      },
    },
  };

  /* ========================================================================
     1B. CURSOR PERSONALITY CONFIG (Tweak all style knobs here)
     ======================================================================== */
  const CURSOR_STYLES = {
    simple: {
      moveDuration: [800, 1200],
      easing: 'smooth',
      wobble: [0.06, 0.12],
      spiralChance: 0,
      overshoot: [0, 0],
      settleMs: 0,
      settleBounce: false,
      idle: { mode: 'still', ampX: 0.9, ampY: 0.9, speed: 0.0014 },
      click: { style: 'quiet', sfx: 'click' },
      look: { className: 'tour-cursor--simple', trail: 'none', tiltWithTravel: false },
      special: {},
    },

    corporate: {
      moveDuration: [700, 1000],
      easing: 'crisp',
      wobble: [0.07, 0.13],
      spiralChance: 0,
      overshoot: [2, 4],
      settleMs: 120,
      settleBounce: false,
      idle: { mode: 'steady-preview', ampX: 0, ampY: 0, speed: 0, previewIntervalMs: 3200 },
      click: { style: 'ring', sfx: 'click' },
      look: { className: 'tour-cursor--corporate', trail: 'thin', tiltWithTravel: false },
      special: { traceTextBeforeHighlight: true },
    },

    whimsical: {
      moveDuration: [600, 1100],
      easing: 'spring',
      wobble: [0.24, 0.42],
      spiralChance: 0.35,
      overshoot: [8, 15],
      settleMs: 240,
      settleBounce: true,
      idle: { mode: 'figure-eight', ampX: 4.5, ampY: 2.6, speed: 0.0022, wanderChance: 0.45 },
      click: { style: 'confetti', sfx: 'click' },
      look: { className: 'tour-cursor--whimsical', trail: 'sparkle', tiltWithTravel: true },
      special: { reactToContent: true },
    },

    surprise: {
      moveDuration: [1050, 1450],
      easing: 'cinematic',
      wobble: [0.14, 0.24],
      spiralChance: 0,
      overshoot: [3, 6],
      settleMs: 160,
      settleBounce: false,
      idle: { mode: 'cinematic', ampX: 1.4, ampY: 1.4, speed: 0.0012 },
      click: { style: 'shake', sfx: 'click' },
      look: { className: 'tour-cursor--surprise', trail: 'glow', tiltWithTravel: false },
      special: {
        twitchDuringSetup: true,
        twitchChance: 0.65,
        twitchOffsetPx: [5, 11],
        rogueStep: true,
        sheepishAfterRogue: { durationMultiplier: 1.35, wobbleMultiplier: 0.55 },
      },
    },

    chaos: {
      moveDuration: [280, 520],
      easing: 'spring',
      wobble: [0.32, 0.55],
      spiralChance: 0.6,
      overshoot: [12, 22],
      settleMs: 160,
      settleBounce: true,
      idle: { mode: 'figure-eight', ampX: 7, ampY: 5, speed: 0.0045 },
      click: { style: 'confetti', sfx: 'chaosClick' },
      look: { className: 'tour-cursor--surprise', trail: 'glow', tiltWithTravel: true },
      special: { reactToContent: true },
    },
  };

  /* ========================================================================
     1C. EDITORIAL HIGHLIGHT CONFIG (1. Focus-Lighting, 2. Hairline Underline, 3. Circle)
     ======================================================================== */
  const HIGHLIGHT_CONFIG = {
    dimOpacity: 0.82,           // Keep characters readable (no dark dip)
    readOpacity: 0.92,          // Previously spoken word opacity
    lightColor: 'var(--tour-highlight, #e6e5dc)',
    accentColor: 'var(--tour-accent, #a22c29)',
    strokeWidth: 1.5,           // Hairline underline & circle stroke (px)
    underlineOffsetEm: 0.12,    // Distance below text baseline
    drawDurationMs: 240,        // Fast hairline underline draw-on
    staggerMs: 40,              // Fast multi-line segment stagger
    exitDurationMs: 180,        // Fast fade-out at step end
    circle: {
      maxPerTour: 2,
      padding: 6,
      strokeWidth: 1.5,
      iterations: 1,
      animationDuration: 360,
    },
    styles: {
      simple: { focusLighting: true, underline: false, circle: false },
      corporate: { focusLighting: true, underline: 'headings', circle: false },
      whimsical: { focusLighting: true, underline: true, circle: true },
      surprise: { focusLighting: true, underline: 'headings', circle: false, rogueFlicker: true },
      chaos: { focusLighting: true, underline: true, circle: true },
    },
  };

  /* ========================================================================
     1D. FOCUS, BLUR OVERLAY & BROWSE FOCUS CONFIG (Tweak knobs here)
     ======================================================================== */
  const FOCUS_CONFIG = {
    blurPx: 0,
    mobileBlurPx: 0,
    tintAlpha: 0,
    paddingPx: 18,
    maskMoveMs: 260,
    blurRampMs: 0,
    scrollSpeedPxPerSec: 380,
    maxScrollMs: 1100,
    // [Section 3] Browse focus outside tour disabled (all blur removed)
    focusOnScroll: false,
    focusOnHover: false,
    browseBandRootMargin: '-30% 0px -30% 0px',
    browseDimBlurPx: 0,
    browseDimOpacity: 1,
    hoverDelayMs: 120,
  };

  /* ========================================================================
     2. STATE & ENVIRONMENT
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobileOrCoarse = () =>
    window.matchMedia('(max-width: 768px)').matches ||
    window.matchMedia('(pointer: coarse)').matches;

  const tourDebugEnabled = window.location.search.includes('tourdebug=1');
  function tourDebug(event, detail = {}) {
    if (!tourDebugEnabled) return;
    console.log(`[TourDebug] ${event}`, {
      status: state.status,
      runId: state.runId,
      step: state.stepIndex,
      ...detail,
    });
  }

  /* [STEP 2] Single State Machine: idle | running | paused | transitioning | finished */
  const state = {
    status: 'idle',
    runId: 0,
    stepAbort: null,
    programmaticScroll: false,
    programmaticScrollTimer: null,
    tourOpenedModal: false,
    watchdogTimer: null,
    get active() {
      return this.status === 'running' || this.status === 'paused' || this.status === 'transitioning';
    },
    get paused() {
      return this.status === 'paused';
    },
    styleKey: 'simple',
    trackSrc: TOUR_CONFIG.tracks[0] ? TOUR_CONFIG.tracks[0].src : '',
    uploadedFileUrl: null,
    volume: 0.25, // 25% default
    muted: false,
    sfxEnabled: true,
    ttsEnabled: true,
    language: 'en',
    tourLength: 'full',
    interest: 'all',
    isNarrating: false,
    steps: [],
    stepIndex: 0,
    missingVoiceToastShown: false,
    chaosUnlocked: false,
    secretsFound: [],
    initialScrollY: 0,
    prevBgAudioWasPlaying: false,
    highlightedEl: null,
    circleCount: 0,
    lastStepUsedCircle: false,
    isProgrammaticAction: false,

    // Audio instances
    musicAudio: null,
    musicFadeRaf: null,
    narrationAudio: null,
    narrationFinishResolve: null,

    // Cursor & Scroll animation state
    cursorX: -120,
    cursorY: -120,
    cursorRaf: null,
    idleDriftRaf: null,
    scrollRaf: null,
    hasGoneRogue: false,
  };

  function setTourStatus(nextStatus, reason = '') {
    if (state.status === nextStatus) return;
    const prev = state.status;
    state.status = nextStatus;
    tourDebug('statusChange', { from: prev, to: nextStatus, reason });
  }

  function abortCurrentStep() {
    if (state.stepAbort) {
      try { state.stepAbort.abort(); } catch (_) { }
      state.stepAbort = null;
    }
    if (state.watchdogTimer) {
      window.clearTimeout(state.watchdogTimer);
      state.watchdogTimer = null;
    }
  }

  function setProgrammaticScroll(on) {
    if (state.programmaticScrollTimer) {
      window.clearTimeout(state.programmaticScrollTimer);
      state.programmaticScrollTimer = null;
    }
    if (on) {
      state.programmaticScroll = true;
      state.isProgrammaticAction = true;
    } else {
      state.programmaticScrollTimer = window.setTimeout(() => {
        state.programmaticScroll = false;
        state.isProgrammaticAction = false;
      }, 100);
    }
  }

  /* ========================================================================
     3B. PROCEDURAL WEB AUDIO SFX (Low, Hearable, Zero External Assets)
     ======================================================================== */
  let sfxCtx = null;
  let sfxNoiseBuf = null;
  let lastWordSfxIdx = -1;
  let lastWordSfxAt = 0;

  function ensureSfxContext() {
    if (state.muted) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sfxCtx) {
      sfxCtx = new AudioCtx();
    }
    if (sfxCtx.state === 'suspended') {
      sfxCtx.resume().catch(() => { });
    }
    if (!sfxNoiseBuf && sfxCtx) {
      const len = Math.floor(sfxCtx.sampleRate * 0.12);
      sfxNoiseBuf = sfxCtx.createBuffer(1, len, sfxCtx.sampleRate);
      const data = sfxNoiseBuf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return sfxCtx;
  }

  function playTourSfx(type) {
    if (!TOUR_CONFIG.features.sfx || !state.sfxEnabled || state.muted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // [Feature 8] ~15% base volume, auto-ducked under narration
    const duckMult = state.isNarrating ? 0.35 : 1.0;
    const volScale = 0.75 * duckMult;

    try {
      if (type === 'click' || type === 'rogueClick' || type === 'chaosClick') {
        if (type === 'chaosClick') {
          [0, 0.032].forEach((offset, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = idx === 0 ? 'square' : 'triangle';
            const f0 = idx === 0 ? 1380 + Math.random() * 260 : 720 + Math.random() * 340;
            const f1 = idx === 0 ? 520 : 1680;
            osc.frequency.setValueAtTime(f0, now + offset);
            osc.frequency.exponentialRampToValueAtTime(f1, now + offset + 0.028);
            gain.gain.setValueAtTime(0.20 * volScale, now + offset);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.034);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + offset);
            osc.stop(now + offset + 0.036);
          });
        } else {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type === 'rogueClick' ? 'triangle' : 'sine';
          const startFreq = type === 'rogueClick' ? 1240 + Math.random() * 250 : 960;
          const endFreq = type === 'rogueClick' ? 320 : 240;
          osc.frequency.setValueAtTime(startFreq, now);
          osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.034);
          gain.gain.setValueAtTime(0.28 * volScale, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.045);
        }

        if (sfxNoiseBuf) {
          const src = ctx.createBufferSource();
          src.buffer = sfxNoiseBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(type === 'chaosClick' ? 2900 : 2400, now);
          bp.Q.setValueAtTime(1.8, now);
          const nGain = ctx.createGain();
          nGain.gain.setValueAtTime(0.20 * volScale, now);
          nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
          src.connect(bp);
          bp.connect(nGain);
          nGain.connect(ctx.destination);
          src.start(now);
          src.stop(now + 0.026);
        }
        return;
      }

      if (type === 'chaosMove') {
        const osc = ctx.createOscillator();
        const bp = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        const fA = 340 + Math.random() * 140;
        const fB = 920 + Math.random() * 380;
        const fC = 460 + Math.random() * 160;
        osc.frequency.setValueAtTime(fA, now);
        osc.frequency.exponentialRampToValueAtTime(fB, now + 0.045);
        osc.frequency.exponentialRampToValueAtTime(fC, now + 0.105);
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1600, now);
        bp.Q.setValueAtTime(2.2, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.12 * volScale, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.115);
        osc.connect(bp);
        bp.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
        return;
      }

      if (type === 'chaosGlitch') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1080 + Math.random() * 220, now);
        osc.frequency.exponentialRampToValueAtTime(280 + Math.random() * 90, now + 0.09);
        gain.gain.setValueAtTime(0.11 * volScale, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.10);
        return;
      }

      if (type === 'typing' || type === 'subtitleChaos') {
        const isChaosSub = type === 'subtitleChaos';
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = isChaosSub ? (Math.random() < 0.5 ? 'triangle' : 'square') : 'sine';
        const f0 = isChaosSub ? 540 + Math.random() * 680 : 1320 + Math.random() * 260;
        const f1 = isChaosSub ? f0 * (0.72 + Math.random() * 0.65) : 780;
        const dur = isChaosSub ? 0.034 : 0.022;
        osc.frequency.setValueAtTime(f0, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(180, f1), now + dur);
        gain.gain.setValueAtTime((isChaosSub ? 0.16 : 0.14) * volScale, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.006);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.008);

        if (sfxNoiseBuf) {
          const src = ctx.createBufferSource();
          src.buffer = sfxNoiseBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(isChaosSub ? 2200 + Math.random() * 700 : 1900, now);
          bp.Q.setValueAtTime(2.4, now);
          const nGain = ctx.createGain();
          nGain.gain.setValueAtTime(0.11 * volScale, now);
          nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
          src.connect(bp);
          bp.connect(nGain);
          nGain.connect(ctx.destination);
          src.start(now);
          src.stop(now + 0.02);
        }
        return;
      }

      if (type === 'scroll') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const baseFreq = 520 + Math.random() * 90;
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.024);
        gain.gain.setValueAtTime(0.16 * volScale, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.03);

        if (sfxNoiseBuf) {
          const src = ctx.createBufferSource();
          src.buffer = sfxNoiseBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(2100, now);
          bp.Q.setValueAtTime(2.0, now);
          const nGain = ctx.createGain();
          nGain.gain.setValueAtTime(0.11 * volScale, now);
          nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
          src.connect(bp);
          bp.connect(nGain);
          nGain.connect(ctx.destination);
          src.start(now);
          src.stop(now + 0.02);
        }
        return;
      }

      if (type === 'whoosh') {
        if (!sfxNoiseBuf) return;
        const src = ctx.createBufferSource();
        src.buffer = sfxNoiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(420, now);
        bp.frequency.exponentialRampToValueAtTime(1200, now + 0.095);
        bp.Q.setValueAtTime(1.2, now);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14 * volScale, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.115);
        src.connect(bp);
        bp.connect(gain);
        gain.connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.12);
        return;
      }

      if (type === 'highlight') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.09);
        gain.gain.setValueAtTime(0.11 * volScale, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
        return;
      }

      if (type === 'rogue') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(820, now + 0.06);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.12);
        gain.gain.setValueAtTime(0.14 * volScale, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.14);
        return;
      }

      if (type === 'recalibrate') {
        [440, 587.33].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const t0 = now + i * 0.075;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t0);
          gain.gain.setValueAtTime(0.13 * volScale, t0);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.14);
        });
      }
    } catch (_) {
      // Ignore Web Audio errors if blocked
    }
  }

  /* ========================================================================
     2B. LOCALSTORAGE PERSISTENCE (Feature 3, 13, 14, 15)
     ======================================================================== */
  const STORAGE_KEY = 'grimoire_tour_prefs_v1';

  function loadPrefs() {
    if (!TOUR_CONFIG.features.rememberChoices) return {};
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function savePrefs(patch = {}) {
    if (!TOUR_CONFIG.features.rememberChoices) return;
    try {
      const prev = loadPrefs();
      const next = Object.assign({}, prev, {
        styleKey: state.styleKey,
        trackSrc: state.trackSrc,
        volume: state.volume,
        muted: state.muted,
        sfxEnabled: state.sfxEnabled,
        language: state.language,
        tourLength: state.tourLength,
        interest: state.interest,
        chaosUnlocked: state.chaosUnlocked,
        secretsFound: state.secretsFound,
      }, patch);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (_) {
      // Ignore storage errors (private mode / quota)
    }
  }

  /* ========================================================================
     3. BUILD DOM ELEMENTS (Setup Modal, Fake Cursor, Floating HUD, Overlays)
     ======================================================================== */
  let setupModal;
  let tourCursor;
  let tourCursorTag;
  let tourHud;
  let tourSubtitles;
  let subtitlesTextEl;
  let hudChapter;
  let hudChaptersBar;
  let hudStatus;
  let hudProgress;
  let hudPauseBtn;
  let hudTtsBtn;
  let hudSfxBtn;
  let hudMuteBtn;
  let hudVolSlider;
  let hudShortcutsPop;
  let tourSpotlight;
  let tourBudgetToast;
  let tourBtsOverlay;
  let tourEndCard;
  let tourSecretsBadge;
  let tourCompletedSticker;
  let subtitleWordSpans = [];
  let subtitleWordRanges = [];

  function createTourUI() {
    const prefs = loadPrefs();
    if (prefs.styleKey && TOUR_CONFIG.styles[prefs.styleKey]) state.styleKey = prefs.styleKey;
    if (typeof prefs.trackSrc === 'string') state.trackSrc = prefs.trackSrc;
    if (typeof prefs.volume === 'number') state.volume = prefs.volume;
    if (typeof prefs.muted === 'boolean') state.muted = prefs.muted;
    if (typeof prefs.sfxEnabled === 'boolean') state.sfxEnabled = prefs.sfxEnabled;
    if (prefs.language === 'hi' || prefs.language === 'en') state.language = prefs.language;
    if (['short', 'medium', 'full'].includes(prefs.tourLength)) state.tourLength = prefs.tourLength;
    if (['all', 'video', 'thumbnails', 'motion', 'web'].includes(prefs.interest)) state.interest = prefs.interest;
    if (prefs.chaosUnlocked) state.chaosUnlocked = true;
    if (Array.isArray(prefs.secretsFound)) state.secretsFound = prefs.secretsFound;

    setupModal = document.createElement('div');
    setupModal.id = 'tour-setup-modal';
    setupModal.className = 'tour-setup';
    setupModal.setAttribute('role', 'dialog');
    setupModal.setAttribute('aria-modal', 'true');
    setupModal.setAttribute('aria-labelledby', 'tour-setup-title');
    setupModal.hidden = true;

    const styleCardsHTML = Object.entries(TOUR_CONFIG.styles)
      .map(
        ([key, cfg]) => `
        <button
          type="button"
          class="tour-style-card ${key === state.styleKey ? 'is-selected' : ''}"
          data-tour-style="${key}"
          ${cfg.hidden && !state.chaosUnlocked ? 'hidden' : ''}
        >
          <span class="tour-style-card__name">${cfg.label}</span>
          <span class="tour-style-card__desc">${cfg.description}</span>
        </button>
      `
      )
      .join('');

    const trackOptionsHTML = TOUR_CONFIG.tracks
      .map((t) => `<option value="${t.src}" ${t.src === state.trackSrc ? 'selected' : ''}>${t.title}</option>`)
      .join('');

    const lengths = [
      { key: 'short', label: '30-second' },
      { key: 'medium', label: '2-minute' },
      { key: 'full', label: 'Full' },
    ];
    const interests = [
      { key: 'all', label: 'Everything' },
      { key: 'video', label: 'Video Editing' },
      { key: 'thumbnails', label: 'Thumbnails' },
      { key: 'motion', label: 'Motion Graphics' },
      { key: 'web', label: 'Web Design' },
    ];

    setupModal.innerHTML = `
      <div class="tour-setup__backdrop" data-close-tour-setup></div>
      <div class="tour-setup__dialog">
        <div class="tour-setup__header">
          <div>
            <p class="tour-setup__eyebrow">✦ Guided Walkthrough</p>
            <h2 id="tour-setup-title" class="tour-setup__title">Configure Your Tour</h2>
          </div>
          <button type="button" class="tour-setup__close" data-close-tour-setup aria-label="Close tour setup">✕</button>
        </div>

        <div class="tour-resume-banner" id="tour-resume-banner" hidden>
          <span>Welcome back! Continue from step <strong id="tour-resume-step">1</strong>?</span>
          <div class="tour-resume-banner__actions">
            <button type="button" class="tour-pill-btn is-selected" id="tour-resume-btn">Continue where you left off</button>
            <button type="button" class="tour-pill-btn" id="tour-fresh-btn">Start fresh</button>
          </div>
        </div>

        <div class="tour-setup__group">
          <span class="tour-setup__label">1. Choose Tour Style</span>
          <div class="tour-style-grid" id="tour-style-grid">${styleCardsHTML}</div>
        </div>

        <div class="tour-setup__group" ${TOUR_CONFIG.features.interestFilter ? '' : 'hidden'}>
          <span class="tour-setup__label">2. Pick Your Interest</span>
          <div class="tour-pill-row" id="tour-interest-row">
            ${interests.map((it) => `<button type="button" class="tour-pill-btn ${it.key === state.interest ? 'is-selected' : ''}" data-tour-interest="${it.key}">${it.label}</button>`).join('')}
          </div>
        </div>

        <div class="tour-setup__group" ${TOUR_CONFIG.features.lengthChooser ? '' : 'hidden'}>
          <span class="tour-setup__label">3. Tour Length</span>
          <div class="tour-pill-row" id="tour-length-row">
            ${lengths.map((ln) => `<button type="button" class="tour-pill-btn ${ln.key === state.tourLength ? 'is-selected' : ''}" data-tour-length="${ln.key}">${ln.label}</button>`).join('')}
          </div>
        </div>

        <div class="tour-setup__group" ${TOUR_CONFIG.features.hindiOption ? '' : 'hidden'}>
          <span class="tour-setup__label">4. Language / Narration</span>
          <div class="tour-pill-row" id="tour-lang-row">
            <button type="button" class="tour-pill-btn ${state.language === 'en' ? 'is-selected' : ''}" data-tour-lang="en">English</button>
            <button type="button" class="tour-pill-btn ${state.language === 'hi' ? 'is-selected' : ''}" data-tour-lang="hi">Hindi / Hinglish</button>
          </div>
        </div>

        <div class="tour-setup__group">
          <label class="tour-setup__label" for="tour-track-select">5. Soundtrack</label>
          <div class="tour-setup__row">
            <select id="tour-track-select" class="tour-select">${trackOptionsHTML}</select>
            <label class="tour-upload-btn">
              <span>Upload Audio…</span>
              <input type="file" id="tour-audio-upload" accept="audio/*" />
            </label>
          </div>
          <div class="tour-upload-name" id="tour-upload-name"></div>
        </div>

        <div class="tour-setup__toggles">
          <label class="tour-volume-wrap">
            <span>Vol</span>
            <input type="range" id="tour-volume-slider" min="0" max="1" step="0.05" value="${state.volume}" />
          </label>
          <label class="tour-check">
            <input type="checkbox" id="tour-mute-check" ${state.muted ? 'checked' : ''} />
            <span>Mute Music</span>
          </label>
          <label class="tour-check">
            <input type="checkbox" id="tour-tts-check" ${state.ttsEnabled ? 'checked' : ''} />
            <span>Voice Narration</span>
          </label>
          <label class="tour-check" ${TOUR_CONFIG.features.sfx ? '' : 'hidden'}>
            <input type="checkbox" id="tour-sfx-check" ${state.sfxEnabled ? 'checked' : ''} />
            <span>Sound FX</span>
          </label>
        </div>

        <div class="tour-setup__actions">
          <button type="button" class="btn btn--ghost" data-close-tour-setup>Cancel</button>
          <button type="button" class="btn btn--primary" id="tour-start-confirm">Start Tour →</button>
        </div>
      </div>
    `;

    tourCursor = document.createElement('div');
    tourCursor.id = 'tour-cursor';
    tourCursor.className = 'tour-cursor';
    tourCursor.classList.remove('is-rogue', 'is-clicking');
    tourCursor.hidden = true;
    tourCursor.setAttribute('aria-hidden', 'true');
    tourCursor.innerHTML = `
      <div class="tour-cursor__ripple"></div>
      <div class="tour-cursor__pointer">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 2L20 11L12 13.5L9.5 21L4 2Z" fill="#b9baa3" stroke="#0a100d" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="tour-cursor__tag" id="tour-cursor-tag">Guide</span>
    `;
    tourCursorTag = tourCursor.querySelector('#tour-cursor-tag');

    tourHud = document.createElement('aside');
    tourHud.id = 'tour-hud';
    tourHud.className = 'tour-hud';
    tourHud.hidden = true;
    tourHud.setAttribute('aria-label', 'Guided tour controls');
    tourHud.innerHTML = `
      <div class="tour-hud__top">
        <span class="tour-hud__chapter" id="tour-hud-chapter">1 / 6</span>
        <span class="tour-hud__status" id="tour-hud-status">Play</span>
      </div>
      <div class="tour-hud__chapters" id="tour-hud-chapters" role="navigation" aria-label="Tour chapters"></div>
      <div class="tour-hud__progress" aria-hidden="true">
        <div class="tour-hud__progress-fill" id="tour-hud-progress"></div>
      </div>
      <div class="tour-hud__controls">
        <button type="button" class="tour-hud__btn" id="tour-prev-btn" title="Previous step (Left)" aria-label="Previous step">‹</button>
        <button type="button" class="tour-hud__btn" id="tour-pause-btn" title="Pause / Resume (Space)" aria-label="Pause or resume tour">❚❚</button>
        <button type="button" class="tour-hud__btn" id="tour-skip-btn" title="Next step (Right)" aria-label="Next step">›</button>
        <button type="button" class="tour-hud__btn" id="tour-tts-btn" title="Toggle voice narration" aria-label="Toggle voice narration">TTS</button>
        <button type="button" class="tour-hud__btn" id="tour-sfx-btn" title="Toggle sound effects" aria-label="Toggle sound effects">SFX</button>
        <button type="button" class="tour-hud__btn" id="tour-mute-btn" title="Mute / Unmute (M)" aria-label="Mute or unmute music">VOL</button>
        <input type="range" class="tour-hud__volume" id="tour-hud-volume" min="0" max="1" step="0.05" value="${state.volume}" title="Music volume" aria-label="Tour music volume" />
        <button type="button" class="tour-hud__btn" id="tour-help-btn" title="Keyboard shortcuts" aria-label="Show keyboard shortcuts">?</button>
        <button type="button" class="tour-hud__btn tour-hud__btn--exit" id="tour-exit-btn" title="Exit tour (Esc)" aria-label="Exit tour">✕</button>
      </div>
      <div class="tour-shortcuts-pop" id="tour-shortcuts-pop" hidden>
        <kbd>Space</kbd> Pause &nbsp; <kbd>←</kbd>/<kbd>→</kbd> Step &nbsp; <kbd>M</kbd> Mute &nbsp; <kbd>Esc</kbd> Exit
      </div>
    `;

    tourSubtitles = document.createElement('div');
    tourSubtitles.id = 'tour-subtitles';
    tourSubtitles.className = 'tour-subtitles';
    tourSubtitles.hidden = true;
    tourSubtitles.setAttribute('aria-live', 'polite');
    tourSubtitles.innerHTML = `<p class="tour-subtitles__text" id="tour-subtitles-text"></p>`;

    // [Section 2] Fast Feathered Blur Overlay (CSS radial-gradient mask, zero SVG filter)
    tourSpotlight = document.createElement('div');
    tourSpotlight.id = 'tour-blur-overlay';
    tourSpotlight.className = 'tour-blur-overlay';
    tourSpotlight.hidden = true;
    tourSpotlight.setAttribute('aria-hidden', 'true');
    tourSpotlight.style.setProperty('--tour-blur-px', `${FOCUS_CONFIG.blurPx}px`);

    // [Rule: No-Voiceover Fallback] Bottom-right slide-in toast
    tourBudgetToast = document.createElement('div');
    tourBudgetToast.id = 'tour-budget-toast';
    tourBudgetToast.className = 'tour-budget-toast';
    tourBudgetToast.hidden = true;
    tourBudgetToast.setAttribute('role', 'status');
    tourBudgetToast.innerHTML = `
      <span>Ran out of budget for voice-over, so this part has no voice-over.</span>
      <button type="button" class="tour-budget-toast__close" id="tour-budget-toast-close" aria-label="Dismiss notice">✕</button>
    `;

    // [Feature 12] Behind-the-Scenes Before/After Slider
    tourBtsOverlay = document.createElement('div');
    tourBtsOverlay.id = 'tour-bts';
    tourBtsOverlay.className = 'tour-bts';
    tourBtsOverlay.hidden = true;
    tourBtsOverlay.setAttribute('role', 'region');
    tourBtsOverlay.setAttribute('aria-label', 'Behind the scenes comparison');
    const bts = TOUR_CONFIG.bts;
    tourBtsOverlay.innerHTML = `
      <div class="tour-bts__header">
        <span>✦ ${bts.title}</span>
        <span>${bts.beforeLabel} / ${bts.afterLabel}</span>
      </div>
      <div class="tour-bts__stage" id="tour-bts-stage">
        <div class="tour-bts__layer">
          ${bts.afterSrc ? `<img src="${bts.afterSrc}" alt="${bts.afterLabel}" />` : `<div class="tour-bts__fallback tour-bts__fallback--final"><strong>${bts.afterLabel}</strong><span>Color Graded · Final Lighting</span></div>`}
        </div>
        <div class="tour-bts__layer tour-bts__layer--before" id="tour-bts-before">
          ${bts.beforeSrc ? `<img src="${bts.beforeSrc}" alt="${bts.beforeLabel}" />` : `<div class="tour-bts__fallback tour-bts__fallback--raw"><strong>${bts.beforeLabel}</strong><span>Wireframe · Rough Layout</span></div>`}
        </div>
        <div class="tour-bts__divider" id="tour-bts-divider"></div>
        <div class="tour-bts__handle" id="tour-bts-handle">⇄</div>
      </div>
      <input type="range" class="tour-bts__range" id="tour-bts-range" min="0" max="100" value="50" aria-label="Before and after comparison slider" />
    `;

    // [Feature 2 & 11] End-of-Tour CTA Card
    tourEndCard = document.createElement('div');
    tourEndCard.id = 'tour-end-card';
    tourEndCard.className = 'tour-end-card';
    tourEndCard.hidden = true;
    tourEndCard.setAttribute('role', 'dialog');
    tourEndCard.setAttribute('aria-modal', 'true');
    tourEndCard.setAttribute('aria-label', 'Tour complete');
    tourEndCard.innerHTML = `
      <div class="tour-end-card__dialog">
        <span class="tour-end-card__badge">✦ Tour Completed</span>
        <h2 class="tour-end-card__title">Ready to Build Something Great?</h2>
        <p style="margin:0;font-size:0.86rem;opacity:0.82;">How I work with clients from kickoff to delivery:</p>
        <div class="tour-end-card__steps">
          <div class="tour-end-card__step"><strong>1. Brief</strong>Align on goals, scope &amp; visual direction.</div>
          <div class="tour-end-card__step"><strong>2. Draft</strong>Fast iterations with clear checkpoints.</div>
          <div class="tour-end-card__step"><strong>3. Delivery</strong>Polished, production-ready handoff.</div>
        </div>
        <div class="tour-end-card__actions">
          <button type="button" class="btn btn--primary" id="tour-end-quote">Get a Quote / Book a Call</button>
          <button type="button" class="btn btn--ghost" id="tour-end-replay">Take the tour again</button>
          <button type="button" class="btn btn--ghost" id="tour-end-work">Skip to my work</button>
          <button type="button" class="btn btn--ghost" id="tour-end-contact">Contact me</button>
        </div>
      </div>
    `;

    // [Feature 13] Easter Egg Counter Badge
    tourSecretsBadge = document.createElement('div');
    tourSecretsBadge.id = 'tour-secrets-badge';
    tourSecretsBadge.className = 'tour-secrets-badge';
    tourSecretsBadge.hidden = true;

    // [Feature 15] "You Finished the Tour" Sticker
    tourCompletedSticker = document.createElement('button');
    tourCompletedSticker.type = 'button';
    tourCompletedSticker.id = 'tour-completed-sticker';
    tourCompletedSticker.className = 'tour-completed-sticker';
    tourCompletedSticker.hidden = !prefs.completed;
    tourCompletedSticker.textContent = '✦ Tour Completed · Replay';
    tourCompletedSticker.setAttribute('aria-label', 'You finished the tour — click to replay');

    document.body.appendChild(tourSpotlight);
    document.body.appendChild(setupModal);
    document.body.appendChild(tourCursor);
    document.body.appendChild(tourHud);
    document.body.appendChild(tourSubtitles);
    document.body.appendChild(tourBudgetToast);
    document.body.appendChild(tourBtsOverlay);
    document.body.appendChild(tourEndCard);
    document.body.appendChild(tourSecretsBadge);
    document.body.appendChild(tourCompletedSticker);

    hudChapter = tourHud.querySelector('#tour-hud-chapter');
    hudChaptersBar = tourHud.querySelector('#tour-hud-chapters');
    hudStatus = tourHud.querySelector('#tour-hud-status');
    hudProgress = tourHud.querySelector('#tour-hud-progress');
    hudShortcutsPop = tourHud.querySelector('#tour-shortcuts-pop');
    hudPauseBtn = tourHud.querySelector('#tour-pause-btn');
    hudTtsBtn = tourHud.querySelector('#tour-tts-btn');
    hudSfxBtn = tourHud.querySelector('#tour-sfx-btn');
    hudMuteBtn = tourHud.querySelector('#tour-mute-btn');
    hudVolSlider = tourHud.querySelector('#tour-hud-volume');
    subtitlesTextEl = tourSubtitles.querySelector('#tour-subtitles-text');
  }

  /* ========================================================================
     4. MUSIC PLAYER (Default 25%, Auto-Duck to 10% During Narration, Smooth Fade)
     ======================================================================== */
  function getTargetMusicVolume() {
    if (state.muted) return 0;
    if (state.isNarrating) return Math.min(state.volume, 0.10);
    return state.volume;
  }

  function fadeMusicTo(targetVol, durationMs = 450) {
    if (!state.musicAudio) return;
    if (state.musicFadeRaf) {
      window.cancelAnimationFrame(state.musicFadeRaf);
      state.musicFadeRaf = null;
    }

    const audio = state.musicAudio;
    const startVol = audio.volume;
    const delta = targetVol - startVol;
    if (Math.abs(delta) < 0.005 || durationMs <= 0) {
      audio.volume = targetVol;
      return;
    }

    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      audio.volume = Math.max(0, Math.min(1, startVol + delta * eased));
      if (t < 1) {
        state.musicFadeRaf = window.requestAnimationFrame(step);
      } else {
        state.musicFadeRaf = null;
      }
    }
    state.musicFadeRaf = window.requestAnimationFrame(step);
  }

  const preloadedTourAudioMap = new Map();

  function resolveTourAudioUrl(url) {
    return (url && preloadedTourAudioMap.get(url)) || url;
  }

  function preloadAllTourAudios() {
    if (typeof fetch !== 'function') return;
    const urls = new Set();
    TOUR_CONFIG.tracks.forEach((t) => {
      if (t && t.src) urls.add(t.src);
    });
    if (Array.isArray(TOUR_CONFIG.existingClips)) {
      TOUR_CONFIG.existingClips.forEach((filename) => {
        const prefix = String(filename).replace(/^hi-/, '').split('-')[0];
        const styleCfg = TOUR_CONFIG.styles[prefix];
        if (styleCfg && styleCfg.narrationDir) {
          urls.add(`narrations/${encodeURIComponent(styleCfg.narrationDir)}/${filename}`);
        }
      });
    }
    Promise.allSettled(
      Array.from(urls).map((url) => {
        if (preloadedTourAudioMap.has(url)) return Promise.resolve();
        return fetch(url, { cache: 'force-cache' })
          .then((res) => (res.ok ? res.blob() : null))
          .then((blob) => {
            if (blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
              preloadedTourAudioMap.set(url, URL.createObjectURL(blob));
            }
          })
          .catch(() => {});
      })
    );
  }

  function startTourMusic() {
    const src = state.uploadedFileUrl || resolveTourAudioUrl(state.trackSrc);
    if (!src) return;

    if (!state.musicAudio) {
      state.musicAudio = new Audio();
      state.musicAudio.loop = true;
    }
    state.musicAudio.src = src;
    state.musicAudio.volume = 0;
    state.musicAudio.muted = state.muted;
    state.musicAudio
      .play()
      .then(() => {
        fadeMusicTo(getTargetMusicVolume(), 800);
      })
      .catch(() => { });
  }

  function stopTourMusic() {
    if (!state.musicAudio) return;
    fadeMusicTo(0, 350);
    const audio = state.musicAudio;
    window.setTimeout(() => {
      if (!state.active) {
        audio.pause();
        audio.currentTime = 0;
      }
    }, 380);
  }

  /* ========================================================================
     5. NARRATION AUDIO PLAYER & WORD-SYNCED SUBTITLES
     ======================================================================== */
  function getNarrationAudioUrl(styleKey, stepIndex) {
    const cfg = TOUR_CONFIG.styles[styleKey];
    if (!cfg || !cfg.narrationDir || stepIndex < 0) return '';
    const num = String(stepIndex + 1).padStart(2, '0');
    const prefix = state.language === 'hi' ? 'hi-' : '';
    const filename = `${prefix}${styleKey}-${num}.wav`;
    return {
      filename,
      url: `narrations/${encodeURIComponent(cfg.narrationDir)}/${filename}`,
    };
  }

  let budgetToastTimer = null;

  function showBudgetToast() {
    if (!tourBudgetToast || state.missingVoiceToastShown) return;
    state.missingVoiceToastShown = true;
    tourBudgetToast.hidden = false;
    window.requestAnimationFrame(() => {
      tourBudgetToast.classList.add('is-visible');
    });
    if (budgetToastTimer) window.clearTimeout(budgetToastTimer);
    budgetToastTimer = window.setTimeout(() => {
      dismissBudgetToast();
    }, 6000);
  }

  function dismissBudgetToast() {
    if (!tourBudgetToast) return;
    if (budgetToastTimer) {
      window.clearTimeout(budgetToastTimer);
      budgetToastTimer = null;
    }
    tourBudgetToast.classList.remove('is-visible');
    window.setTimeout(() => {
      if (!tourBudgetToast.classList.contains('is-visible')) {
        tourBudgetToast.hidden = true;
      }
    }, 300);
  }

  async function checkNarrationAvailable(audioInfo) {
    if (!audioInfo || !audioInfo.url) return false;
    if (Array.isArray(TOUR_CONFIG.existingClips) && TOUR_CONFIG.existingClips.includes(audioInfo.filename)) {
      return true;
    }
    try {
      const res = await fetch(audioInfo.url, { method: 'HEAD' });
      return res.ok;
    } catch (_) {
      return false;
    }
  }

  function renderSubtitleWords(text) {
    if (!subtitlesTextEl) return;
    subtitlesTextEl.innerHTML = '';
    subtitleWordSpans = [];
    subtitleWordRanges = [];
    lastWordSfxIdx = -1;

    const words = String(text || '').split(/\s+/).filter(Boolean);
    let cursor = 0;
    let totalWeight = 0;

    const weights = words.map((w) => {
      const pause = /[.,!?…]/.test(w) ? 4 : 0;
      const weight = Math.max(2, w.length) + pause;
      totalWeight += weight;
      return weight;
    });

    let accum = 0;
    words.forEach((word, idx) => {
      const span = document.createElement('span');
      span.className = 'tour-word';
      span.textContent = word;
      subtitlesTextEl.appendChild(span);
      subtitleWordSpans.push(span);

      const startChar = text.indexOf(word, cursor);
      cursor = startChar >= 0 ? startChar + word.length : cursor;
      const startRatio = totalWeight ? accum / totalWeight : idx / words.length;
      accum += weights[idx];
      const endRatio = totalWeight ? accum / totalWeight : (idx + 1) / words.length;
      subtitleWordRanges.push({ startRatio, endRatio, startChar });
    });
  }

  function highlightWordAtIndex(activeIdx) {
    if (
      state.active &&
      !state.paused &&
      !state.isNarrating &&
      activeIdx >= 0 &&
      activeIdx < subtitleWordSpans.length &&
      activeIdx !== lastWordSfxIdx
    ) {
      lastWordSfxIdx = activeIdx;
      const nowMs = performance.now();
      if (nowMs - lastWordSfxAt > 70) {
        lastWordSfxAt = nowMs;
        playTourSfx(state.styleKey === 'chaos' ? 'subtitleChaos' : 'typing');
      }
    }
    subtitleWordSpans.forEach((span, idx) => {
      span.classList.toggle('is-spoken', idx < activeIdx);
      span.classList.toggle('is-current', idx === activeIdx);
    });
  }

  function highlightWordAtProgress(ratio) {
    if (syncFocusHighlightProgress) syncFocusHighlightProgress(ratio);
    if (!subtitleWordRanges.length) return;
    const clamped = Math.max(0, Math.min(0.9999, ratio));
    const idx = subtitleWordRanges.findIndex(
      (r) => clamped >= r.startRatio && clamped <= r.endRatio
    );
    highlightWordAtIndex(idx >= 0 ? idx : subtitleWordRanges.length - 1);
  }

  function stopNarration() {
    state.isNarrating = false;
    fadeMusicTo(getTargetMusicVolume(), 450);

    if (state.narrationAudio) {
      state.narrationAudio.pause();
      state.narrationAudio.src = '';
    }
    if (state.narrationFinishResolve) {
      state.narrationFinishResolve();
      state.narrationFinishResolve = null;
    }
  }

  async function animateSubtitlesOnly(text, signal) {
    const readMs = Math.max(3000, String(text || '').length * 60);
    const start = performance.now();
    let pausedAccum = 0;
    let pauseAt = null;
    await new Promise((resolve) => {
      let rafId = null;
      const done = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        if (signal) signal.removeEventListener('abort', done);
        resolve();
      };
      if (signal && signal.aborted) { done(); return; }
      if (signal) signal.addEventListener('abort', done, { once: true });

      function step(now) {
        if (!state.active || (signal && signal.aborted)) {
          done();
          return;
        }
        if (state.paused) {
          if (!pauseAt) pauseAt = now;
          rafId = window.requestAnimationFrame(step);
          return;
        }
        if (pauseAt) {
          pausedAccum += now - pauseAt;
          pauseAt = null;
        }
        const ratio = Math.min(1, (now - start - pausedAccum) / readMs);
        highlightWordAtProgress(ratio);
        if (ratio < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          done();
        }
      }
      rafId = window.requestAnimationFrame(step);
    });
  }

  async function speakAndWait(text, audioInfo, signal, touchWatchdog) {
    if (!state.active || (signal && signal.aborted)) return;

    if (!state.ttsEnabled) {
      await animateSubtitlesOnly(text, signal);
      return;
    }

    const exists = await checkNarrationAvailable(audioInfo);
    if (!state.active || (signal && signal.aborted)) return;

    if (!exists) {
      showBudgetToast();
      state.isNarrating = false;
      fadeMusicTo(getTargetMusicVolume(), 300);
      await animateSubtitlesOnly(text, signal);
      return;
    }

    const audioUrl = audioInfo.url;
    state.isNarrating = true;
    fadeMusicTo(getTargetMusicVolume(), 300);

    let played = false;
    try {
      played = await new Promise((resolve) => {
        if (!state.narrationAudio) state.narrationAudio = new Audio();
        const audio = state.narrationAudio;
        let syncRaf = null;
        let settled = false;

        const syncLoop = () => {
          if (!state.active || audio.ended || (signal && signal.aborted)) return;
          if (audio.duration && Number.isFinite(audio.duration)) {
            highlightWordAtProgress(audio.currentTime / audio.duration);
          }
          if (touchWatchdog) touchWatchdog();
          if (!audio.paused) {
            syncRaf = window.requestAnimationFrame(syncLoop);
          }
        };

        const cleanup = (didPlay) => {
          if (settled) return;
          settled = true;
          if (syncRaf) window.cancelAnimationFrame(syncRaf);
          if (signal) signal.removeEventListener('abort', onAbort);
          if (didPlay) highlightWordAtIndex(subtitleWordSpans.length);
          audio.onended = null;
          audio.onerror = null;
          audio.onplay = null;
          state.narrationFinishResolve = null;
          resolve(didPlay);
        };

        const onAbort = () => {
          try { audio.pause(); } catch (_) { }
          cleanup(false);
        };
        if (signal && signal.aborted) { cleanup(false); return; }
        if (signal) signal.addEventListener('abort', onAbort, { once: true });

        state.narrationFinishResolve = () => cleanup(true);
        audio.onplay = () => {
          if (touchWatchdog) touchWatchdog();
          syncRaf = window.requestAnimationFrame(syncLoop);
        };
        audio.onended = () => cleanup(true);
        audio.onerror = () => cleanup(false);
        audio.src = resolveTourAudioUrl(audioUrl);
        audio.play().catch(() => cleanup(false));
      });
    } catch (_) {
      played = false;
    }

    if (!played && state.active && !(signal && signal.aborted)) {
      state.isNarrating = false;
      fadeMusicTo(getTargetMusicVolume(), 300);
      showBudgetToast();
      await animateSubtitlesOnly(text, signal);
    }

    state.isNarrating = false;
    fadeMusicTo(getTargetMusicVolume(), 500);
  }

  /* ========================================================================
     6. [Section 1] CENTER TARGET PROPERLY: focusTarget(el)
     ======================================================================== */
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function getUsableViewportBounds() {
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    let top = 12;
    let bottom = vh - 12;
    let left = 12;
    let right = vw - 12;

    const header = document.querySelector('.site-header');
    if (header) {
      const hr = header.getBoundingClientRect();
      if (hr.height > 0 && hr.top < 80) top = Math.max(top, hr.bottom + 8);
    }
    if (tourSubtitles && !tourSubtitles.hidden) {
      const sr = tourSubtitles.getBoundingClientRect();
      if (sr.height > 0) {
        if (sr.top > vh * 0.5) bottom = Math.min(bottom, sr.top - 10);
        else top = Math.max(top, sr.bottom + 10);
      }
    }
    if (tourHud && !tourHud.hidden) {
      const ur = tourHud.getBoundingClientRect();
      if (ur.height > 0 && ur.top < vh * 0.35 && ur.left > vw * 0.5) {
        top = Math.max(top, Math.min(vh * 0.28, ur.bottom + 6));
      }
    }
    return {
      left,
      top,
      right,
      bottom,
      width: Math.max(120, right - left),
      height: Math.max(140, bottom - top),
      centerX: (left + right) * 0.5,
      centerY: (top + bottom) * 0.5,
    };
  }

  function findScrollableParent(el) {
    let cur = el && el.parentElement;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      const st = window.getComputedStyle(cur);
      const canY = /(auto|scroll)/.test(st.overflowY) && cur.scrollHeight > cur.clientHeight + 2;
      const canX = /(auto|scroll)/.test(st.overflowX) && cur.scrollWidth > cur.clientWidth + 2;
      if (canY || canX) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function computeScrollTargets(el) {
    const scroller = findScrollableParent(el);
    const rect = el.getBoundingClientRect();
    const usable = getUsableViewportBounds();

    if (scroller) {
      const sr = scroller.getBoundingClientRect();
      const maxY = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const maxX = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
      const offsetTopInScroller = rect.top - sr.top + scroller.scrollTop;
      const offsetLeftInScroller = rect.left - sr.left + scroller.scrollLeft;
      const desiredY = rect.height > sr.height * 0.85
        ? offsetTopInScroller - sr.height * 0.15
        : offsetTopInScroller - sr.height * 0.5 + rect.height * 0.5;
      const desiredX = offsetLeftInScroller - sr.width * 0.5 + rect.width * 0.5;
      return {
        scroller,
        startY: scroller.scrollTop,
        startX: scroller.scrollLeft,
        targetY: Math.max(0, Math.min(maxY, desiredY)),
        targetX: Math.max(0, Math.min(maxX, desiredX)),
      };
    }

    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const pageTop = window.scrollY + rect.top;
    const desiredY = rect.height > usable.height
      ? pageTop - usable.top - usable.height * 0.15
      : pageTop + rect.height * 0.5 - usable.centerY;

    return {
      scroller: null,
      startY: window.scrollY,
      startX: window.scrollX,
      targetY: Math.max(0, Math.min(maxY, desiredY)),
      targetX: window.scrollX,
    };
  }

  function applyScrollPos(scroller, x, y) {
    setProgrammaticScroll(true);
    if (scroller) {
      scroller.scrollLeft = x;
      scroller.scrollTop = y;
    } else {
      window.scrollTo(x, y);
    }
  }

  let activeScrollDone = null;

  async function focusTarget(el, signal = state.stepAbort && state.stepAbort.signal) {
    if (!el || (signal && signal.aborted)) return;
    if (activeScrollDone) {
      const prev = activeScrollDone;
      activeScrollDone = null;
      prev();
    }
    const { scroller, startX, startY, targetX, targetY } = computeScrollTargets(el);
    const dy = targetY - startY;
    const dx = targetX - startX;
    const dist = Math.hypot(dx, dy);

    if (prefersReducedMotion || dist < 4) {
      if (dist >= 1) {
        applyScrollPos(scroller, targetX, targetY);
        setProgrammaticScroll(false);
      }
      return;
    }

    const speed = FOCUS_CONFIG.scrollSpeedPxPerSec + (Math.random() - 0.5) * 60;
    const durationMs = Math.min(FOCUS_CONFIG.maxScrollMs, Math.max(420, (dist / speed) * 1000));

    await new Promise((resolve) => {
      if (state.scrollRaf) window.cancelAnimationFrame(state.scrollRaf);
      const startTime = performance.now();
      let pausedAccum = 0;
      let pauseStart = null;
      let lastScrollSfxAt = 0;
      let settled = false;

      const done = () => {
        if (settled) return;
        settled = true;
        if (activeScrollDone === done) activeScrollDone = null;
        if (state.scrollRaf) {
          window.cancelAnimationFrame(state.scrollRaf);
          state.scrollRaf = null;
        }
        if (signal) signal.removeEventListener('abort', done);
        setProgrammaticScroll(false);
        resolve();
      };
      activeScrollDone = done;
      if (signal && signal.aborted) { done(); return; }
      if (signal) signal.addEventListener('abort', done, { once: true });

      function step(now) {
        if (!state.active || (signal && signal.aborted)) {
          done();
          return;
        }
        if (state.paused) {
          if (!pauseStart) pauseStart = now;
          state.scrollRaf = window.requestAnimationFrame(step);
          return;
        }
        if (pauseStart) {
          pausedAccum += now - pauseStart;
          pauseStart = null;
        }

        const elapsed = now - startTime - pausedAccum;
        const t = Math.min(1, elapsed / durationMs);
        const e = easeInOutCubic(t);
        applyScrollPos(scroller, startX + dx * e, startY + dy * e);

        if (t < 0.94 && now - lastScrollSfxAt > 90) {
          lastScrollSfxAt = now;
          playTourSfx('scroll');
        }

        if (t < 1) {
          state.scrollRaf = window.requestAnimationFrame(step);
        } else {
          done();
        }
      }
      state.scrollRaf = window.requestAnimationFrame(step);
    });

    if (!state.active || (signal && signal.aborted)) return;

    // Wait one frame, re-measure, and correct if layout shifted
    await new Promise((r) => window.requestAnimationFrame(r));
    if (!state.active || (signal && signal.aborted)) return;
    const check1 = computeScrollTargets(el);
    if (Math.hypot(check1.targetX - check1.startX, check1.targetY - check1.startY) > 6) {
      applyScrollPos(check1.scroller, check1.targetX, check1.targetY);
      setProgrammaticScroll(false);
    }

    // Repeat check once more after 300ms for late-loading media/fonts
    await waitPausable(300, signal);
    if (!state.active || (signal && signal.aborted)) return;
    const check2 = computeScrollTargets(el);
    if (Math.hypot(check2.targetX - check2.startX, check2.targetY - check2.startY) > 6) {
      applyScrollPos(check2.scroller, check2.targetX, check2.targetY);
      setProgrammaticScroll(false);
    }
  }

  /* ========================================================================
     7. SHARED CURSOR ENGINE (Driven by CURSOR_STYLES)
     ======================================================================== */
  function getCursorConfig() {
    return CURSOR_STYLES[state.styleKey] || CURSOR_STYLES.simple;
  }

  function applyCursorLookClass() {
    if (!tourCursor) return;
    tourCursor.classList.remove(
      'tour-cursor--simple',
      'tour-cursor--corporate',
      'tour-cursor--whimsical',
      'tour-cursor--surprise'
    );
    const cfg = getCursorConfig();
    if (cfg.look && cfg.look.className) {
      tourCursor.classList.add(cfg.look.className);
    }
  }

  function evalEasing(name, t) {
    if (name === 'crisp') {
      return 1 - Math.pow(1 - t, 3);
    }
    if (name === 'spring') {
      const c4 = (2 * Math.PI) / 3;
      if (t === 0 || t === 1) return t;
      return t < 0.72
        ? easeInOutCubic(t / 0.72) * 1.04
        : 1 + Math.pow(2, -10 * ((t - 0.72) / 0.28)) * Math.sin(((t - 0.72) / 0.28) * c4) * 0.04;
    }
    if (name === 'cinematic') {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }
    return easeInOutCubic(t);
  }

  // Subtle speed variation mid-move (accelerate, cruise, decelerate)
  function applyMidMoveSpeedVariation(t) {
    return Math.min(1, Math.max(0, t + Math.sin(t * Math.PI * 2) * 0.032));
  }

  function spawnTrailDot(x, y, trailKind) {
    if (!trailKind || trailKind === 'none' || isMobileOrCoarse() || prefersReducedMotion) return;
    const dot = document.createElement('span');
    dot.className = `tour-cursor-trail tour-cursor-trail--${trailKind}`;
    dot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    document.body.appendChild(dot);
    window.setTimeout(() => dot.remove(), 550);
  }

  function spawnClickSparks(x, y) {
    if (isMobileOrCoarse() || prefersReducedMotion) return;
    const colors = ['#e09f3e', '#b9baa3', '#a22c29', '#2f6690', '#f4f3ee'];
    for (let i = 0; i < 7; i += 1) {
      const spark = document.createElement('span');
      spark.className = 'tour-cursor-spark';
      const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.4;
      const dist = 16 + Math.random() * 18;
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.background = colors[i % colors.length];
      spark.style.setProperty('--sx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      spark.style.setProperty('--sy', `${(Math.sin(angle) * dist).toFixed(1)}px`);
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 600);
    }
  }

  function setPointerTilt(deg) {
    if (!tourCursor) return;
    const ptr = tourCursor.querySelector('.tour-cursor__pointer');
    if (ptr) {
      ptr.style.transform = deg ? `rotate(${deg.toFixed(1)}deg)` : '';
    }
  }

  function stopIdleDrift() {
    if (state.idleDriftRaf) {
      window.cancelAnimationFrame(state.idleDriftRaf);
      state.idleDriftRaf = null;
    }
  }

  function startIdleDrift() {
    stopIdleDrift();
    if (isMobileOrCoarse() || prefersReducedMotion || !tourCursor || tourCursor.hidden) return;

    const cfg = getCursorConfig();
    const idleCfg = cfg.idle || { mode: 'still', ampX: 1, ampY: 1, speed: 0.0015 };
    const baseX = state.cursorX;
    const baseY = state.cursorY;
    const phaseX = Math.random() * Math.PI * 2;
    const phaseY = Math.random() * Math.PI * 2;
    let lastPreviewAt = performance.now();
    let previewing = false;

    function drift(now) {
      if (!state.active || tourCursor.hidden) return;
      if (!state.paused && !previewing) {
        let dx = 0;
        let dy = 0;
        if (idleCfg.mode === 'figure-eight') {
          dx = Math.sin(now * idleCfg.speed + phaseX) * idleCfg.ampX;
          dy = Math.sin(now * idleCfg.speed * 2 + phaseY) * idleCfg.ampY;
        } else if (idleCfg.ampX > 0 || idleCfg.ampY > 0) {
          dx = Math.sin(now * idleCfg.speed + phaseX) * idleCfg.ampX;
          dy = Math.cos(now * (idleCfg.speed * 0.85) + phaseY) * idleCfg.ampY;
        }
        tourCursor.style.transform = `translate3d(${(baseX + dx).toFixed(1)}px, ${(baseY + dy).toFixed(1)}px, 0)`;

        // Corporate: steady idle occasionally taps a small hover preview on next heading
        if (
          idleCfg.mode === 'steady-preview' &&
          idleCfg.previewIntervalMs &&
          state.status === 'running' &&
          !state.cursorRaf &&
          now - lastPreviewAt > idleCfg.previewIntervalMs
        ) {
          lastPreviewAt = now;
          const startRunId = state.runId;
          const startStepIdx = state.stepIndex;
          const stepSignal = state.stepAbort && state.stepAbort.signal;
          const stillSameStep = () =>
            state.active &&
            state.status === 'running' &&
            state.runId === startRunId &&
            state.stepIndex === startStepIdx &&
            !(stepSignal && stepSignal.aborted);

          const nextStep = state.steps[state.stepIndex + 1];
          const nextEl = nextStep && (nextStep.element || document.querySelector(nextStep.selector));
          if (nextEl && stillSameStep()) {
            const r = nextEl.getBoundingClientRect();
            if (r.top > 40 && r.bottom < window.innerHeight - 40) {
              previewing = true;
              moveCursorToElementHuman(nextEl, { durationMs: 420, signal: stepSignal }).then(() => {
                if (!stillSameStep()) return;
                waitPausable(220, stepSignal).then(() => {
                  if (!stillSameStep()) return;
                  moveCursorHuman(baseX, baseY, { durationMs: 420, signal: stepSignal });
                });
              });
              return;
            }
          }
        }
      }
      state.idleDriftRaf = window.requestAnimationFrame(drift);
    }
    state.idleDriftRaf = window.requestAnimationFrame(drift);
  }

  function cubicBezier(p0, p1, p2, p3, t) {
    const u = 1 - t;
    return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
  }

  let activeCursorDone = null;

  function moveCursorHuman(targetX, targetY, opts = {}) {
    if (isMobileOrCoarse() || prefersReducedMotion || !tourCursor) {
      return Promise.resolve();
    }

    stopIdleDrift();
    if (activeCursorDone) {
      const prev = activeCursorDone;
      activeCursorDone = null;
      prev();
    }
    if (state.cursorRaf) window.cancelAnimationFrame(state.cursorRaf);
    tourCursor.hidden = false;

    const cfg = getCursorConfig();
    const sheepish =
      state.styleKey === 'surprise' &&
      state.hasGoneRogue &&
      !opts.ignoreSheepish &&
      cfg.special.sheepishAfterRogue;

    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const maxX = Math.max(20, vw - 92);
    const maxY = Math.max(20, vh - 54);
    const clampedX = Math.min(maxX, Math.max(12, targetX));
    const clampedY = Math.min(maxY, Math.max(12, targetY));

    const p0x = state.cursorX < 0 ? vw * 0.5 : state.cursorX;
    const p0y = state.cursorY < 0 ? vh * 0.3 : state.cursorY;

    const angle = Math.atan2(clampedY - p0y, clampedX - p0x);
    const [osMin, osMax] = opts.overshoot || cfg.overshoot || [0, 0];
    const overshootDist = osMax > 0 ? osMin + Math.random() * (osMax - osMin) : 0;
    const overX = overshootDist
      ? Math.min(maxX, Math.max(12, clampedX + Math.cos(angle) * overshootDist))
      : clampedX;
    const overY = overshootDist
      ? Math.min(maxY, Math.max(12, clampedY + Math.sin(angle) * overshootDist))
      : clampedY;
    targetX = clampedX;
    targetY = clampedY;

    // Curved cubic Bezier with randomized control points (never straight)
    const dx = overX - p0x;
    const dy = overY - p0y;
    const [wMin, wMax] = cfg.wobble || [0.08, 0.16];
    let wobbleMag = wMin + Math.random() * (wMax - wMin);
    if (sheepish) wobbleMag *= sheepish.wobbleMultiplier || 0.55;
    const sign = Math.random() < 0.5 ? 1 : -1;
    const minCurvePx = Math.max(14, Math.hypot(dx, dy) * wobbleMag);
    const len = Math.max(1, Math.hypot(dx, dy));
    const perpX = (-dy / len) * minCurvePx * sign;
    const perpY = (dx / len) * minCurvePx * sign;

    const c1x = p0x + dx * 0.32 + perpX * 0.65;
    const c1y = p0y + dy * 0.32 + perpY * 0.65;
    const c2x = p0x + dx * 0.72 + perpX;
    const c2y = p0y + dy * 0.72 + perpY;

    const [dMin, dMax] = cfg.moveDuration || [700, 1100];
    let moveMs = typeof opts.durationMs === 'number' ? opts.durationMs : dMin + Math.random() * (dMax - dMin);
    if (sheepish && typeof opts.durationMs !== 'number') {
      moveMs *= sheepish.durationMultiplier || 1.35;
    }
    const settleMs = overshootDist > 0
      ? (typeof opts.durationMs === 'number' ? Math.min(110, Math.round(opts.durationMs * 0.25)) : (cfg.settleMs || 140))
      : 0;

    const doSpiral = !opts.noSpiral && cfg.spiralChance && Math.random() < cfg.spiralChance && Math.hypot(dx, dy) > 80;

    if (typeof opts.durationMs === 'number' || Math.hypot(dx, dy) > 220) {
      playTourSfx(state.styleKey === 'chaos' ? 'chaosMove' : 'whoosh');
    }

    const trailKind = opts.trailOverride || (cfg.look && cfg.look.trail) || 'none';
    const isRogueTrail = tourCursor.classList.contains('is-rogue');

    const signal = opts.signal || (state.stepAbort && state.stepAbort.signal);

    return new Promise((resolve) => {
      const startTime = performance.now();
      let pausedAccum = 0;
      let pauseStart = null;
      let lastTrailAt = 0;
      let settled = false;

      const done = () => {
        if (settled) return;
        settled = true;
        if (activeCursorDone === done) activeCursorDone = null;
        if (state.cursorRaf) {
          window.cancelAnimationFrame(state.cursorRaf);
          state.cursorRaf = null;
        }
        if (signal) signal.removeEventListener('abort', done);
        setPointerTilt(0);
        resolve();
      };
      activeCursorDone = done;
      if (signal && signal.aborted) { done(); return; }
      if (signal) signal.addEventListener('abort', done, { once: true });

      function animateMove(now) {
        if (!state.active || (signal && signal.aborted)) {
          done();
          return;
        }
        if (state.paused) {
          if (!pauseStart) pauseStart = now;
          state.cursorRaf = window.requestAnimationFrame(animateMove);
          return;
        }
        if (pauseStart) {
          pausedAccum += now - pauseStart;
          pauseStart = null;
        }

        const elapsed = now - startTime - pausedAccum;
        if (elapsed < moveMs) {
          const rawT = Math.min(1, elapsed / moveMs);
          const eased = evalEasing(cfg.easing, applyMidMoveSpeedVariation(rawT));
          let nx = cubicBezier(p0x, c1x, c2x, overX, eased);
          let ny = cubicBezier(p0y, c1y, c2y, overY, eased);

          if (doSpiral && rawT > 0.55) {
            const spT = (rawT - 0.55) / 0.45;
            const radius = (1 - spT) * 14;
            nx += Math.cos(spT * Math.PI * 2.5) * radius;
            ny += Math.sin(spT * Math.PI * 2.5) * radius;
          }

          if (cfg.look && cfg.look.tiltWithTravel) {
            const vx = nx - state.cursorX;
            const vy = ny - state.cursorY;
            setPointerTilt(Math.max(-18, Math.min(18, (vx * 0.45 + vy * 0.2))));
          }

          state.cursorX = nx;
          state.cursorY = ny;
          tourCursor.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;

          if (now - lastTrailAt > 44 && (trailKind !== 'none' || isRogueTrail)) {
            lastTrailAt = now;
            if (trailKind !== 'glow' || isRogueTrail || state.styleKey === 'surprise') {
              spawnTrailDot(nx + 4, ny + 4, isRogueTrail ? 'glow' : trailKind);
            }
          }

          state.cursorRaf = window.requestAnimationFrame(animateMove);
        } else if (settleMs > 0 && elapsed < moveMs + settleMs) {
          const stRaw = (elapsed - moveMs) / settleMs;
          const st = cfg.settleBounce
            ? 1 - Math.pow(1 - stRaw, 2) * Math.cos(stRaw * Math.PI * 2.2)
            : easeInOutCubic(stRaw);
          state.cursorX = overX + (targetX - overX) * st;
          state.cursorY = overY + (targetY - overY) * st;
          tourCursor.style.transform = `translate3d(${state.cursorX.toFixed(1)}px, ${state.cursorY.toFixed(1)}px, 0)`;
          state.cursorRaf = window.requestAnimationFrame(animateMove);
        } else {
          settled = true;
          if (activeCursorDone === done) activeCursorDone = null;
          state.cursorX = targetX;
          state.cursorY = targetY;
          tourCursor.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
          setPointerTilt(0);
          state.cursorRaf = null;
          if (signal) signal.removeEventListener('abort', done);
          startIdleDrift();
          resolve();
        }
      }
      state.cursorRaf = window.requestAnimationFrame(animateMove);
    });
  }

  let clickPulseTimer = null;

  function clearCursorClickClasses() {
    if (!tourCursor) return;
    if (clickPulseTimer) {
      window.clearTimeout(clickPulseTimer);
      clickPulseTimer = null;
    }
    tourCursor.classList.remove(
      'is-clicking',
      'is-clicking--quiet',
      'is-clicking--ring',
      'is-clicking--confetti',
      'is-clicking--shake'
    );
  }

  /* [Fix #6] Clean up click ripple classes on animationend (+ safety timeout) */
  function triggerCursorClickPulse(isRogue = false) {
    if (isMobileOrCoarse() || prefersReducedMotion || !tourCursor) return;
    const cfg = getCursorConfig();
    const clickStyle = (cfg.click && cfg.click.style) || 'quiet';
    clearCursorClickClasses();
    void tourCursor.offsetWidth;
    tourCursor.classList.add('is-clicking', `is-clicking--${clickStyle}`);
    const ripple = tourCursor.querySelector('.tour-cursor__ripple');
    if (ripple) {
      ripple.addEventListener('animationend', clearCursorClickClasses, { once: true });
    }
    clickPulseTimer = window.setTimeout(clearCursorClickClasses, 600);
    if (clickStyle === 'confetti') {
      spawnClickSparks(state.cursorX + 4, state.cursorY + 4);
    }
    playTourSfx(isRogue ? 'rogueClick' : (cfg.click && cfg.click.sfx) || 'click');
  }

  function moveCursorToElementHuman(el, opts = {}) {
    if (!el) return Promise.resolve();
    const rect = el.getBoundingClientRect();
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const x = Math.min(Math.max(20, vw - 92), Math.max(16, rect.left + rect.width * (0.45 + Math.random() * 0.1)));
    const y = Math.min(Math.max(20, vh - 54), Math.max(16, rect.top + rect.height * (0.42 + Math.random() * 0.1)));
    return moveCursorHuman(x, y, opts);
  }

  async function humanClickElement(el) {
    if (!el || !state.active) return;
    // 200–500ms natural pause before clicking
    await waitPausable(200 + Math.random() * 300);
    if (!state.active) return;

    triggerCursorClickPulse();

    state.isProgrammaticAction = true;
    el.click();
    state.isProgrammaticAction = false;
  }

  /* ========================================================================
     8. EDITORIAL HIGHLIGHT SYSTEM (1. Focus-Lighting, 2. Hairline Underline, 3. Circle)
     ======================================================================== */
  const SVG_NS = 'http://www.w3.org/2000/svg';
  let markLayer = null;
  let activeMarkState = null;
  let markExitTimers = [];
  let syncFocusHighlightProgress = null;
  const persistedHighlightedEls = new Set();

  function ensureMarkLayer() {
    if (markLayer && document.body.contains(markLayer)) return markLayer;
    markLayer = document.createElement('div');
    markLayer.id = 'tour-mark-layer';
    markLayer.className = 'tour-mark-layer';
    markLayer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(markLayer);
    return markLayer;
  }

  function mergeLineRects(rawRects) {
    const rects = Array.from(rawRects || []).filter((r) => r.width > 2 && r.height > 2);
    if (!rects.length) return [];
    const lines = [];
    rects.forEach((r) => {
      const match = lines.find((l) => Math.abs(l.top - r.top) < Math.min(l.height, r.height) * 0.55);
      if (match) {
        const right = Math.max(match.right, r.right);
        const left = Math.min(match.left, r.left);
        const top = Math.min(match.top, r.top);
        const bottom = Math.max(match.bottom, r.bottom);
        match.left = left;
        match.top = top;
        match.right = right;
        match.bottom = bottom;
        match.width = right - left;
        match.height = bottom - top;
      } else {
        lines.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height });
      }
    });
    return lines;
  }

  function getTextTargetElement(el) {
    if (!el) return null;
    if (el.matches('h1, h2, h3, h4, p, span, a, li')) return el;
    return el.querySelector('.project-card__title, .section-title, h1, h2, h3, h4, p') || el;
  }

  function getTargetLineRects(el) {
    const textTarget = getTextTargetElement(el);
    if (!textTarget) return [];
    try {
      const range = document.createRange();
      range.selectNodeContents(textTarget);
      const merged = mergeLineRects(range.getClientRects());
      if (merged.length) return merged;
    } catch (_) { }
    const r = textTarget.getBoundingClientRect();
    return r.width > 2 && r.height > 2
      ? [{ left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height }]
      : [];
  }

  // [1] Focus-Lighting: wrap words in spans without shifting layout, restore cleanly on exit
  function wrapFocusWords(container) {
    if (!container) return { spans: [], restore: () => { } };
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && /\S/.test(node.nodeValue)) {
        textNodes.push(node);
      }
    }
    const replacements = [];
    const spans = [];

    textNodes.forEach((txtNode) => {
      const parent = txtNode.parentNode;
      if (!parent) return;
      const frag = document.createDocumentFragment();
      const parts = txtNode.nodeValue.split(/(\s+)/);
      const created = [];
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          const tn = document.createTextNode(part);
          frag.appendChild(tn);
          created.push(tn);
        } else {
          const sp = document.createElement('span');
          sp.className = 'tour-focus-word';
          sp.textContent = part;
          frag.appendChild(sp);
          spans.push(sp);
          created.push(sp);
        }
      });
      parent.replaceChild(frag, txtNode);
      replacements.push({ parent, origNode: txtNode, created });
    });

    container.classList.add('tour-focus-container');

    const restore = () => {
      container.classList.remove('tour-focus-container', 'is-exiting');
      replacements.forEach(({ parent, origNode, created }) => {
        if (!created.length || !created[0].parentNode) return;
        parent.insertBefore(origNode, created[0]);
        created.forEach((c) => c.remove());
      });
    };

    return { spans, restore };
  }

  function clearHighlight(immediate = false) {
    syncFocusHighlightProgress = null;
    if (!activeMarkState) return;
    const prev = activeMarkState;
    activeMarkState = null;

    prev.timers.forEach((id) => window.clearTimeout(id));
    if (prev.resizeObs) prev.resizeObs.disconnect();
    if (prev.onReposition) {
      window.removeEventListener('resize', prev.onReposition);
      window.removeEventListener('scroll', prev.onReposition);
    }
    if (prev.roughInstance) {
      try { prev.roughInstance.remove(); } catch (_) { }
    }
    state.highlightedEl = null;

    const finalize = () => {
      if (prev.focusRestore) prev.focusRestore();
      if (prev.svg) prev.svg.remove();
    };

    if (immediate || prefersReducedMotion) {
      finalize();
      return;
    }

    if (prev.focusEl) prev.focusEl.classList.add('is-exiting');
    if (prev.svg) prev.svg.classList.add('is-exiting');
    const tid = window.setTimeout(finalize, HIGHLIGHT_CONFIG.exitDurationMs);
    markExitTimers.push(tid);
  }

  function triggerRogueWordFlicker() {
    if (!activeMarkState || !activeMarkState.focusSpans.length || prefersReducedMotion) return;
    const spans = activeMarkState.focusSpans;
    const picks = spans.filter((_, i) => i % 2 === 0);
    picks.forEach((sp) => sp.classList.add('is-rogue-flicker'));
    const tid = window.setTimeout(() => {
      picks.forEach((sp) => sp.classList.remove('is-rogue-flicker'));
    }, 520);
    activeMarkState.timers.push(tid);
  }

  function highlightElement(el, markOpts = {}) {
    markExitTimers.forEach((id) => window.clearTimeout(id));
    markExitTimers = [];
    clearHighlight(true);
    persistedHighlightedEls.forEach((el) => el.classList.remove('tour-element-highlighted'));
    persistedHighlightedEls.clear();
    if (!el) return;

    const styleKey = state.styleKey;
    const styleCfg = HIGHLIGHT_CONFIG.styles[styleKey] || HIGHLIGHT_CONFIG.styles.simple;
    const textTarget = getTextTargetElement(el);
    const isHeading = Boolean(textTarget && textTarget.matches('h1, h2, h3, h4, .section-title, .hero__title, .project-card__title'));

    const useFocus = markOpts.focus !== false && styleCfg.focusLighting;
    const useUnderline =
      markOpts.type === 'underline' ||
      (styleCfg.underline === true) ||
      (styleCfg.underline === 'headings' && isHeading);

    // [3] Hand-Drawn Circle: rare accent (max 2 per tour, never consecutive, desktop only)
    const circleCandidate =
      el.querySelector('.modal__metrics, .work-col__index, [data-highlight-circle]') ||
      (el.matches('.modal__metrics, .work-col__index, [data-highlight-circle]') ? el : null);
    const wantsCircle =
      !isMobileOrCoarse() &&
      styleCfg.circle &&
      (markOpts.type === 'circle' || Boolean(circleCandidate)) &&
      state.circleCount < HIGHLIGHT_CONFIG.circle.maxPerTour &&
      !state.lastStepUsedCircle &&
      typeof window.RoughNotation !== 'undefined';

    state.lastStepUsedCircle = wantsCircle;
    if (wantsCircle) state.circleCount += 1;

    const markState = {
      el,
      focusEl: textTarget,
      focusSpans: [],
      focusRestore: null,
      svg: null,
      paths: [],
      roughInstance: null,
      resizeObs: null,
      timers: [],
      onReposition: null,
    };
    activeMarkState = markState;
    state.highlightedEl = el;

    // [1] Apply Focus-Lighting
    if (useFocus && textTarget) {
      const wrapped = wrapFocusWords(textTarget);
      markState.focusSpans = wrapped.spans;
      markState.focusRestore = wrapped.restore;
      if (prefersReducedMotion && wrapped.spans.length) {
        wrapped.spans.forEach((sp) => sp.classList.add('is-lit'));
      } else {
        syncFocusHighlightProgress = (ratio) => {
          if (activeMarkState !== markState || !markState.focusSpans.length) return;
          const total = markState.focusSpans.length;
          const activeIdx = Math.min(total - 1, Math.floor(Math.max(0, ratio) * total));
          markState.focusSpans.forEach((sp, idx) => {
            sp.classList.toggle('is-lit', idx <= activeIdx);
          });
        };
      }
    }

    // [2] Apply Hairline Underline (1.5px, 0.12em below baseline, 500ms ease-out)
    let renderUnderline = null;
    if (useUnderline && textTarget) {
      const layer = ensureMarkLayer();
      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', 'tour-mark-svg');
      layer.appendChild(svg);
      markState.svg = svg;

      const fontSize = parseFloat(window.getComputedStyle(textTarget).fontSize) || 16;
      const offsetPx = fontSize * HIGHLIGHT_CONFIG.underlineOffsetEm;
      const accent = HIGHLIGHT_CONFIG.accentColor;

      renderUnderline = (animateDraw) => {
        svg.innerHTML = '';
        markState.paths = [];
        const rects = getTargetLineRects(textTarget);
        if (!rects.length) return;

        rects.forEach((r, idx) => {
          const y = r.bottom + offsetPx;
          const d = `M ${r.left.toFixed(1)} ${y.toFixed(1)} L ${(r.left + r.width).toFixed(1)} ${y.toFixed(1)}`;
          const path = document.createElementNS(SVG_NS, 'path');
          path.setAttribute('d', d);
          path.setAttribute('class', 'tour-hairline-path');
          path.setAttribute('stroke', accent);
          path.setAttribute('stroke-width', String(HIGHLIGHT_CONFIG.strokeWidth));
          svg.appendChild(path);

          const totalLen = path.getTotalLength ? path.getTotalLength() : r.width;
          if (animateDraw && !prefersReducedMotion) {
            path.style.strokeDasharray = String(totalLen);
            path.style.strokeDashoffset = String(totalLen);
            path.style.transition = 'none';
            const tid = window.setTimeout(() => {
              if (activeMarkState !== markState) return;
              path.style.transition = `stroke-dashoffset ${HIGHLIGHT_CONFIG.drawDurationMs}ms ease-out, opacity 400ms ease-out`;
              path.style.strokeDashoffset = '0';
            }, idx * HIGHLIGHT_CONFIG.staggerMs);
            markState.timers.push(tid);
          } else {
            path.style.strokeDasharray = 'none';
            path.style.strokeDashoffset = '0';
          }
          markState.paths.push(path);
        });
      };

      renderUnderline(true);
    }

    // [3] Apply Hand-Drawn Circle (rough-notation)
    if (wantsCircle) {
      const circleTarget = circleCandidate || textTarget;
      if (circleTarget) {
        try {
          const ann = window.RoughNotation.annotate(circleTarget, {
            type: 'circle',
            iterations: HIGHLIGHT_CONFIG.circle.iterations,
            strokeWidth: HIGHLIGHT_CONFIG.circle.strokeWidth,
            color: HIGHLIGHT_CONFIG.accentColor,
            padding: HIGHLIGHT_CONFIG.circle.padding,
            animationDuration: prefersReducedMotion ? 0 : HIGHLIGHT_CONFIG.circle.animationDuration,
            multiline: false,
          });
          ann.show();
          markState.roughInstance = ann;
        } catch (_) { }
      }
    }

    el.classList.add('tour-element-highlighted');
    persistedHighlightedEls.add(el);
    playTourSfx(state.styleKey === 'chaos' ? 'chaosGlitch' : 'highlight');

    const reposition = () => {
      if (activeMarkState !== markState) return;
      if (renderUnderline) renderUnderline(false);
    };
    markState.onReposition = reposition;
    window.addEventListener('resize', reposition, { passive: true });
    window.addEventListener('scroll', reposition, { passive: true });
    if ('ResizeObserver' in window && textTarget) {
      markState.resizeObs = new ResizeObserver(reposition);
      markState.resizeObs.observe(textTarget);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(reposition).catch(() => { });
    }
  }

  function waitPausable(ms, signal = state.stepAbort && state.stepAbort.signal) {
    return new Promise((resolve) => {
      if (!state.active || (signal && signal.aborted)) {
        resolve(false);
        return;
      }
      let remaining = ms;
      let last = performance.now();
      let tid = null;

      const done = (ok) => {
        if (tid) {
          window.clearTimeout(tid);
          tid = null;
        }
        if (signal) signal.removeEventListener('abort', onAbort);
        resolve(ok);
      };
      const onAbort = () => done(false);
      if (signal) signal.addEventListener('abort', onAbort, { once: true });

      function tick() {
        if (!state.active || (signal && signal.aborted)) {
          done(false);
          return;
        }
        const now = performance.now();
        if (!state.paused) {
          remaining -= now - last;
        }
        last = now;
        if (remaining <= 0) {
          done(true);
        } else {
          tid = window.setTimeout(tick, Math.min(100, remaining));
        }
      }

      tid = window.setTimeout(tick, Math.min(100, remaining));
    });
  }

  function controlModalMedia(action) {
    const modalContent = document.getElementById('modal-content');
    if (!modalContent) return;

    modalContent.querySelectorAll('video').forEach((video) => {
      if (action === 'play') {
        video.muted = true;
        video.play().catch(() => { });
      } else {
        video.pause();
      }
    });

    modalContent.querySelectorAll('iframe[src*="vimeo"]').forEach((iframe) => {
      try {
        iframe.contentWindow.postMessage(
          JSON.stringify({ method: action === 'play' ? 'play' : 'pause' }),
          '*'
        );
      } catch (_) { }
    });
  }

  function closeExistingModal() {
    const modal = document.getElementById('project-modal');
    if (modal && !modal.hidden) {
      controlModalMedia('pause');
      state.tourOpenedModal = false;
      setProgrammaticScroll(true);
      if (window.__grimoireModal && typeof window.__grimoireModal.close === 'function') {
        window.__grimoireModal.close();
      } else {
        const closeBtn = document.getElementById('modal-close');
        if (closeBtn) closeBtn.click();
      }
      setProgrammaticScroll(false);
    }
  }

  /* ========================================================================
     9. BUILD STEPS & RUN TOUR
     ======================================================================== */
  function buildSteps() {
    const cfg = TOUR_CONFIG.styles[state.styleKey];
    const s = cfg.steps;
    const defaultCursorLabel = TOUR_CONFIG.styles[state.styleKey].cursorLabel;

    function setRogueVisual(isRogue, labelText = 'ROGUE!') {
      if (!tourCursor) return;
      const wasRogue = tourCursor.classList.contains('is-rogue');
      tourCursor.classList.toggle('is-rogue', isRogue);
      if (tourCursorTag) {
        tourCursorTag.textContent = isRogue ? labelText : defaultCursorLabel;
      }
      if (isRogue && labelText === 'RECAL...') {
        playTourSfx('recalibrate');
      } else if (isRogue && !wasRogue) {
        playTourSfx('rogue');
      }
    }

    async function runCorporateTrace(el) {
      if (!el || isMobileOrCoarse() || prefersReducedMotion) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 40) return;
      const startX = Math.max(16, rect.left + 12);
      const endX = Math.min((document.documentElement.clientWidth || window.innerWidth) - 96, rect.right - 12);
      const y = Math.min((document.documentElement.clientHeight || window.innerHeight) - 54, rect.top + rect.height * 0.68);
      await moveCursorHuman(startX, y, { durationMs: 360, overshoot: [0, 0] });
      if (!state.active) return;
      await moveCursorHuman(endX, y, { durationMs: 520, overshoot: [0, 0] });
      await waitPausable(180);
    }

    async function runWhimsicalReaction(target) {
      if (!target || isMobileOrCoarse() || prefersReducedMotion || !tourCursor) return;
      const isVideo = target.matches('[data-category="video"]') || target.querySelector('video, .video-reel');
      const titleEl = target.querySelector('.project-card__title, h1, h2, h3');
      if (titleEl && Math.random() < 0.65) {
        await moveCursorToElementHuman(titleEl, { durationMs: 380, noSpiral: true });
        if (!state.active) return;
        tourCursor.classList.remove('is-spinning');
        void tourCursor.offsetWidth;
        tourCursor.classList.add('is-spinning');
        await waitPausable(420);
        tourCursor.classList.remove('is-spinning');
      } else if (isVideo) {
        tourCursor.classList.remove('is-wiggling');
        void tourCursor.offsetWidth;
        tourCursor.classList.add('is-wiggling');
        await waitPausable(380);
        tourCursor.classList.remove('is-wiggling');
      }
    }

    async function runRogueCursorBehavior(behavior, target) {
      if (!behavior || isMobileOrCoarse() || prefersReducedMotion || !tourCursor) return;
      const vw = () => document.documentElement.clientWidth || window.innerWidth;
      const vh = () => document.documentElement.clientHeight || window.innerHeight;

      if (behavior === 'setup-twitch') {
        const cfg = getCursorConfig();
        if (!cfg.special.twitchDuringSetup || Math.random() > (cfg.special.twitchChance || 0.6)) return;
        if (!(await waitPausable(1100))) return;
        const [tMin, tMax] = cfg.special.twitchOffsetPx || [4, 10];
        const off = tMin + Math.random() * (tMax - tMin);
        const angle = Math.random() * Math.PI * 2;
        const bx = state.cursorX;
        const by = state.cursorY;
        await moveCursorHuman(bx + Math.cos(angle) * off, by + Math.sin(angle) * off, { durationMs: 140, overshoot: [0, 0] });
        if (!state.active) return;
        await waitPausable(120);
        if (!state.active) return;
        await moveCursorHuman(bx, by, { durationMs: 220, overshoot: [0, 0] });
        return;
      }

      if (behavior === 'twitch') {
        if (!(await waitPausable(1700))) return;
        setRogueVisual(true, 'TWITCH');
        await moveCursorHuman(vw() * 0.78, vh() * 0.24, { durationMs: 240 });
        if (!state.active) return;
        await moveCursorHuman(vw() * 0.22, vh() * 0.34, { durationMs: 260 });
        if (!state.active) return;
        setRogueVisual(false);
        if (target) await moveCursorToElementHuman(target, { durationMs: 420 });
        return;
      }

      if (behavior === 'peek') {
        if (!(await waitPausable(3000))) return;
        setRogueVisual(true, 'HEH');
        await moveCursorHuman(state.cursorX + 90, state.cursorY - 60, { durationMs: 260 });
        if (!state.active) return;
        triggerCursorClickPulse(true);
        await waitPausable(260);
        if (!state.active) return;
        setRogueVisual(false);
        if (target) await moveCursorToElementHuman(target, { durationMs: 380 });
        return;
      }

      if (behavior === 'overclick') {
        if (!(await waitPausable(2500))) return;
        setRogueVisual(true, 'CLICK!');
        for (let i = 0; i < 4; i += 1) {
          if (!state.active) return;
          const jx = state.cursorX + (Math.random() - 0.5) * 44;
          const jy = state.cursorY + (Math.random() - 0.5) * 32;
          await moveCursorHuman(jx, jy, { durationMs: 150, overshoot: [0, 0] });
          if (!state.active) return;
          triggerCursorClickPulse(true);
          await waitPausable(170);
        }
        setRogueVisual(false);
        return;
      }

      if (behavior === 'rogue') {
        setRogueVisual(true, 'ROGUE!');
        // Zigzag away from the plan
        await moveCursorHuman(vw() * 0.14, vh() * 0.22, { durationMs: 280, ignoreSheepish: true });
        if (!state.active) return;
        await moveCursorHuman(vw() * 0.84, vh() * 0.18, { durationMs: 260, ignoreSheepish: true });
        if (!state.active) return;

        // Fly toward "Return to Top" button, circle it, trigger rogue word flicker, then settle
        const topBtn = document.getElementById('back-to-top') || target;
        if (topBtn) {
          highlightElement(topBtn, { type: 'underline' });
          triggerRogueWordFlicker();
          const r = topBtn.getBoundingClientRect();
          const cx = Math.min(vw() - 96, Math.max(24, r.left + r.width * 0.5));
          const cy = Math.min(vh() - 56, Math.max(24, r.top + r.height * 0.5));
          await moveCursorHuman(cx - 28, cy - 16, { durationMs: 280, ignoreSheepish: true });
          if (!state.active) return;
          await moveCursorHuman(cx + 32, cy - 12, { durationMs: 220, ignoreSheepish: true });
          if (!state.active) return;
          await moveCursorHuman(cx, cy, { durationMs: 220, ignoreSheepish: true });
          if (!state.active) return;
          triggerCursorClickPulse(true);
          await waitPausable(360);
        }

        // Drift around the page ignoring the narrator
        if (!state.active) return;
        await moveCursorHuman(vw() * 0.22, vh() * 0.68, { durationMs: 320, ignoreSheepish: true });
        if (!state.active) return;
        await moveCursorHuman(vw() * 0.75, vh() * 0.58, { durationMs: 340, ignoreSheepish: true });
        if (!state.active) return;

        // Stop & hang for a beat (embarrassed), clean up scribble, then slowly slide back
        clearHighlight();
        setRogueVisual(true, '...');
        await waitPausable(580);
        if (!state.active) return;

        setRogueVisual(true, 'RECAL...');
        state.hasGoneRogue = true;
        await moveCursorHuman(vw() * 0.5, vh() * 0.45, { durationMs: 920, overshoot: [0, 0], ignoreSheepish: true });
        setRogueVisual(false);
      }
    }

    // [Section 2] Feathered Blur Overlay + Smooth SVG Mask Hole (16px padding, matched radius)
    let lastSpotlightEl = null;
    let spotlightResizeObs = null;
    let maskAnimRaf = null;
    let lastBloomAt = 0;
    let currentHole = { cx: 0, cy: 0, rx: 180, ry: 90 };

    function setMaskHoleAttrs(hole) {
      if (!tourSpotlight) return;
      tourSpotlight.style.setProperty('--hole-x', `${hole.cx.toFixed(1)}px`);
      tourSpotlight.style.setProperty('--hole-y', `${hole.cy.toFixed(1)}px`);
      tourSpotlight.style.setProperty('--hole-rx', `${Math.max(40, hole.rx).toFixed(1)}px`);
      tourSpotlight.style.setProperty('--hole-ry', `${Math.max(28, hole.ry).toFixed(1)}px`);
    }

    function updateSpotlight(el, instantSync = false) {
      if (tourSpotlight) {
        tourSpotlight.classList.remove('is-active');
        tourSpotlight.hidden = true;
      }
      if (!el || !state.active) {
        lastSpotlightEl = null;
        return;
      }

      const isNewMajorTarget = !instantSync && lastSpotlightEl !== el;
      if (
        isNewMajorTarget &&
        TOUR_CONFIG.features.sfx &&
        state.sfxEnabled &&
        !state.muted &&
        !prefersReducedMotion
      ) {
        const nowMs = performance.now();
        if (nowMs - lastBloomAt >= 1000) {
          lastBloomAt = nowMs;
          playWarmBloom({ volume: state.isNarrating ? 0.04 : 0.10 });
        }
      }

      lastSpotlightEl = el;
    }

    function hideSpotlight() {
      if (maskAnimRaf) {
        window.cancelAnimationFrame(maskAnimRaf);
        maskAnimRaf = null;
      }
      if (spotlightResizeObs) {
        spotlightResizeObs.disconnect();
        spotlightResizeObs = null;
      }
      lastSpotlightEl = null;
      if (!tourSpotlight) return;
      tourSpotlight.classList.remove('is-active');
      window.setTimeout(() => {
        if (!state.active && tourSpotlight) tourSpotlight.hidden = true;
      }, FOCUS_CONFIG.blurRampMs);
    }

    // [Feature 12] Behind-the-Scenes Before/After Slider helpers
    function setBtsSliderPct(pct) {
      const clamped = Math.max(0, Math.min(100, pct));
      const beforeLayer = tourBtsOverlay && tourBtsOverlay.querySelector('#tour-bts-before');
      const divider = tourBtsOverlay && tourBtsOverlay.querySelector('#tour-bts-divider');
      const handle = tourBtsOverlay && tourBtsOverlay.querySelector('#tour-bts-handle');
      const range = tourBtsOverlay && tourBtsOverlay.querySelector('#tour-bts-range');
      if (beforeLayer) beforeLayer.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
      if (divider) divider.style.left = `${clamped}%`;
      if (handle) handle.style.left = `${clamped}%`;
      if (range) range.value = String(Math.round(clamped));
    }

    async function runBtsAutoDrag() {
      if (!tourBtsOverlay) return;
      tourBtsOverlay.hidden = false;
      setBtsSliderPct(50);
      if (prefersReducedMotion) return;
      const waypoints = [18, 84, 50];
      for (const targetPct of waypoints) {
        if (!state.active || tourBtsOverlay.hidden) return;
        const startPct = Number((tourBtsOverlay.querySelector('#tour-bts-range') || {}).value || 50);
        const dur = 680;
        const t0 = performance.now();
        await new Promise((resolve) => {
          function tick(now) {
            if (!state.active || tourBtsOverlay.hidden) { resolve(); return; }
            const p = Math.min(1, (now - t0) / dur);
            setBtsSliderPct(startPct + (targetPct - startPct) * easeInOutCubic(p));
            if (p < 1) window.requestAnimationFrame(tick);
            else resolve();
          }
          window.requestAnimationFrame(tick);
        });
        await waitPausable(180);
      }
    }

    // [Feature 16] Time-aware greeting helper
    function getTimeGreeting(lang) {
      if (!TOUR_CONFIG.features.timeAwareGreeting) return '';
      const h = new Date().getHours();
      const bucket = h < 12 ? 'morning' : h < 17 ? 'afternoon' : h < 22 ? 'evening' : 'night';
      const dict = TOUR_CONFIG.timeGreetings[lang] || TOUR_CONFIG.timeGreetings.en;
      return dict[bucket] || '';
    }

    // [Feature 10] Interest matcher
    function matchesInterest(card) {
      if (!TOUR_CONFIG.features.interestFilter || state.interest === 'all') return true;
      const cat = (card.dataset.category || '').toLowerCase();
      const txt = (card.textContent || '').toLowerCase();
      if (state.interest === 'web') return cat === 'web' || txt.includes('web design') || txt.includes('front-end');
      if (state.interest === 'video') return txt.includes('video') || txt.includes('editor') || txt.includes('doc');
      if (state.interest === 'thumbnails') return txt.includes('thumbnail');
      if (state.interest === 'motion') return txt.includes('motion');
      return true;
    }

    // Resolve English or Hindi/Hinglish text
    const isHi = TOUR_CONFIG.features.hindiOption && state.language === 'hi';
    const hiLines = (isHi && TOUR_CONFIG.hindiLines[state.styleKey]) || null;
    const txt = (key, fallback) => (hiLines && hiLines[key]) || fallback;

    // [FIX 2d] Skip time-aware greeting if a recorded intro clip exists so voice & captions match
    const introAudioInfo = getNarrationAudioUrl(state.styleKey, 0);
    const introClipExists = Boolean(
      introAudioInfo &&
      Array.isArray(TOUR_CONFIG.existingClips) &&
      TOUR_CONFIG.existingClips.includes(introAudioInfo.filename)
    );
    const greetingPrefix = introClipExists ? '' : getTimeGreeting(isHi ? 'hi' : 'en');
    const introCaption = `${greetingPrefix}${txt('intro', s.intro)}`;

    const rawSteps = [
      {
        chapter: '1 / 6 · Intro',
        chapterShort: 'Intro',
        length: 'short',
        selector: '#hero-heading',
        caption: introCaption,
        audioIdx: 0,
        cursorBehavior: state.styleKey === 'surprise' ? 'setup-twitch' : null,
      },
      {
        chapter: '2 / 6 · Features',
        chapterShort: 'Features',
        length: 'medium',
        selector: '.hero-panel--web',
        caption: txt('features', s.features),
        audioIdx: 1,
        cursorBehavior: state.styleKey === 'surprise' ? 'setup-twitch' : null,
      },
      {
        chapter: '3 / 6 · Design & Structure',
        chapterShort: 'Design',
        length: 'medium',
        selector: '#work-heading',
        caption: txt('design', s.design),
        audioIdx: 2,
        cursorBehavior: state.styleKey === 'surprise' ? 'setup-twitch' : null,
      },
      {
        chapter: '4 / 6 · Process',
        chapterShort: 'Process',
        length: 'full',
        selector: '#about-heading',
        caption: txt('process', s.process),
        audioIdx: 3,
        cursorBehavior: state.styleKey === 'surprise' ? 'setup-twitch' : null,
      },
      {
        chapter: '5 / 6 · Works',
        chapterShort: 'Works',
        length: 'short',
        selector: '#work',
        caption: txt('worksIntro', s.worksIntro),
        audioIdx: 4,
        cursorBehavior: state.styleKey === 'surprise' ? 'twitch' : null,
      },
    ];

    const allCards = Array.from(document.querySelectorAll('.project-card'));
    const matchedCards = allCards.filter(matchesInterest);
    const cardsToVisit = matchedCards.length ? matchedCards : allCards;

    cardsToVisit.forEach((card, vIdx) => {
      const origIdx = allCards.indexOf(card);
      const titleEl = card.querySelector('.project-card__title');
      const metaEl = card.querySelector('.project-card__meta');
      const title = titleEl ? titleEl.textContent.trim() : `Project ${origIdx + 1}`;
      const role = metaEl ? metaEl.textContent.split('·').pop().trim() : 'Featured Work';
      const hiItem = hiLines && Array.isArray(hiLines.worksItems) && hiLines.worksItems[origIdx];
      const enItem = (Array.isArray(s.worksItems) && s.worksItems[origIdx]) || s.worksItem(title, role);
      let itemCaption = hiItem || enItem;

      // [Feature 14] Chaos random silent jokes
      if (state.styleKey === 'chaos' && Array.isArray(cfg.jokes) && vIdx % 2 === 1) {
        itemCaption = `${itemCaption} (${cfg.jokes[vIdx % cfg.jokes.length]})`;
      }

      let cursorBehavior = null;
      if (state.styleKey === 'surprise') {
        if (origIdx === 1) cursorBehavior = 'peek';
        else if (origIdx === 4) cursorBehavior = 'overclick';
      }

      rawSteps.push({
        chapter: `5 / 6 · Works (${vIdx + 1}/${cardsToVisit.length})`,
        chapterShort: vIdx === 0 ? 'Projects' : null,
        length: vIdx < 2 ? 'short' : vIdx < 4 ? 'medium' : 'full',
        element: card,
        caption: itemCaption,
        audioIdx: 5 + origIdx,
        openModal: true,
        previewMs: cfg.workPreviewMs,
        cursorBehavior,
      });
    });

    // [Feature 12] Behind-the-Scenes Slider Step
    if (TOUR_CONFIG.features.behindTheScenes) {
      rawSteps.push({
        chapter: '5B · Behind the Scenes',
        chapterShort: 'BTS',
        length: 'medium',
        selector: '#work',
        caption: isHi ? TOUR_CONFIG.bts.hiCaption : TOUR_CONFIG.bts.caption,
        audioIdx: -1, // Silent fallback
        isBts: true,
      });
    }

    // [Feature 13] Easter Egg Hint in Surprise Mode
    if (state.styleKey === 'surprise' && TOUR_CONFIG.features.easterEggHunt) {
      rawSteps.push({
        chapter: '6 / 6 · Secret Hint',
        chapterShort: 'Secret',
        length: 'full',
        selector: '#back-to-top',
        caption: isHi ? TOUR_CONFIG.easterEggs.hiHintCaption : TOUR_CONFIG.easterEggs.hintCaption,
        audioIdx: -1,
      });
    }

    if (state.styleKey === 'surprise') {
      rawSteps.push({
        chapter: '6 / 6 · Recalibrating…',
        chapterShort: 'Rogue',
        length: 'short',
        selector: '#back-to-top',
        caption: txt('lostCaption', s.lostCaption),
        audioIdx: 11,
        lostCursor: true,
        cursorBehavior: 'rogue',
      });
    }

    rawSteps.push({
      chapter: '6 / 6 · Outro',
      chapterShort: 'Outro',
      length: 'short',
      selector: '#contact-heading',
      caption: txt('outro', s.outro),
      audioIdx: state.styleKey === 'surprise' ? 12 : 11,
    });

    // [Feature 6] Filter by tour length ('short' = 30s, 'medium' = 2m, 'full' = all)
    const allowedLengths =
      state.tourLength === 'short'
        ? new Set(['short'])
        : state.tourLength === 'medium'
          ? new Set(['short', 'medium'])
          : new Set(['short', 'medium', 'full']);

    const steps = TOUR_CONFIG.features.lengthChooser
      ? rawSteps.filter((st) => allowedLengths.has(st.length))
      : rawSteps;

    steps.forEach((step) => {
      step.audioInfo = step.audioIdx >= 0 ? getNarrationAudioUrl(state.styleKey, step.audioIdx) : null;
    });

    steps.runCursorBehavior = runRogueCursorBehavior;
    steps.runCorporateTrace = runCorporateTrace;
    steps.runWhimsicalReaction = runWhimsicalReaction;
    steps.resetRogueVisual = () => setRogueVisual(false);
    steps.updateSpotlight = updateSpotlight;
    steps.hideSpotlight = hideSpotlight;
    steps.runBtsAutoDrag = runBtsAutoDrag;

    return steps;
  }

  // [Feature 1] Render clickable chapter bar
  function renderChapterBar() {
    if (!hudChaptersBar) return;
    if (!TOUR_CONFIG.features.chapterBar) {
      hudChaptersBar.hidden = true;
      return;
    }
    hudChaptersBar.hidden = false;
    const chapterItems = [];
    state.steps.forEach((st, idx) => {
      if (st.chapterShort) {
        chapterItems.push({ label: st.chapterShort, stepIdx: idx });
      }
    });
    hudChaptersBar.innerHTML = chapterItems
      .map(
        (ch) =>
          `<button type="button" class="tour-chapter-dot" data-jump-step="${ch.stepIdx}" aria-label="Jump to ${ch.label}">${ch.label}</button>`
      )
      .join('');
  }

  // [FIX 1] Update HUD bar, chapter dots, controls & subtitles safely
  function updateHud(step, index, total, isNewStep = false) {
    if (!step) return;
    if (hudChapter) hudChapter.textContent = step.chapter || '';
    const isPaused = state.status === 'paused';
    if (hudStatus) hudStatus.textContent = isPaused ? 'Paused' : 'Playing';
    if (hudProgress && total > 0) {
      const pct = Math.min(100, Math.max(0, Math.round(((index + 1) / total) * 100)));
      hudProgress.style.width = `${pct}%`;
    }
    if (hudPauseBtn) {
      hudPauseBtn.textContent = isPaused ? '▶' : '❚❚';
      hudPauseBtn.setAttribute('aria-pressed', String(isPaused));
      hudPauseBtn.setAttribute('aria-label', isPaused ? 'Resume tour' : 'Pause tour');
    }
    if (hudTtsBtn) {
      hudTtsBtn.setAttribute('aria-pressed', String(state.ttsEnabled));
      hudTtsBtn.classList.toggle('tour-hud__btn--active', state.ttsEnabled);
      hudTtsBtn.classList.toggle('is-off', !state.ttsEnabled);
    }
    if (hudSfxBtn) {
      hudSfxBtn.setAttribute('aria-pressed', String(state.sfxEnabled));
      hudSfxBtn.classList.toggle('tour-hud__btn--active', state.sfxEnabled);
      hudSfxBtn.classList.toggle('is-off', !state.sfxEnabled);
    }
    if (hudMuteBtn) {
      const unmuted = !state.muted;
      hudMuteBtn.textContent = state.muted ? 'MUTE' : 'VOL';
      hudMuteBtn.setAttribute('aria-pressed', String(unmuted));
      hudMuteBtn.classList.toggle('tour-hud__btn--active', unmuted);
      hudMuteBtn.classList.toggle('is-off', state.muted);
    }
    if (hudVolSlider) {
      hudVolSlider.value = String(state.volume);
    }
    if (hudChaptersBar) {
      const dots = Array.from(hudChaptersBar.querySelectorAll('.tour-chapter-dot'));
      let activeDot = null;
      dots.forEach((dot) => {
        const jumpIdx = Number(dot.dataset.jumpStep);
        if (Number.isFinite(jumpIdx) && jumpIdx <= index) {
          activeDot = dot;
        }
        dot.classList.remove('is-active', 'is-done');
      });
      dots.forEach((dot) => {
        const jumpIdx = Number(dot.dataset.jumpStep);
        if (dot === activeDot) {
          dot.classList.add('is-active');
        } else if (activeDot && Number.isFinite(jumpIdx) && jumpIdx < Number(activeDot.dataset.jumpStep)) {
          dot.classList.add('is-done');
        }
      });
    }
    if (isNewStep) {
      renderSubtitleWords(step.caption || '');
      if (tourSubtitles) {
        tourSubtitles.hidden = !TOUR_CONFIG.features.liveCaptions;
      }
    }
  }

  /* [FIX 2a] Module-scope waitForElementSettled */
  function waitForElementSettled(el, timeoutMs = 800) {
    if (!el || prefersReducedMotion) {
      return new Promise((resolve) => {
        window.requestAnimationFrame(() => window.requestAnimationFrame(resolve));
      });
    }
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        el.removeEventListener('animationend', onEnd);
        el.removeEventListener('transitionend', onEnd);
        window.clearTimeout(tid);
        window.requestAnimationFrame(() => window.requestAnimationFrame(resolve));
      };
      const onEnd = (e) => {
        if (e.target === el) finish();
      };
      el.addEventListener('animationend', onEnd);
      el.addEventListener('transitionend', onEnd);
      const tid = window.setTimeout(finish, timeoutMs);
    });
  }

  /* [STEP 2, 3, 4, 5] Single State Machine Runner: runStep(index, runId) */
  function pauseTour(reason = 'user') {
    if (!state.active || state.status === 'paused') return;
    setTourStatus('paused', reason);
    if (state.narrationAudio && !state.narrationAudio.paused) {
      state.narrationAudio.pause();
    }
    const step = state.steps[state.stepIndex];
    if (step) updateHud(step, state.stepIndex, state.steps.length);
  }

  function resumeTour(reason = 'user') {
    if (!state.active || state.status !== 'paused') return;
    setTourStatus('running', reason);
    if (state.narrationAudio && state.narrationAudio.paused && state.isNarrating) {
      state.narrationAudio.play().catch(() => { });
    }
    const step = state.steps[state.stepIndex];
    if (step) updateHud(step, state.stepIndex, state.steps.length);
  }

  function jumpToStep(targetIndex) {
    if (!state.active || targetIndex < 0 || targetIndex >= state.steps.length) return;
    const stayPaused = state.status === 'paused';
    state.runId += 1;
    const myRunId = state.runId;
    tourDebug('jumpToStep', { targetIndex, stayPaused });

    abortCurrentStep();
    if (state.cursorRaf) { window.cancelAnimationFrame(state.cursorRaf); state.cursorRaf = null; }
    if (state.scrollRaf) { window.cancelAnimationFrame(state.scrollRaf); state.scrollRaf = null; }
    stopIdleDrift();
    clearCursorClickClasses();
    stopNarration();
    closeExistingModal();
    clearHighlight(true);
    if (tourBtsOverlay) tourBtsOverlay.hidden = true;

    state.stepIndex = targetIndex;
    runStep(targetIndex, myRunId, stayPaused);
  }

  async function openTourModal(cardEl, signal) {
    const projectId = cardEl && cardEl.dataset && cardEl.dataset.projectId;
    const openBtn = cardEl && cardEl.querySelector('[data-open-project]');
    const pid = projectId || (openBtn && openBtn.dataset.openProject);

    setTourStatus('transitioning', 'modal-open');
    state.tourOpenedModal = true;
    setProgrammaticScroll(true);

    try {
      if (pid && window.__grimoireModal && typeof window.__grimoireModal.open === 'function') {
        window.__grimoireModal.open(pid);
      } else if (cardEl) {
        const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
        ev.__tourInitiated = true;
        cardEl.dispatchEvent(ev);
      }
    } catch (err) {
      tourDebug('modalOpenError', { err: String(err) });
      state.tourOpenedModal = false;
      setProgrammaticScroll(false);
      setTourStatus('running', 'modal-open-fallback');
      return null;
    }

    // [FIX 2b] Poll every 50ms up to 1500ms until #project-modal is visible and .modal__dialog exists
    let modalDialog = null;
    const deadline = performance.now() + 1500;
    while (performance.now() < deadline) {
      if ((signal && signal.aborted) || !state.active) {
        setProgrammaticScroll(false);
        return null;
      }
      const modal = document.getElementById('project-modal');
      const dlg = modal && !modal.hidden ? modal.querySelector('.modal__dialog') : null;
      if (dlg) {
        modalDialog = dlg;
        break;
      }
      await new Promise((r) => window.setTimeout(r, 50));
    }

    if (!modalDialog) {
      console.warn('[Tour] Modal failed to open within 1.5s; skipping modal part.');
      state.tourOpenedModal = false;
      setProgrammaticScroll(false);
      if (state.status === 'transitioning') setTourStatus('running', 'modal-timeout');
      return null;
    }

    await waitForElementSettled(modalDialog, 800);
    setProgrammaticScroll(false);
    if (signal && signal.aborted) return null;
    if (state.status === 'transitioning') setTourStatus('running', 'modal-settled');
    return modalDialog;
  }

  async function runStep(index, runId, startPaused = false) {
    if (runId !== state.runId || !state.active) return;
    if (index >= state.steps.length) {
      savePrefs({ lastStepIndex: 0, completed: true });
      if (TOUR_CONFIG.features.completedSticker && tourCompletedSticker) {
        tourCompletedSticker.hidden = false;
      }
      endTour(false, true);
      return;
    }

    state.stepIndex = index;
    savePrefs({ lastStepIndex: index });

    abortCurrentStep();
    const controller = new AbortController();
    state.stepAbort = controller;
    const signal = controller.signal;

    const isStale = () => runId !== state.runId || !state.active || signal.aborted;

    // 20-second watchdog: if no progress while running, force-advance
    const touchWatchdog = () => {
      if (state.watchdogTimer) window.clearTimeout(state.watchdogTimer);
      state.watchdogTimer = window.setTimeout(() => {
        if (runId === state.runId && state.status === 'running') {
          tourDebug('watchdogAdvance', { index });
          jumpToStep(index + 1);
        }
      }, 20000);
    };
    touchWatchdog();

    const step = state.steps[index];
    const target = step.element || document.querySelector(step.selector);

    // If skipped while paused, prepare the step visually first, then pause cleanly
    setTourStatus(startPaused ? 'transitioning' : 'running', startPaused ? 'prepare-paused' : 'step-start');

    updateHud(step, index, state.steps.length, true);
    tourDebug('runStep', { index, chapter: step.chapter, openModal: Boolean(step.openModal), startPaused });

    try {
      if (target) {
        if (startPaused) {
          const { scroller, targetX, targetY } = computeScrollTargets(target);
          applyScrollPos(scroller, targetX, targetY);
          setProgrammaticScroll(false);
          if (state.steps.updateSpotlight) state.steps.updateSpotlight(target, true);
          highlightElement(target, step.mark || {});
          setTourStatus('paused', 'skip-while-paused');
          updateHud(step, index, state.steps.length, false);
          // Wait until resumed or aborted
          await new Promise((res) => {
            const check = () => {
              if (signal.aborted || !state.active) { res(); return; }
              if (state.status === 'running') { res(); return; }
              window.setTimeout(check, 80);
            };
            check();
          });
          if (isStale()) return;
        } else {
          await focusTarget(target, signal);
          if (isStale()) return;
          touchWatchdog();

          if (state.steps.updateSpotlight) state.steps.updateSpotlight(target);
        }

        if (!step.lostCursor) {
          const cursorCfg = getCursorConfig();
          if (cursorCfg.special.traceTextBeforeHighlight && state.steps.runCorporateTrace) {
            await state.steps.runCorporateTrace(target);
          } else {
            await moveCursorToElementHuman(target, { signal });
          }
          if (isStale()) return;
          if (cursorCfg.special.reactToContent && state.steps.runWhimsicalReaction) {
            await state.steps.runWhimsicalReaction(target);
          }
          if (isStale()) return;
          highlightElement(target, step.mark || {});
          if (!isMobileOrCoarse() && !prefersReducedMotion) {
            const tr = target.getBoundingClientRect();
            const endX = Math.min((document.documentElement.clientWidth || window.innerWidth) - 96, tr.right - 12);
            const midY = Math.min((document.documentElement.clientHeight || window.innerHeight) - 54, tr.top + tr.height * 0.72);
            moveCursorHuman(endX, midY, { durationMs: 440, overshoot: [0, 0], signal });
          }
        }

        await waitPausable(280 + Math.random() * 140, signal);
        if (isStale()) return;

        if (step.openModal) {
          triggerCursorClickPulse();
          clearHighlight(true);
          const modalDialog = await openTourModal(target, signal);
          if (isStale()) return;
          if (modalDialog) {
            if (state.steps.updateSpotlight) state.steps.updateSpotlight(modalDialog, false);
            controlModalMedia('play');
            touchWatchdog();
          }
        } else if (!step.lostCursor && target.matches && target.matches('a, button, .project-card, .hero-panel, #back-to-top')) {
          triggerCursorClickPulse();
        }
      }

      if (step.isBts && state.steps.runBtsAutoDrag) {
        state.steps.runBtsAutoDrag();
      }

      await Promise.all([
        speakAndWait(step.caption, step.audioInfo, signal, touchWatchdog),
        step.cursorBehavior && state.steps.runCursorBehavior
          ? state.steps.runCursorBehavior(step.cursorBehavior, target)
          : Promise.resolve(),
      ]);
      if (state.steps.resetRogueVisual) state.steps.resetRogueVisual();
      if (isStale()) return;
      touchWatchdog();

      if (step.isBts && tourBtsOverlay) {
        await waitPausable(900, signal);
        tourBtsOverlay.hidden = true;
      } else if (step.openModal) {
        await waitPausable(step.previewMs || 1500, signal);
        if (isStale()) return;
        setTourStatus('transitioning', 'modal-close');
        closeExistingModal();
        await waitPausable(260, signal);
        if (state.status === 'transitioning') setTourStatus('running', 'modal-closed');
      } else {
        await waitPausable(260, signal);
      }

      if (isStale()) return;
      runStep(index + 1, runId, false);
    } catch (err) {
      console.error('[Tour] Step error recovered:', err);
      closeExistingModal();
      clearHighlight(true);
      if (runId === state.runId && state.active) {
        runStep(index + 1, runId, false);
      }
    } finally {
      if (state.watchdogTimer) {
        window.clearTimeout(state.watchdogTimer);
        state.watchdogTimer = null;
      }
    }
  }

  function startTour(startFromIndex = 0) {
    state.initialScrollY = window.scrollY;
    state.runId += 1;
    const myRunId = state.runId;
    setTourStatus('transitioning', 'startTour');
    state.hasGoneRogue = false;
    state.circleCount = 0;
    state.lastStepUsedCircle = false;
    state.missingVoiceToastShown = false;
    state.tourOpenedModal = false;

    const bgAudio = document.getElementById('bg-audio');
    const bgPlayBtn = document.getElementById('audio-play');
    if (bgAudio && !bgAudio.paused && bgPlayBtn) {
      state.prevBgAudioWasPlaying = true;
      bgPlayBtn.click();
    } else {
      state.prevBgAudioWasPlaying = false;
    }

    document.body.classList.add('is-tour-active');
    document.querySelectorAll('.is-browse-soft').forEach((el) => el.classList.remove('is-browse-soft'));
    document.body.setAttribute('data-tour-style', state.styleKey);
    if (tourCursorTag) {
      tourCursorTag.textContent = TOUR_CONFIG.styles[state.styleKey].cursorLabel;
    }

    state.steps = buildSteps();
    const safeStart = Math.max(0, Math.min(startFromIndex, state.steps.length - 1));
    renderChapterBar();

    tourHud.hidden = false;
    if (tourSubtitles) tourSubtitles.hidden = !TOUR_CONFIG.features.liveCaptions;
    if (tourEndCard) tourEndCard.hidden = true;
    if (!isMobileOrCoarse() && !prefersReducedMotion) {
      applyCursorLookClass();
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = document.documentElement.clientHeight || window.innerHeight;
      state.cursorX = vw * 0.5;
      state.cursorY = vh * 0.35;
      tourCursor.hidden = false;
      tourCursor.style.transform = `translate3d(${state.cursorX}px, ${state.cursorY}px, 0)`;
    } else {
      tourCursor.hidden = true;
    }

    savePrefs();
    startTourMusic();
    runStep(safeStart, myRunId, false);
  }

  function endTour(restoreScroll = true, completed = false) {
    state.runId += 1;
    setTourStatus(completed ? 'finished' : 'idle', completed ? 'completed' : 'exit');
    abortCurrentStep();

    if (state.cursorRaf) { window.cancelAnimationFrame(state.cursorRaf); state.cursorRaf = null; }
    if (state.scrollRaf) { window.cancelAnimationFrame(state.scrollRaf); state.scrollRaf = null; }
    stopIdleDrift();
    clearCursorClickClasses();
    stopNarration();
    stopTourMusic();
    closeExistingModal();
    markExitTimers.forEach((id) => window.clearTimeout(id));
    markExitTimers = [];
    clearHighlight(true);
    persistedHighlightedEls.forEach((el) => el.classList.remove('tour-element-highlighted'));
    persistedHighlightedEls.clear();
    if (tourSpotlight) {
      tourSpotlight.classList.remove('is-active');
      tourSpotlight.hidden = true;
    }
    if (tourBtsOverlay) tourBtsOverlay.hidden = true;
    dismissBudgetToast();

    tourHud.hidden = true;
    if (tourSubtitles) tourSubtitles.hidden = true;
    if (subtitlesTextEl) subtitlesTextEl.innerHTML = '';
    tourCursor.classList.remove('is-rogue', 'is-clicking');
    tourCursor.hidden = true;
    document.body.classList.remove('is-tour-active');
    document.body.removeAttribute('data-tour-style');

    if (restoreScroll) {
      setProgrammaticScroll(true);
      window.scrollTo({
        top: state.initialScrollY,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      window.setTimeout(() => setProgrammaticScroll(false), 650);
    }

    if (state.prevBgAudioWasPlaying) {
      const bgPlayBtn = document.getElementById('audio-play');
      if (bgPlayBtn) bgPlayBtn.click();
      state.prevBgAudioWasPlaying = false;
    }

    if (completed && TOUR_CONFIG.features.endScreenCta && tourEndCard) {
      tourEndCard.hidden = false;
      const quoteBtn = tourEndCard.querySelector('#tour-end-quote');
      if (quoteBtn) quoteBtn.focus();
    }
  }

  function pauseTourFromUser(e) {
    if (!state.active || state.status === 'paused') return;
    if (state.status === 'transitioning' || state.programmaticScroll || state.isProgrammaticAction) {
      tourDebug('ignoredInterrupt', { type: e && e.type, reason: 'transitioning/programmatic' });
      return;
    }
    if (e && (e.isTrusted === false || e.__tourInitiated)) {
      tourDebug('ignoredInterrupt', { type: e.type, reason: 'synthetic' });
      return;
    }
    pauseTour('user-input');
  }

  /* ========================================================================
     10. WIRE EVENTS & INITIALIZE
     ======================================================================== */
  function initTour() {
    const triggerBtn = document.getElementById('take-tour-btn');
    if (!triggerBtn) return;

    preloadAllTourAudios();

    createTourUI();

    const styleGrid = setupModal.querySelector('#tour-style-grid');
    const trackSelect = setupModal.querySelector('#tour-track-select');
    const uploadInput = setupModal.querySelector('#tour-audio-upload');
    const uploadName = setupModal.querySelector('#tour-upload-name');
    const volumeSlider = setupModal.querySelector('#tour-volume-slider');
    const muteCheck = setupModal.querySelector('#tour-mute-check');
    const ttsCheck = setupModal.querySelector('#tour-tts-check');
    const sfxCheck = setupModal.querySelector('#tour-sfx-check');
    const startConfirmBtn = setupModal.querySelector('#tour-start-confirm');
    const resumeBanner = setupModal.querySelector('#tour-resume-banner');
    const resumeStepSpan = setupModal.querySelector('#tour-resume-step');
    const resumeBtn = setupModal.querySelector('#tour-resume-btn');
    const freshBtn = setupModal.querySelector('#tour-fresh-btn');

    let setupReturnFocusEl = null;

    function trapFocusInModal(modalEl, e) {
      if (!modalEl || modalEl.hidden || e.key !== 'Tab') return;
      const focusables = Array.from(
        modalEl.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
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

    function openSetupModal() {
      ensureSfxContext();
      playTourSfx('click');
      setupReturnFocusEl = document.activeElement;
      const prefs = loadPrefs();
      if (resumeBanner && resumeStepSpan && prefs.lastStepIndex > 0) {
        resumeStepSpan.textContent = String(prefs.lastStepIndex + 1);
        resumeBanner.hidden = false;
      } else if (resumeBanner) {
        resumeBanner.hidden = true;
      }
      setupModal.hidden = false;
      document.body.classList.add('has-modal-open'); /* [Audit #5] */
      startConfirmBtn.focus();
    }

    function closeSetupModal(restoreFocus = true) {
      setupModal.hidden = true;
      document.body.classList.remove('has-modal-open');
      if (restoreFocus && setupReturnFocusEl && typeof setupReturnFocusEl.focus === 'function') {
        setupReturnFocusEl.focus();
      }
    }

    triggerBtn.addEventListener('click', openSetupModal);

    if (tourCompletedSticker) {
      tourCompletedSticker.addEventListener('click', () => {
        ensureSfxContext();
        playTourSfx('click');
        startTour(0);
      });
    }

    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        const prefs = loadPrefs();
        closeSetupModal(false);
        startTour(prefs.lastStepIndex || 0);
      });
    }

    if (freshBtn) {
      freshBtn.addEventListener('click', () => {
        savePrefs({ lastStepIndex: 0 });
        if (resumeBanner) resumeBanner.hidden = true;
      });
    }

    setupModal.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-close-tour-setup')) {
        closeSetupModal(true);
      }
    });

    styleGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-tour-style]');
      if (!card) return;
      ensureSfxContext();
      state.styleKey = card.dataset.tourStyle;
      playTourSfx(state.styleKey === 'chaos' ? 'chaosClick' : 'click');
      styleGrid.querySelectorAll('.tour-style-card').forEach((btn) => {
        btn.classList.toggle('is-selected', btn === card);
      });
      savePrefs();
    });

    // Interest, Length, and Language pill selectors
    setupModal.querySelectorAll('[data-tour-interest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ensureSfxContext();
        playTourSfx('click');
        state.interest = btn.dataset.tourInterest;
        setupModal.querySelectorAll('[data-tour-interest]').forEach((b) => b.classList.toggle('is-selected', b === btn));
        savePrefs();
      });
    });

    setupModal.querySelectorAll('[data-tour-length]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ensureSfxContext();
        playTourSfx('click');
        state.tourLength = btn.dataset.tourLength;
        setupModal.querySelectorAll('[data-tour-length]').forEach((b) => b.classList.toggle('is-selected', b === btn));
        savePrefs();
      });
    });

    setupModal.querySelectorAll('[data-tour-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ensureSfxContext();
        playTourSfx('click');
        state.language = btn.dataset.tourLang;
        setupModal.querySelectorAll('[data-tour-lang]').forEach((b) => b.classList.toggle('is-selected', b === btn));
        savePrefs();
      });
    });

    trackSelect.addEventListener('change', () => {
      state.trackSrc = trackSelect.value;
      state.uploadedFileUrl = null;
      uploadName.textContent = '';
      savePrefs();
    });

    uploadInput.addEventListener('change', () => {
      const file = uploadInput.files && uploadInput.files[0];
      if (!file) return;
      if (state.uploadedFileUrl) URL.revokeObjectURL(state.uploadedFileUrl);
      state.uploadedFileUrl = URL.createObjectURL(file);
      uploadName.textContent = `Uploaded: ${file.name}`;
    });

    volumeSlider.addEventListener('input', () => {
      state.volume = Number(volumeSlider.value);
      if (hudVolSlider) hudVolSlider.value = String(state.volume);
      savePrefs();
    });

    muteCheck.addEventListener('change', () => {
      state.muted = muteCheck.checked;
      savePrefs();
    });

    ttsCheck.addEventListener('change', () => {
      state.ttsEnabled = ttsCheck.checked;
    });

    if (sfxCheck) {
      sfxCheck.addEventListener('change', () => {
        state.sfxEnabled = sfxCheck.checked;
        savePrefs();
      });
    }

    startConfirmBtn.addEventListener('click', () => {
      ensureSfxContext();
      playTourSfx('click');
      closeSetupModal(false);
      startTour(0);
    });

    // Budget toast close
    const budgetClose = tourBudgetToast && tourBudgetToast.querySelector('#tour-budget-toast-close');
    if (budgetClose) {
      budgetClose.addEventListener('click', dismissBudgetToast);
    }

    // BTS interactive slider
    const btsRange = tourBtsOverlay && tourBtsOverlay.querySelector('#tour-bts-range');
    if (btsRange) {
      btsRange.addEventListener('input', () => {
        const pct = Number(btsRange.value);
        const beforeLayer = tourBtsOverlay.querySelector('#tour-bts-before');
        const divider = tourBtsOverlay.querySelector('#tour-bts-divider');
        const handle = tourBtsOverlay.querySelector('#tour-bts-handle');
        if (beforeLayer) beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
        if (divider) divider.style.left = `${pct}%`;
        if (handle) handle.style.left = `${pct}%`;
      });
    }

    // End Card CTA buttons
    if (tourEndCard) {
      const scrollTarget = (sel) => {
        tourEndCard.hidden = true;
        const el = document.querySelector(sel);
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      };
      tourEndCard.querySelector('#tour-end-quote').addEventListener('click', () => scrollTarget('#contact'));
      tourEndCard.querySelector('#tour-end-contact').addEventListener('click', () => scrollTarget('#contact'));
      tourEndCard.querySelector('#tour-end-work').addEventListener('click', () => scrollTarget('#work'));
      tourEndCard.querySelector('#tour-end-replay').addEventListener('click', () => {
        tourEndCard.hidden = true;
        startTour(0);
      });
    }

    // HUD Controls
    function playHudClick() {
      ensureSfxContext();
      playTourSfx(state.styleKey === 'chaos' ? 'chaosClick' : 'click');
    }

    function togglePause() {
      if (!state.active) return;
      playHudClick();
      if (state.status === 'paused') resumeTour('hud-toggle');
      else pauseTour('hud-toggle');
    }

    hudPauseBtn.addEventListener('click', togglePause);

    tourHud.querySelector('#tour-prev-btn').addEventListener('click', () => {
      if (!state.active) return;
      playHudClick();
      jumpToStep(Math.max(0, state.stepIndex - 1));
    });

    tourHud.querySelector('#tour-skip-btn').addEventListener('click', () => {
      if (!state.active) return;
      playHudClick();
      jumpToStep(Math.min(state.steps.length - 1, state.stepIndex + 1));
    });

    if (hudChaptersBar) {
      hudChaptersBar.addEventListener('click', (e) => {
        const dot = e.target.closest('[data-jump-step]');
        if (!dot) return;
        playHudClick();
        jumpToStep(Number(dot.dataset.jumpStep));
      });
    }

    hudTtsBtn.addEventListener('click', () => {
      playHudClick();
      state.ttsEnabled = !state.ttsEnabled;
      if (!state.ttsEnabled) stopNarration();
      const step = state.steps[state.stepIndex];
      if (step) updateHud(step, state.stepIndex, state.steps.length);
    });

    if (hudSfxBtn) {
      hudSfxBtn.addEventListener('click', () => {
        state.sfxEnabled = !state.sfxEnabled;
        if (state.sfxEnabled) playHudClick();
        savePrefs();
        const step = state.steps[state.stepIndex];
        if (step) updateHud(step, state.stepIndex, state.steps.length);
      });
    }

    function toggleMute() {
      state.muted = !state.muted;
      if (!state.muted) playHudClick();
      if (state.musicAudio) state.musicAudio.muted = state.muted;
      fadeMusicTo(getTargetMusicVolume(), 250);
      savePrefs();
      const step = state.steps[state.stepIndex];
      if (step) updateHud(step, state.stepIndex, state.steps.length);
    }

    hudMuteBtn.addEventListener('click', toggleMute);

    hudVolSlider.addEventListener('input', () => {
      state.volume = Number(hudVolSlider.value);
      if (volumeSlider) volumeSlider.value = String(state.volume);
      if (!state.muted) fadeMusicTo(getTargetMusicVolume(), 120);
      savePrefs();
    });

    const helpBtn = tourHud.querySelector('#tour-help-btn');
    if (helpBtn && hudShortcutsPop) {
      helpBtn.addEventListener('click', () => {
        playHudClick();
        hudShortcutsPop.hidden = !hudShortcutsPop.hidden;
      });
    }

    tourHud.querySelector('#tour-exit-btn').addEventListener('click', () => {
      playHudClick();
      endTour(true);
    });

    // [Feature 13 & 14] Easter Egg Hunt + Konami Code Chaos Unlock
    function updateSecretsBadge() {
      if (!TOUR_CONFIG.features.easterEggHunt || !tourSecretsBadge) return;
      if (state.secretsFound.length > 0) {
        tourSecretsBadge.hidden = false;
        const total = TOUR_CONFIG.easterEggs.total;
        tourSecretsBadge.textContent =
          state.secretsFound.length >= total
            ? `✦ All ${total} Secrets Found!`
            : `✦ ${state.secretsFound.length} of ${total} secrets found`;
      }
    }

    function markSecretFound(key) {
      if (!TOUR_CONFIG.features.easterEggHunt) return;
      if (!state.secretsFound.includes(key)) {
        state.secretsFound.push(key);
        savePrefs();
        updateSecretsBadge();
        playTourSfx('recalibrate');
      }
    }

    updateSecretsBadge();

    const brandEl = document.querySelector('.nav-brand');
    if (brandEl) {
      brandEl.addEventListener('click', () => markSecretFound('logo'));
    }

    const topBtn = document.getElementById('back-to-top');
    if (topBtn) {
      topBtn.addEventListener('mouseenter', () => markSecretFound('sparkle'), { once: true });
    }

    const konamiSeq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIdx = 0;

    // [Section 1 & 2] Keep blur mask locked & re-center on resize/orientationchange
    const syncSpotlightPosition = () => {
      if (!state.active || !state.steps || !state.steps.updateSpotlight) return;
      const openModal = document.getElementById('project-modal');
      if (openModal && !openModal.hidden) {
        const dialog = openModal.querySelector('.modal__dialog');
        if (dialog) {
          state.steps.updateSpotlight(dialog, true);
          return;
        }
      }
      const cur = state.steps[state.stepIndex];
      const el = cur && (cur.element || document.querySelector(cur.selector));
      if (el) state.steps.updateSpotlight(el, true);
    };
    window.addEventListener('resize', () => {
      syncSpotlightPosition();
      if (state.active && !state.paused && state.steps[state.stepIndex]) {
        const cur = state.steps[state.stepIndex];
        const el = cur.element || document.querySelector(cur.selector);
        if (el) {
          const { scroller, targetX, targetY } = computeScrollTargets(el);
          applyScrollPos(scroller, targetX, targetY);
          setProgrammaticScroll(false);
        }
      }
    }, { passive: true });
    window.addEventListener('orientationchange', syncSpotlightPosition, { passive: true });
    window.addEventListener('scroll', syncSpotlightPosition, { passive: true });

    // [Section 3] Browse Focus (Scroll & Hover outside tour)
    initBrowseFocus();

    // [STEP 4] Manual modal close during tour -> skip to next step (not end tour)
    const projectModalEl = document.getElementById('project-modal');
    if (projectModalEl) {
      projectModalEl.addEventListener('click', (e) => {
        if (!state.active || !state.tourOpenedModal || state.status === 'transitioning') return;
        if (e.isTrusted && !e.__tourInitiated && e.target.hasAttribute('data-close-modal')) {
          tourDebug('manualModalCloseSkip', { step: state.stepIndex });
          state.tourOpenedModal = false;
          jumpToStep(Math.min(state.steps.length - 1, state.stepIndex + 1));
        }
      });
    }

    // [STEP 5] Auto-pause when tab becomes hidden; keep paused with Resume button on return
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && state.active && state.status === 'running') {
        pauseTour('tab-hidden');
      }
    });

    // [STEP 3] Pause only on real user input (never synthetic, never during transitioning/programmaticScroll)
    window.addEventListener('wheel', pauseTourFromUser, { passive: true });
    window.addEventListener('touchstart', pauseTourFromUser, { passive: true });
    document.addEventListener('mousedown', (e) => {
      if (!state.active) return;
      if (tourHud.contains(e.target) || (tourBtsOverlay && tourBtsOverlay.contains(e.target))) return;
      const openModal = document.getElementById('project-modal');
      if (openModal && !openModal.hidden && openModal.contains(e.target)) {
        // Clicking inside open modal (e.g. close/backdrop) is handled by modal close rule, not interrupt
        return;
      }
      pauseTourFromUser(e);
    });

    // [Feature 4 & 14] Keyboard shortcuts + Konami code + Modal Focus Trap
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        if (!setupModal.hidden) {
          trapFocusInModal(setupModal, e);
          return;
        }
        if (tourEndCard && !tourEndCard.hidden) {
          trapFocusInModal(tourEndCard, e);
          return;
        }
      }

      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === konamiSeq[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === konamiSeq.length) {
          konamiIdx = 0;
          markSecretFound('konami');
          if (TOUR_CONFIG.features.chaosStyle) {
            state.chaosUnlocked = true;
            savePrefs();
            const chaosCard = styleGrid.querySelector('[data-tour-style="chaos"]');
            if (chaosCard) chaosCard.hidden = false;
          }
        }
      } else {
        konamiIdx = 0;
      }

      if (e.key === 'Escape') {
        if (!setupModal.hidden) {
          closeSetupModal(true);
        } else if (tourEndCard && !tourEndCard.hidden) {
          tourEndCard.hidden = true;
        } else if (state.active) {
          if (state.status === 'transitioning') return;
          // [STEP 3] Esc closes a tour-opened modal & advances; Esc with no tour modal exits
          const pm = document.getElementById('project-modal');
          if (state.tourOpenedModal && pm && !pm.hidden) {
            tourDebug('escCloseModalAdvance', { step: state.stepIndex });
            closeExistingModal();
            jumpToStep(Math.min(state.steps.length - 1, state.stepIndex + 1));
          } else {
            endTour(true);
          }
        }
        return;
      }

      if (!state.active || !TOUR_CONFIG.features.keyboardShortcuts) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target && e.target.tagName) || '')) return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePause();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        jumpToStep(Math.min(state.steps.length - 1, state.stepIndex + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        jumpToStep(Math.max(0, state.stepIndex - 1));
      } else if (k === 'm') {
        e.preventDefault();
        toggleMute();
      }
    });

    // [?markdemo=1] Quick review mode showing all 6 mark types on light & dark cards
    if (window.location.search.includes('markdemo=1')) {
      initMarkDemo();
    }
  }

  /* ========================================================================
     11. [Section 3] BROWSE FOCUS (Scroll Center Band & 150ms Hover Outside Tour)
     ======================================================================== */
  function initBrowseFocus() {
    if (!FOCUS_CONFIG.focusOnScroll && !FOCUS_CONFIG.focusOnHover) return;

    const items = Array.from(document.querySelectorAll('.project-card, .section-header, .contact-card'));
    if (!items.length) return;

    document.documentElement.style.setProperty('--browse-dim-blur', `${FOCUS_CONFIG.browseDimBlurPx}px`);
    document.documentElement.style.setProperty('--browse-dim-opacity', String(FOCUS_CONFIG.browseDimOpacity));
    items.forEach((el) => el.classList.add('browse-focus-item'));

    const visibleSet = new Set();
    let hoveredItem = null;
    let hoverTimer = null;

    function isProtected(el) {
      const openModal = document.getElementById('project-modal');
      if (openModal && !openModal.hidden) return true;
      if (el.closest('#contact') && el.contains(document.activeElement)) return true;
      if (el.contains(document.activeElement) && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(document.activeElement.tagName)) {
        return true;
      }
      const playingVid = el.querySelector('video');
      if (playingVid && !playingVid.paused) return true;
      return false;
    }

    function updateBrowseFocus() {
      if (state.active) {
        items.forEach((el) => el.classList.remove('is-browse-soft'));
        return;
      }

      if (hoveredItem) {
        items.forEach((el) => {
          el.classList.toggle('is-browse-soft', el !== hoveredItem && !isProtected(el));
        });
        return;
      }

      if (!FOCUS_CONFIG.focusOnScroll) {
        items.forEach((el) => el.classList.remove('is-browse-soft'));
        return;
      }

      const vh = window.innerHeight || document.documentElement.clientHeight;
      const midY = vh * 0.5;
      let nearest = null;
      let bestDist = Infinity;

      visibleSet.forEach((el) => {
        const r = el.getBoundingClientRect();
        const dist = Math.abs((r.top + r.height * 0.5) - midY);
        if (dist < bestDist) {
          bestDist = dist;
          nearest = el;
        }
      });

      if (!nearest) {
        items.forEach((el) => el.classList.remove('is-browse-soft'));
        return;
      }

      items.forEach((el) => {
        el.classList.toggle('is-browse-soft', el !== nearest && !isProtected(el));
      });
    }

    if (FOCUS_CONFIG.focusOnScroll && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visibleSet.add(entry.target);
            else visibleSet.delete(entry.target);
          });
          updateBrowseFocus();
        },
        { rootMargin: FOCUS_CONFIG.browseBandRootMargin, threshold: 0.05 }
      );
      items.forEach((el) => obs.observe(el));
    }

    if (FOCUS_CONFIG.focusOnHover && window.matchMedia('(hover: hover)').matches) {
      items.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          if (state.active) return;
          if (hoverTimer) window.clearTimeout(hoverTimer);
          hoverTimer = window.setTimeout(() => {
            hoveredItem = el;
            updateBrowseFocus();
          }, FOCUS_CONFIG.hoverDelayMs);
        });
        el.addEventListener('mouseleave', () => {
          if (hoverTimer) {
            window.clearTimeout(hoverTimer);
            hoverTimer = null;
          }
          if (hoveredItem === el) {
            hoveredItem = null;
            updateBrowseFocus();
          }
        });
      });
    }
  }

  function initMarkDemo() {
    const demo = document.createElement('div');
    demo.className = 'tour-mark-demo';
    demo.setAttribute('role', 'dialog');
    demo.setAttribute('aria-modal', 'true');
    demo.setAttribute('aria-label', 'Editorial Highlight System Demo');

    const renderSampleCard = (theme) => `
      <div class="tour-mark-demo__card tour-mark-demo__card--${theme}">
        <p style="margin:0 0 10px;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.12em;opacity:0.7;">${theme} background</p>
        <p style="margin:0 0 12px;" class="demo-focus-sample" data-demo-theme="${theme}">
          1. Focus-lighting dims the rest of the sentence and illuminates each spoken word in sequence.
        </p>
        <p style="margin:0 0 12px;">
          <strong class="demo-underline-sample" data-demo-theme="${theme}">2. Hairline Underline (1.5px, 0.12em baseline)</strong>
        </p>
        <p style="margin:0;">
          Key metric: <span class="demo-circle-sample" data-demo-theme="${theme}">99 Lighthouse Score</span> (3. Hand-drawn circle)
        </p>
      </div>
    `;

    demo.innerHTML = `
      <div class="tour-mark-demo__dialog">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <h2 style="margin:0;font-family:var(--font-display);">Editorial Highlight Demo</h2>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn--primary" id="tour-demo-replay">Replay Effects</button>
            <button type="button" class="btn btn--ghost" id="tour-demo-close">Close</button>
          </div>
        </div>
        <div class="tour-mark-demo__grid">
          ${renderSampleCard('dark')}
          ${renderSampleCard('light')}
        </div>
      </div>
    `;
    document.body.appendChild(demo);

    const demoRoughs = [];
    let demoTimers = [];
    const demoRestores = [];

    const runDemo = () => {
      demoTimers.forEach((t) => window.clearTimeout(t));
      demoTimers = [];
      demoRoughs.forEach((r) => { try { r.remove(); } catch (_) { } });
      demoRoughs.length = 0;
      demoRestores.forEach((fn) => fn());
      demoRestores.length = 0;
      const layer = ensureMarkLayer();
      layer.innerHTML = '';

      // 1. Focus-lighting demo
      demo.querySelectorAll('.demo-focus-sample').forEach((el) => {
        const { spans, restore } = wrapFocusWords(el);
        demoRestores.push(restore);
        spans.forEach((sp, i) => {
          const tid = window.setTimeout(() => {
            spans.forEach((s, j) => {
              s.classList.toggle('is-read', j < i);
              s.classList.toggle('is-lit', j === i);
            });
          }, i * 160);
          demoTimers.push(tid);
        });
      });

      // 2. Hairline underline demo
      demo.querySelectorAll('.demo-underline-sample').forEach((el) => {
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('class', 'tour-mark-svg');
        svg.style.zIndex = '9910';
        layer.appendChild(svg);
        const fontSize = parseFloat(window.getComputedStyle(el).fontSize) || 16;
        const rects = getTargetLineRects(el);
        rects.forEach((r, idx) => {
          const y = r.bottom + fontSize * HIGHLIGHT_CONFIG.underlineOffsetEm;
          const path = document.createElementNS(SVG_NS, 'path');
          path.setAttribute('d', `M ${r.left.toFixed(1)} ${y.toFixed(1)} L ${(r.left + r.width).toFixed(1)} ${y.toFixed(1)}`);
          path.setAttribute('class', 'tour-hairline-path');
          path.setAttribute('stroke', HIGHLIGHT_CONFIG.accentColor);
          path.setAttribute('stroke-width', String(HIGHLIGHT_CONFIG.strokeWidth));
          svg.appendChild(path);
          const len = path.getTotalLength ? path.getTotalLength() : r.width;
          path.style.strokeDasharray = String(len);
          path.style.strokeDashoffset = String(len);
          const tid = window.setTimeout(() => {
            path.style.transition = `stroke-dashoffset ${HIGHLIGHT_CONFIG.drawDurationMs}ms ease-out`;
            path.style.strokeDashoffset = '0';
          }, 120 + idx * HIGHLIGHT_CONFIG.staggerMs);
          demoTimers.push(tid);
        });
      });

      // 3. Hand-drawn circle (rough-notation)
      if (typeof window.RoughNotation !== 'undefined') {
        demo.querySelectorAll('.demo-circle-sample').forEach((el) => {
          try {
            const ann = window.RoughNotation.annotate(el, {
              type: 'circle',
              iterations: HIGHLIGHT_CONFIG.circle.iterations,
              strokeWidth: HIGHLIGHT_CONFIG.circle.strokeWidth,
              color: HIGHLIGHT_CONFIG.accentColor,
              padding: HIGHLIGHT_CONFIG.circle.padding,
              animationDuration: HIGHLIGHT_CONFIG.circle.animationDuration,
              multiline: false,
            });
            ann.show();
            demoRoughs.push(ann);
          } catch (_) { }
        });
      }
    };

    window.setTimeout(runDemo, 80);
    demo.querySelector('#tour-demo-replay').addEventListener('click', runDemo);
    demo.querySelector('#tour-demo-close').addEventListener('click', () => {
      demoTimers.forEach((t) => window.clearTimeout(t));
      demoRoughs.forEach((r) => { try { r.remove(); } catch (_) { } });
      demoRestores.forEach((fn) => fn());
      ensureMarkLayer().innerHTML = '';
      demo.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTour);
  } else {
    initTour();
  }
})();
