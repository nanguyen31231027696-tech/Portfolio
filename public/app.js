const sections = [
  {
    id: 'home',
    label: 'Home',
    pages: [
      {
        id: 'home-1',
        eyebrow: 'About me',
        title: 'Nguyễn Thị Lê Na',
        subtitle: 'Third-year Marketing student, University of Economics Ho Chi Minh City',
        body: [
          'DOB: 24/05/2005',
          'GPA: 3.52/4.00 — Third-year student of Marketing at UEH',
          'Languages: Vietnamese (native), English (IELTS 7.0)'
        ],
        bullets: [
          'Content: Facebook, TikTok, Threads, long-form web posts',
          'Images: Canva, Photoshop, Illustrator, Lightroom, Figma',
          'Video: CapCut — Digital Marketing: IMC plans, Research & Analytics',
          'Office: Word, Excel, PowerPoint — Honors: UEH Young Researcher (02/2025)'
        ],
        layout: 'normal',
        visual: {
          type: 'hero',
          image: '/IMG/PORT/HOME/HOME/Lê Na.png',
          eyebrow: 'Portrait',
          title: 'About',
          body: 'Quick bio and contact-ready summary.',
          card: 'Available for internship and project work.',
          tone: 'red',
        },
        cta: {
          label: 'Contact / Download CV',
          href: '#library',
          external: false,
        },
        secondary: {
          label: 'See works',
          href: '#library',
        },
      },
    ],
  },
  {
    id: 'scom',
    label: 'S Communications',
    accent: '#e21221',
    pages: [
      {
        id: 'scom-1',
        eyebrow: 'S Communications',
        title: 'SECTION MEMBER',
        subtitle: 'Content production, design briefs, and day-to-day social media execution for UEHenter.',
        body: [
          'I created content ideas, wrote concise design briefs, and helped shape the visual tone of the fanpage across Entertainment, Wazzup, and The S Magazine.',
          'The work sharpened my ability to think in systems: every post had to feel fast, clean, relevant, and aligned with the university voice while still staying fresh for students.',
        ],
        bullets: ['Fanpage content', 'Design briefing', 'Consistency across series'],
        layout: 'reverse',
        visual: {
          type: 'grid',
          variant: 'two',
          cards: [
            {
              image: '/IMG/PORT/SCOM/SECTION MEMBER 1.jpg',
              title: 'Entertainment',
              stats: '342 reacts, 90 comments, 22 shares',
            },
            {
              image: '/IMG/PORT/SCOM/SECTION MEMBER 2.jpg',
              title: 'Wazzup',
              stats: '153 reacts, 11 comments, 24 shares',
            },
            {
              image: '/IMG/PORT/SCOM/SECTION LEADER 1.jpg',
              title: 'The S Magazine',
              stats: '1.1K reacts, 85 comments, 138 shares',
            },
            {
              image: '/IMG/PORT/SCOM/SECTION LEADER 2.jpg',
              title: 'University content',
              stats: '171 reacts, 76 comments, 368 shares',
            },
          ],
        },
        cta: {
          label: 'Connection in the Age of AI',
          href: '#scom-2',
          external: false,
        },
        secondary: {
          label: 'Highlighted works list',
          href: '#library',
        },
      },
      {
        id: 'scom-2',
        eyebrow: 'S Communications',
        title: 'SECTION LEADER',
        subtitle: 'Mentoring newer members, shaping content direction, and reviewing the quality of final outputs.',
        body: [
          'As a section leader, I moved from execution to guidance. I helped teammates clarify content direction, organize timelines, and improve the confidence of their design decisions.',
          'This role strengthened my leadership and communication skills while teaching me how to keep quality high without slowing the team down.',
        ],
        bullets: ['Mentoring', 'Content direction', 'Review & feedback'],
        layout: 'normal',
        visual: {
          type: 'grid',
          variant: 'mosaic',
          cards: [
            {
              image: '/IMG/PORT/SCOM/SECTION LEADER 1.jpg',
              title: 'Post highlight',
              stats: '223 reacts, 52 comments, 22 shares',
              tall: true,
            },
            {
              image: '/IMG/PORT/SCOM/SECTION LEADER 2.jpg',
              title: 'Visual direction',
              stats: '141 reacts, 46 comments, 7 shares',
            },
            {
              image: '/IMG/PORT/SCOM/SECTION MEMBER 1.jpg',
              title: 'Campaign frame',
              stats: '202 reacts, 56 comments, 29 shares',
            },
            {
              image: '/IMG/PORT/SCOM/SECTION MEMBER 2.jpg',
              title: 'Team consistency',
              stats: '152 reacts, 43 comments, 15 shares',
            },
          ],
        },
        cta: {
          label: 'SẮC CỜ ĐỎ THẮM, UEH MÌNH ĐẸP LẮM',
          href: 'https://www.facebook.com/UEHenter/posts/pfbid02ZMFyietRug19A5jVTmka3zUWifHkNp48jus4zKvPrFyLuhn2qaVBZj1r23PDVaqPl?rdid=2iMoWquKev19uuH7#',
          external: true,
        },
        secondary: {
          label: 'Highlighted works list',
          href: '#library',
        },
      },
    ],
  },
  {
    id: 'doi',
    label: 'Đội CTXH',
    accent: '#e21221',
    pages: [
      {
        id: 'doi-1',
        eyebrow: 'Đội CTXH',
        title: 'COMMUNICATION MEMBER',
        subtitle: 'I supported the team in content ideation, post writing, and coordination for community activities.',
        body: [
          'My work focused on turning event ideas into clear, engaging social content. I helped coordinate posting schedules and kept the tone consistent across campaigns.',
          'Over time, I also learned how to combine writing and visual framing so the content felt both emotional and structured.',
        ],
        bullets: ['Social content', 'Posting schedule', 'Visual storytelling'],
        layout: 'reverse',
        visual: {
          type: 'grid',
          variant: 'two',
          cards: [
            {
              image: '/IMG/PORT/ĐỘI/COMMUNICATION MEMBER 1.jpg',
              title: 'Recap công tác',
              stats: '213 reacts, 9 comments, 30 shares',
            },
            {
              image: '/IMG/PORT/ĐỘI/COMMUNICATION MEMBER 2.jpg',
              title: 'Monthly recap',
              stats: '1.05K reacts, 446 comments, 320 shares',
            },
            {
              image: '/IMG/PORT/ĐỘI/COMMUNICATION LEADER 1.jpg',
              title: 'Community story',
              stats: '713 reacts, 141 comments, 85 shares',
            },
            {
              image: '/IMG/PORT/ĐỘI/COMMUNICATION LEADER 2.jpg',
              title: 'Volunteer tone',
              stats: '476 reacts, 14 comments, 57 shares',
            },
          ],
        },
        cta: {
          label: 'RECAP CÔNG TÁC THÁNG 1',
          href: 'https://www.facebook.com/congtacxahoi/posts/pfbid02uXtAsXArnAb5NJ5tDa4Sa4BAWg1xuMRhkxXZY8u35bTvL8ZZ74draabUFsJcDxvol?rdid=rpmeEjEzxcJMM4H8#',
          external: true,
        },
        secondary: {
          label: 'Highlighted works list',
          href: '#library',
        },
      },
      {
        id: 'doi-2',
        eyebrow: 'Đội CTXH',
        title: 'COMMUNICATION LEADER',
        subtitle: 'I guided the team through content direction, deadlines, and the overall quality of the communication output.',
        body: [
          'In the leadership role, I supported new members by giving background, feedback, and clearer content direction while keeping the workflow organized.',
          'The role improved my teamwork, delegation, and responsibility when working in volunteer-based communication projects.',
        ],
        bullets: ['Leadership', 'Team mentoring', 'Deadline management'],
        layout: 'normal',
        visual: {
          type: 'grid',
          variant: 'mosaic',
          cards: [
            {
              image: '/IMG/PORT/ĐỘI/COMMUNICATION LEADER 1.jpg',
              title: 'Challenge post',
              stats: '105 reacts, 41 comments, 18 shares',
              tall: true,
            },
            {
              image: '/IMG/PORT/ĐỘI/COMMUNICATION LEADER 2.jpg',
              title: 'Volunteer identity',
              stats: '223 reacts, 52 comments, 22 shares',
            },
            {
              image: '/IMG/PORT/ĐỘI/COMMUNICATION MEMBER 1.jpg',
              title: 'Campaign energy',
              stats: '141 reacts, 46 comments, 7 shares',
            },
            {
              image: '/IMG/PORT/ĐỘI/COMMUNICATION MEMBER 2.jpg',
              title: 'Team story',
              stats: '83 reacts, 42 comments, 14 shares',
            },
          ],
        },
        cta: {
          label: 'CHALLENGE: NHẬT KÝ CHĂM HOA',
          href: 'https://www.facebook.com/congtacxahoi/posts/pfbid02iYrryMoTbwwVrbEurvs2dHRPy1qABCchfoN92uJYQd9D5BaREUHQ2ZM8fNsnbXF1l?rdid=7vVpQV6TEy5BLjwh#',
          external: true,
        },
        secondary: {
          label: 'Highlighted works list',
          href: '#library',
        },
      },
    ],
  },
  {
    id: 'cases',
    label: 'Marketing Cases',
    accent: '#e21221',
    pages: [
      {
        id: 'cases-1',
        eyebrow: 'Marketing Cases',
        title: 'DIGITAL CREATORY 2025: COCAYHOALA CASE',
        subtitle: 'A sustainable beauty angle built around reuse, emotional clarity, and a vivid green visual language.',
        body: [
          'This case explores how the brand can position refill and reuse as a desirable lifestyle choice instead of a compromise.',
          'The concept combines a future-facing tone with strong environmental storytelling and a clear, youthful message.',
        ],
        bullets: ['Sustainable beauty', 'Gen Z appeal', 'Refill concept'],
        layout: 'reverse',
        visual: {
          type: 'hero',
          image: '/IMG/PORT/CASES/COCAYHOALA.jpg',
          eyebrow: 'COCAYHOALA',
          title: 'Reuse, but make it desirable.',
          body: 'A bold campaign frame that turns sustainability into a visually premium and emotionally strong story.',
          card: 'Room-to-win: looking good in the present while staying sustainable in the future.',
          tone: 'green',
        },
        cta: {
          label: 'BÀI DỰ THI DIGITAL CREATORY 2025',
          href: 'https://drive.google.com/file/d/1_jlOXBUYAnl7HaTWW2jE2kkhOlZcL8ea/view',
          external: true,
        },
        secondary: {
          label: 'Highlighted works list',
          href: '#library',
        },
      },
      {
        id: 'cases-2',
        eyebrow: 'Marketing Cases',
        title: 'MARKETING CATCHER 2025: MOOVTEK CASE',
        subtitle: 'A fast, low-friction ride experience concept framed through personality matching and trust.',
        body: [
          'The challenge was to turn ride-booking anxiety into a more intuitive and playful product story.',
          'I built the case around personal preference, intelligent matching, and a youthful tone that still feels practical.',
        ],
        bullets: ['Ride trust', 'Personality matching', 'App experience'],
        layout: 'normal',
        visual: {
          type: 'hero',
          image: '/IMG/PORT/CASES/COCAYHOALA.jpg',
          eyebrow: 'MOOVTEK',
          title: 'Match your vibe, match your budget.',
          body: 'A high-energy case page that keeps the layout sharp and punchy, like a product pitch deck with Netflix pacing.',
          card: 'Target customer: 18-30 years old, urban, value-conscious, and open to a smarter booking flow.',
          tone: 'violet',
        },
        cta: {
          label: 'BÀI DỰ THI MARKETING CATCHER 2025',
          href: 'https://drive.google.com/file/d/1PX9GleG0b1KOG2nD-dyDI06YP23ACxgz/view',
          external: true,
        },
        secondary: {
          label: 'Highlighted works list',
          href: '#library',
        },
      },
      {
        id: 'cases-3',
        eyebrow: 'Marketing Cases',
        title: 'MARKETING ARENA 2025: CETAPHIL CASE',
        subtitle: 'A skincare strategy for young women that balances minimalism, trust, and scientific credibility.',
        body: [
          'This case focuses on skincare consumers who want both effectiveness and a clean, simple brand experience.',
          'The strategy uses a direct product promise, sensible pricing, and a product story that feels calm but convincing.',
        ],
        bullets: ['Skincare trust', 'Scientific tone', 'Young women market'],
        layout: 'reverse',
        visual: {
          type: 'hero',
          image: '/IMG/PORT/CASES/COCAYHOALA.jpg',
          eyebrow: 'CETAPHIL',
          title: 'Create your skin memory.',
          body: 'A clean, clinical-style composition with a soft luxury edge to match the skincare category.',
          card: 'Focus: gentle cleansing, transparent ingredients, and a simple promise that feels safe.',
          tone: 'rose',
        },
        cta: {
          label: 'BÀI DỰ THI MARKETING ARENA 2025',
          href: 'https://drive.google.com/file/d/10gVDJNMc0MYoHV2eORQfvDS6ILRJsJ9z/view',
          external: true,
        },
        secondary: {
          label: 'Highlighted works list',
          href: '#library',
        },
      },
      {
        id: 'cases-4',
        eyebrow: 'Marketing Cases',
        title: 'CMO THINK AND ACTION 2025: ÔLIV CASE',
        subtitle: 'A hair-care strategy built around energy, self-expression, and a high-contrast natural look.',
        body: [
          'The case turns hair-care into a lifestyle expression, where strength and individuality can coexist in one brand story.',
          'The communication plan balances awareness, education, and engagement to move from curiosity to product trial.',
        ],
        bullets: ['Hair care', 'Gen Z lifestyle', 'Engagement strategy'],
        layout: 'normal',
        visual: {
          type: 'hero',
          image: '/IMG/PORT/CASES/COCAYHOALA.jpg',
          eyebrow: 'ÔLIV',
          title: 'Live all vibe with ÔLIV.',
          body: 'A high-contrast page that keeps the energy bold while the copy stays structured and presentation-ready.',
          card: 'Brand goal: combine responsible beauty with vivid self-expression and a smart content funnel.',
          tone: 'green',
        },
        cta: {
          label: 'CMO THINK AND ACTION 2025',
          href: 'https://drive.google.com/file/d/19TSiq-zJwpD8pi6ZcXRAB-2-IPvW-00Q/view',
          external: true,
        },
        secondary: {
          label: 'Highlighted works list',
          href: '#library',
        },
      },
    ],
  },
];

const palette = {
  green: 'rgba(54, 151, 82, 0.22)',
  violet: 'rgba(121, 58, 207, 0.22)',
  rose: 'rgba(209, 91, 91, 0.24)',
};

function asset(pathname) {
  return encodeURI(pathname);
}

function buildNav() {
  return `
    <header class="topbar">
      <div class="brand">PORTFOLIO</div>
      <nav class="nav" aria-label="Main navigation">
        ${sections.map((section) => `
          <button class="nav__item" type="button" data-nav-target="${section.id}">${section.label}</button>
        `).join('')}
      </nav>
      <div class="topbar__spacer"></div>
      <div class="topbar__badge"><span class="topbar__dot"></span> Internship-ready portfolio</div>
    </header>
  `;
}

function buildPills(items) {
  return items.map((item) => `<span class="pill">${item}</span>`).join('');
}

function buildCopy(page) {
  return `
    <div class="page__copy">
      <p class="page__eyebrow">${page.eyebrow}</p>
      <h2 class="page__title">${page.title}</h2>
      <p class="page__subtitle">${page.subtitle}</p>
      <div class="page__meta">${buildPills(page.bullets)}</div>
      <div class="page__body">
        ${page.body.map((paragraph) => `<p>${paragraph}</p>`).join('')}
      </div>
      <div class="page__actions">
        <a class="cta cta--primary" href="${page.cta.external ? page.cta.href : asset(page.cta.href)}" ${page.cta.external ? 'target="_blank" rel="noreferrer"' : ''}>
          <span class="cta__icon">▶</span>
          <span>${page.cta.label}</span>
        </a>
        <a class="cta cta--secondary" href="${asset(page.secondary.href)}">
          <span class="cta__icon">✓</span>
          <span>${page.secondary.label}</span>
        </a>
      </div>
    </div>
  `;
}

function buildPosterCard(card, index) {
  const classNames = ['poster'];
  if (card.tall) {
    classNames.push('poster--tall');
  }
  if (card.wide) {
    classNames.push('poster--wide');
  }

  return `
    <figure class="${classNames.join(' ')}" style="animation-delay: ${index * 120}ms">
      <img src="${asset(card.image)}" alt="${card.title}" loading="lazy" />
      <figcaption class="poster__meta">
        <span class="poster__title">${card.title}</span>
        <span class="poster__stats">${card.stats}</span>
      </figcaption>
    </figure>
  `;
}

function buildGridVisual(visual) {
  return `
    <div class="page__visual">
      <div class="poster-grid poster-grid--${visual.variant}">
        ${visual.cards.map((card, index) => buildPosterCard(card, index)).join('')}
      </div>
    </div>
  `;
}

function buildHeroVisual(visual) {
  const glow = palette[visual.tone] || 'rgba(226, 18, 33, 0.2)';
  return `
    <div class="page__visual hero-visual">
      <img src="${asset(visual.image)}" alt="${visual.title}" loading="eager" />
      <div class="hero-visual__overlay" style="box-shadow: inset 0 0 120px ${glow};"></div>
      <div class="hero-visual__copy">
        <div>
          <div class="hero-visual__eyebrow">${visual.eyebrow}</div>
          <h3 class="hero-visual__title">${visual.title}</h3>
          <p class="hero-visual__body">${visual.body}</p>
        </div>
        <div class="hero-visual__card">
          <strong>${visual.card}</strong>
        </div>
      </div>
    </div>
  `;
}

function buildPage(page, sectionIndex, pageIndex) {
  const id = page.id;
  const pageClass = ['page'];
  if (page.layout === 'reverse') {
    pageClass.push('page--reverse');
  }

  const visualMarkup = page.visual.type === 'grid' ? buildGridVisual(page.visual) : buildHeroVisual(page.visual);
  const firstElement = page.layout === 'reverse' ? visualMarkup : buildCopy(page);
  const secondElement = page.layout === 'reverse' ? buildCopy(page) : visualMarkup;

  return `
    <article class="${pageClass.join(' ')}" id="${id}" data-section-index="${sectionIndex}" data-page-index="${pageIndex}">
      <div class="page__inner">
        ${firstElement}
        ${secondElement}
      </div>
    </article>
  `;
}

function buildSection(section, sectionIndex) {
  if (section.empty) {
    return `
      <section class="section section--empty">
        <div class="page empty-home" id="home" data-section-index="${sectionIndex}"></div>
      </section>
    `;
  }

  return `
    <section class="section" id="${section.id}" data-section="${section.id}">
      ${section.pages.map((page, pageIndex) => buildPage(page, sectionIndex, pageIndex)).join('')}
    </section>
  `;
}

function buildLibrary() {
  const cards = [];
  sections.forEach((section) => {
    if (!section.pages) {
      return;
    }
    section.pages.forEach((page) => {
      cards.push({
        title: page.title,
        meta: section.label,
        href: page.cta.href,
        external: page.cta.external,
      });
    });
  });

  return `
    <footer class="library" id="library">
      <div class="library__inner">
        <h2 class="library__title">Highlighted Works List</h2>
        <p class="library__subtitle">Một danh sách gọn để bạn nhảy nhanh tới từng page hoặc mở trực tiếp link ngoài. Home vẫn để trống như bạn yêu cầu.</p>
        <div class="library__grid">
          ${cards.map((card) => `
            <a class="library-card" href="${card.external ? card.href : asset(card.href)}" ${card.external ? 'target="_blank" rel="noreferrer"' : ''}>
              <div>
                <div class="library-card__meta">${card.meta}</div>
                <h3 class="library-card__title">${card.title}</h3>
              </div>
              <span class="library-card__action">Open work</span>
            </a>
          `).join('')}
        </div>
      </div>
    </footer>
  `;
}

function renderApp() {
  const app = document.getElementById('app');
  if (!app) {
    return;
  }

  app.innerHTML = `
    <div class="shell">
      ${buildNav()}
      <main class="content">
        ${sections.map((section, sectionIndex) => buildSection(section, sectionIndex)).join('')}
        ${buildLibrary()}
      </main>
    </div>
  `;
}

function activateNav(sectionId) {
  document.querySelectorAll('.nav__item').forEach((item) => {
    item.classList.toggle('is-active', item.dataset.navTarget === sectionId);
  });
}

function observeSections() {
  const observed = document.querySelectorAll('.page');
  const observer = new IntersectionObserver((entries) => {
    const visibleEntries = entries.filter((entry) => entry.isIntersecting);
    if (!visibleEntries.length) {
      return;
    }

    visibleEntries.sort((left, right) => right.intersectionRatio - left.intersectionRatio);
    const sectionElement = visibleEntries[0].target.closest('.section[data-section]');
    const sectionId = sectionElement ? sectionElement.id : 'home';
    activateNav(sectionId);
  }, { root: null, threshold: 0.45 });

  observed.forEach((element) => observer.observe(element));
}

function observePages() {
  const pages = document.querySelectorAll('.page');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { root: null, threshold: 0.25 });

  pages.forEach((page) => observer.observe(page));
}

function bindNav() {
  document.querySelectorAll('[data-nav-target]').forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.dataset.navTarget;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

renderApp();
bindNav();
observeSections();
observePages();

activateNav('home');