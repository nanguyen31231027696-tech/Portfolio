const homeData = {
  eyebrow: 'About me',
  title: 'Nguyễn Thị Lê Na',
  subtitle: 'Final-year Marketing student, University of Economics Ho Chi Minh City',
  sections: [
    {
      title: 'EDUCATION',
      content: ['University of Economics Ho Chi Minh City, District 10, Ho Chi Minh City', 'Final year student of Marketing — GPA: 3.28/4.00'],
    },
    {
      title: 'SKILLS',
      content: [
        'Content: Develop Social Posts on Facebook, TikTok, Threads; writing long-form post on Website',
        'Images: Canva, Adobe Photoshop, Adobe Illustrator, Adobe Lightroom Classic, Figma',
        'Video: CapCut',
        'Digital Marketing: IMC Plan, Research & Analytics',
        'Office Skills: Microsoft Word, Microsoft Excel, Microsoft PowerPoint',
      ],
    },
    {
      title: 'HONORS AND AWARDS',
      content: ['UEH Young Researcher, Award C — 02/2025'],
    },
    {
      title: 'LANGUAGES',
      content: ['Vietnamese, Mother language', 'English, 7.0 IELTS'],
    },
  ],
  heroImage: '/IMG/PORT/HOME/HOME/lena-portrait.jpg',
  contact: {
    email: 'nguyenthilena.work@gmail.com',
    phone: '0976687237',
  },
};

const categories = [
  {
    id: 'academic',
    label: 'Academic Projects',
    description: 'University projects and course research presented as a clean gallery of work-in-progress and finished output.',
    items: [
      {
        id: 'xocoati',
        title: 'XOCOATI',
        subtitle: 'Concept development for a beverage brand experience.',
        image: 'https://drive.google.com/uc?export=view&id=1vpM0RbYojXPtmXGVEnA9C3u5mmi3INjc',
        link: 'https://drive.google.com/file/d/1-qgpBbzNSNZPhGAaEgNrBAjtD5Rgoik9/view?usp=drive_link',
        detail: {
          intro: 'A structured academic project about XOCOATI, designed to highlight brand positioning and visual storytelling.',
          bullets: ['Brand concept', 'Customer journey', 'Creative direction'],
          sections: [
            {
              title: 'Project overview',
              body: ['This project explores how XOCOATI can connect with a young audience through a playful visual language and experiences that feel premium yet accessible.'],
            },
            {
              title: 'Status',
              body: ['Content coming soon. The structure is ready for a full story and visual case once the final assets are added.'],
            },
          ],
          placeholder: true,
        },
      },
      {
        id: 'playah',
        title: 'PLAYAH',
        subtitle: 'Entertainment concept for campus activation.',
        image: 'https://drive.google.com/uc?export=view&id=1Jx3f5dhQTmRUgJp7_6CPw7TVSXCa4RTR',
        link: 'https://drive.google.com/file/d/16XVSSI32JhrHaqNadlp_1MWZslBwEr2g/view?usp=drive_link',
        detail: {
          intro: 'A creative project that explores how PLAYAH can become a memorable experience for student events and media campaigns.',
          bullets: ['Activation strategy', 'Campaign concept', 'Audience insight'],
          sections: [
            {
              title: 'Project structure',
              body: ['The idea is built around event-driven communication and a content system that speaks to university life.'],
            },
            {
              title: 'Status',
              body: ['Content coming soon. This item is ready for a full narrative once the final presentation deck is available.'],
            },
          ],
          placeholder: true,
        },
      },
      {
        id: 'haian-transport-and-stevedoring',
        title: 'HAIAN TRANSPORT AND STEVEDORING JOINT-STOCK COMPANY',
        subtitle: 'Corporate marketing and communication planning study.',
        image: 'https://drive.google.com/uc?export=view&id=1-wMMkmZX6Zhf4vZlE34-zrNiNUS-1q_l',
        link: 'https://drive.google.com/file/d/1l_7TC34RjaTWwjoccR_dARWoZOWJ04ny/view?usp=drive_link',
        detail: {
          intro: 'An academic review of corporate communication for a logistics and stevedoring business, designed to capture B2B positioning clearly.',
          bullets: ['Corporate storytelling', 'Service positioning', 'Stakeholder mapping'],
          sections: [
            {
              title: 'Research focus',
              body: ['This case studies how a logistics business can communicate reliability, speed, and care for customer operations.'],
            },
            {
              title: 'Status',
              body: ['Content coming soon. The page structure is ready to receive a finished case narrative.'],
            },
          ],
          placeholder: true,
        },
      },
      {
        id: 'toeic-buddies',
        title: 'TOEIC BUDDIES',
        subtitle: 'Learning community concept for TOEIC preparation.',
        image: 'https://drive.google.com/uc?export=view&id=1tGE7GgrG4grJNtk-pEOkUgC1AcFlqz7f',
        link: 'https://drive.google.com/file/d/1stN80gDZ_UQIDF4TzVio3UI9spjdYFw2/view?usp=drive_link',
        detail: {
          intro: 'TOEIC BUDDIES is an academic project that maps study support, digital engagement, and communication for a language learning community.',
          bullets: ['Community growth', 'Learning experience', 'Digital support'],
          sections: [
            {
              title: 'Project direction',
              body: ['This concept is framed around peer learning and accessible study systems.'],
            },
            {
              title: 'Status',
              body: ['Content coming soon. The layout remains stable while the narrative is completed.'],
            },
          ],
          placeholder: true,
        },
      },
      {
        id: 'wonderfarm',
        title: 'WONDERFARM',
        subtitle: 'Agri-tourism concept for a creative farm experience.',
        image: 'https://drive.google.com/uc?export=view&id=1qYic_42MLFHLQhZyLvzBJddRb6JKWmPW',
        link: 'https://drive.google.com/file/d/1cJ6iySqhuKLh_47KzLxUAhgOrgj5wiha/view?usp=drive_link',
        detail: {
          intro: 'Wonderfarm is a university project exploring brand, visitor experience, and storytelling for an agri-tourism destination.',
          bullets: ['Experience design', 'Brand story', 'Visitor journey'],
          sections: [
            {
              title: 'Concept insights',
              body: ['The approach combines educational moments with Instagram-friendly visual cues.'],
            },
            {
              title: 'Status',
              body: ['Content coming soon. Structure and placeholder sections are ready for later content.'],
            },
          ],
          placeholder: true,
        },
      },
      {
        id: 'cosy',
        title: 'COSY',
        subtitle: 'Lifestyle retail project for cozy brand appeal.',
        image: 'https://drive.google.com/uc?export=view&id=1gviSeSpmzr2XwkM-V1P-gscx2lHwarGi',
        link: 'https://drive.google.com/file/d/1mghhW9H0NeBdTrdts3TG_dMFX69ykLNo/view?usp=drive_link',
        detail: {
          intro: 'COSY is a creative study in brand tone, retail positioning, and visual comfort for modern shoppers.',
          bullets: ['Retail identity', 'Lifestyle positioning', 'Design approach'],
          sections: [
            {
              title: 'Creative idea',
              body: ['The project builds a warm, soft language for a brand designed to feel familiar and calm.'],
            },
            {
              title: 'Status',
              body: ['Content coming soon. This card has a stable layout ready for additional case details.'],
            },
          ],
          placeholder: true,
        },
      },
      {
        id: 'cong-ca-phe',
        title: 'CỘNG CÀ PHÊ',
        subtitle: 'Brand storytelling review for an iconic café chain.',
        image: 'https://drive.google.com/uc?export=view&id=1lDOJHmDQVMoy4diOF_LdM-Uf8BuKzc9B',
        link: 'https://drive.google.com/file/d/10gYmVQG7aki5fhlyLgXnkpqCz3vqmfto/view?usp=drive_link',
        detail: {
          intro: 'A communication study that looks at how CỘNG CÀ PHÊ can keep its story strong in modern marketing channels.',
          bullets: ['Heritage story', 'Cultural tone', 'Visual narrative'],
          sections: [
            {
              title: 'Analysis focus',
              body: ['The study is designed to preserve local identity while updating campaign language for new audiences.'],
            },
            {
              title: 'Status',
              body: ['Content coming soon. A clear placeholder structure is in place for later updates.'],
            },
          ],
          placeholder: true,
        },
      },
    ],
  },
  {
    id: 'experience',
    label: 'Professional Experience',
    description: 'Two structured professional pathways: S Communications and Đội CTXH, each with clear role-driven detail.',
    items: [
      {
        id: 'scommunications',
        title: 'SCOMMUNICATIONS',
        subtitle: 'UEHenter communications team.',
        roles: [
          {
            id: 'section-member',
            title: 'Section Member',
            bullets: ['Social media content', 'Creative brief writing', 'Campaign execution'],
            sections: [
              {
                title: 'What I contributed',
                body: ['I am responsible for creating content and writing design briefs for posts on the UEHenter fanpage, the official fanpage of our team.', 'The content on this page is diverse and organized into three main sections: Entertainment (featuring fun and trending topics), Wazzup (providing fast and hot news updates), The S Magazine (offering deep and thoughtful insights). Moving forward, the content will follow higher standards and align more closely with the current university curriculum.', 'The design for each post must be suitable, accurate, and non-repetitive, ensuring visual consistency while maintaining creativity and freshness across the page.'],
              },
              {
                title: 'Outcome',
                body: ['The work supported stronger consistency and more engaging content for the student audience.'],
                images: [
                  { src: '/Section member/1.jpg', stats: '342 reacts, 90 comments, 22 shares' },
                  { src: '/Section member/2.jpg', stats: '153 reacts, 11 comments, 24 shares' },
                  { src: '/Section member/3.png', stats: '1.1K reacts, 85 comments, 138 shares' },
                  { src: '/Section member/4.jpg', stats: '231 reacts, 55 comments, 51 shares' },
                  { src: '/Section member/5.jpg', stats: '185 reacts, 43 comments, 16 shares' },
                  { src: '/Section member/6.jpg', stats: '113 reacts, 20 comments, 7 shares' },
                  { src: '/Section member/7.jpg', stats: '2.8K reacts, 2.6K comments, 399 shares' },
                  { src: '/Section member/8.jpg', stats: '194 reacts, 74 comments, 41 shares' },
                  { src: '/Section member/9.jpg', stats: '484 reacts, 61 comments, 28 shares' },
                ],
              },
            ],
            external: {
              label: 'View a highlight post',
              href: 'https://www.facebook.com/UEHenter/posts/pfbid02ZMFyietRug19A5jVTmka3zUWifHkNp48jus4zKvPrFyLuhn2qaVBZj1r23PDVaqPl?rdid=2iMoWquKev19uuH7',
            },
          },
          {
            id: 'section-leader',
            title: 'Section Leader',
            bullets: ['Team leadership', 'Creative direction', 'Quality review'],
            sections: [
              {
                title: 'What I led',
                body: ['As a section leader, I guided the members by setting clear content directions, suggesting design approaches, providing essential background information and giving constructive feedback throughout the process.', 'I was also responsible for managing timelines and ensuring deadlines were met.'],
              },
              {
                title: 'Outcome',
                body: ['The team produced stronger final assets and improved clarity in our communication work.'],
                images: [
                  { src: '/Section Leader/1.jpg', stats: '105 reacts, 41 comments, 18 shares' },
                  { src: '/Section Leader/2.jpg', stats: '223 reacts, 52 comments, 22 shares' },
                  { src: '/Section Leader/3.jpg', stats: '141 reacts, 46 comments, 7 shares' },
                  { src: '/Section Leader/4.jpg', stats: '83 reacts, 42 comments, 14 shares' },
                  { src: '/Section Leader/5.jpg', stats: '202 reacts, 56 comments, 29 shares' },
                  { src: '/Section Leader/6.jpg', stats: '152 reacts, 43 comments, 15 shares' },
                ],
                columns: 2,
              },
            ],
            external: {
              label: 'See leadership work',
              href: 'https://www.facebook.com/UEHenter/posts/pfbid02ZMFyietRug19A5jVTmka3zUWifHkNp48jus4zKvPrFyLuhn2qaVBZj1r23PDVaqPl?rdid=2iMoWquKev19uuH7',
            },
          },
        ],
      },
      {
        id: 'doi',
        title: 'ĐỘI CTXH',
        subtitle: 'Communication team for volunteer-driven community projects.',
        images: [
          { src: '/Me/7.jpg', stats: 'Featured work from the team' },
        ],
        roles: [
          {
            id: 'communication-member',
            title: 'Communication Member',
            bullets: ['Event coverage', 'Storytelling', 'Tone consistency'],
            sections: [
              {
                title: 'What I contributed',
                body: ['I mainly contributed to content ideation and execution across social media platforms. I collaborated with the team to develop engaging captions, coordinate posting schedules and maintain a consistent tone of voice aligned with the project’s values.', 'Over time, my role evolved to include photography, a skill I was eager to develop. I began documenting events and daily moments on-site, gradually learning how to frame compelling shots that conveyed both atmosphere and emotion. This hands-on experience deepened my appreciation for visual storytelling and enhanced the quality of the content we produced as a team.'],
              },
            ],
            external: {
              label: 'See campaign recap',
              href: 'https://www.facebook.com/congtacxahoi/posts/pfbid02uXtAsXArnAb5NJ5tDa4Sa4BAWg1xuMRhkxXZY8u35bTvL8ZZ74draabUFsJcDxvol?rdid=rpmeEjEzxcJMM4H8',
            },
          },
          {
            id: 'communication-leader',
            title: 'Communication Leader',
            bullets: ['Team mentoring', 'Message strategy', 'Campaign oversight'],
            sections: [
              {
                title: 'What I led',
                body: ['I was responsible for setting content direction tailored to each project’s theme. I guided my teammates in both content creation and design orientation, checked deadlines, and provided support across various communication-related tasks.', 'Since this was a volunteer setting, my role also extended beyond digital content. I took part in producing offline materials such as posters, standees, and event backdrops, helping ensure consistent branding and visual identity throughout.'],
              },
              {
                title: '',
                body: [],
                images: [
                  { src: '/ĐỘI/1.jpg', stats: '1 posts, 213 reacts, 9 comments, 30 shares' },
                  { src: '/ĐỘI/2.jpg', stats: '6 posts, 1053 reacts, 446 comments, 320 shares' },
                  { src: '/ĐỘI/3.jpg', stats: '6 posts, 713 reacts, 141 comments, 85 shares' },
                  { src: '/ĐỘI/4.jpg', stats: '5 posts, 476 reacts, 14 comments, 57 shares' },
                  { src: '/ĐỘI/5.jpg', stats: '4 posts, 5,4K reacts, 5.3K comments, 4.9K shares' },
                  { src: '/ĐỘI/6.jpg', stats: '4 posts, 639 reacts, 37 comments, 24 shares' },
                ],
                columns: 3,
              },
            ],
            external: {
              label: 'See leadership case',
              href: 'https://www.facebook.com/congtacxahoi/posts/pfbid02iYrryMoTbwwVrbEurvs2dHRPy1qABCchfoN92uJYQd9D5BaREUHQ2ZM8fNsnbXF1l?rdid=7vVpQV6TEy5BLjwh#',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'cases',
    label: 'Marketing Cases Competition',
    description: 'Competitive marketing case studies shaped around audience insights, brand strategy and communication design.',
    items: [
      {
        id: 'co-cay-hoa-la',
        title: 'CỎ CÂY HOA LÁ',
        subtitle: 'Digital Creatory 2025',
        link: 'https://drive.google.com/file/d/18KV7aMBHtslYgFtHag0U7APwopb_rhvY/view?usp=drive_link',
        detail: {
          intro: 'A sustainable beauty case that positions reuse as a premium, modern choice for young consumers.',
          bullets: ['Sustainability', 'Brand positioning', 'Experience design'],
          sections: [
            {
              title: 'Core idea',
              body: ['The case uses emotional storytelling and product design to make refill and reuse feel desirable.'],
            },
            {
              title: 'Why it matters',
              body: ['The communication direction balances environmental values with a bold, contemporary lifestyle tone.'],
            },
          ],
          external: {
            label: 'Open the case study',
            href: 'https://drive.google.com/file/d/1_jlOXBUYAnl7HaTWW2jE2kkhOlZcL8ea/view',
          },
        },
      },
      {
        id: 'moovtek',
        title: 'MOOVTEK',
        subtitle: 'Marketing Catcher 2025',
        link: 'https://drive.google.com/file/d/16NiWg0nkkV8ayK34kEk1bzl2D2PMPkVr/view?usp=drive_link',
        detail: {
          intro: 'A ride-booking campaign that focuses on personality matching and trust for urban users.',
          bullets: ['Customer trust', 'Experience flow', 'Visual tone'],
          sections: [
            {
              title: 'Core idea',
              body: ['The concept frames the app as a smarter, friendlier choice for riders who want a smooth journey.'],
            },
            {
              title: 'Why it matters',
              body: ['The campaign balances functional clarity with a warm, energetic brand voice.'],
            },
          ],
          external: {
            label: 'Open the case study',
            href: 'https://drive.google.com/file/d/1PX9GleG0b1KOG2nD-dyDI06YP23ACxgz/view',
          },
        },
      },
      {
        id: 'cetaphil',
        title: 'CETAPHIL',
        subtitle: 'Marketing Arena 2025',
        link: 'https://drive.google.com/file/d/1y-Y1p8iM7uEwWTvC0h4_nqJ8Tc7aVvKj/view?usp=drive_link',
        detail: {
          intro: 'A skincare strategy for young women that balances simplicity, trust, and clear product benefits.',
          bullets: ['Product trust', 'Minimal design', 'Audience insight'],
          sections: [
            {
              title: 'Core idea',
              body: ['The case uses calm, clinical visuals to support a message of confidence and gentle care.'],
            },
            {
              title: 'Why it matters',
              body: ['The direction makes the product feel safe and relatable for the target audience.'],
            },
          ],
          external: {
            label: 'Open the case study',
            href: 'https://drive.google.com/file/d/10gVDJNMc0MYoHV2eORQfvDS6ILRJsJ9z/view',
          },
        },
      },
      {
        id: 'oliv',
        title: 'ÔLIV',
        subtitle: 'CMO Think & Action 2025',
        link: 'https://drive.google.com/file/d/1ay9rNs7P8Dzm33MsvZzDRZxCJrundh14/view?usp=drive_link',
        detail: {
          intro: 'A lifestyle-driven hair-care case that connects self-expression with strong brand energy.',
          bullets: ['Lifestyle positioning', 'Engagement strategy', 'Visual identity'],
          sections: [
            {
              title: 'Core idea',
              body: ['The case positions ÔLIV as a bold, confident brand for modern hair-care shoppers.'],
            },
            {
              title: 'Why it matters',
              body: ['The campaign brings together identity, ease of use, and vibrant communication.'],
            },
          ],
          external: {
            label: 'Open the case study',
            href: 'https://drive.google.com/file/d/19TSiq-zJwpD8pi6ZcXRAB-2-IPvW-00Q/view',
          },
        },
      },
    ],
  },
];

function asset(pathname) {
  return encodeURI(pathname);
}

function getRoute() {
  const hash = window.location.hash.slice(1);
  const parts = hash.split('/').filter(Boolean);
  return {
    category: parts[0] || 'home',
    item: parts[1] || null,
    subItem: parts[2] || null,
  };
}

function findCategory(categoryId) {
  return categories.find((category) => category.id === categoryId);
}

function findItem(category, itemId) {
  return category?.items.find((item) => item.id === itemId);
}

function findRole(item, roleId) {
  return item?.roles?.find((role) => role.id === roleId);
}

function pushRoute(route) {
  const hash = ['#', route.category, route.item, route.subItem].filter(Boolean).join('/');
  if (window.location.hash === hash) {
    renderRoute();
    return;
  }
  history.pushState(null, '', hash);
  renderRoute();
}

function buildBreadcrumb(route) {
  const category = findCategory(route.category);
  const crumbs = ['<button class="button button--ghost breadcrumb__link" data-route="#home">Home</button>'];

  if (route.category !== 'home' && category) {
    crumbs.push('<span class="breadcrumb__sep">/</span>');
    crumbs.push(`<button class="button button--ghost breadcrumb__link" data-route="#${category.id}">${category.label}</button>`);
  }

  if (route.item) {
    const item = findItem(category, route.item);
    if (item) {
      crumbs.push('<span class="breadcrumb__sep">/</span>');
      crumbs.push(`<button class="button button--ghost breadcrumb__link" data-route="#${category.id}/${item.id}">${item.title}</button>`);
    }
  }

  if (route.subItem) {
    const item = findItem(category, route.item);
    const role = findRole(item, route.subItem);
    if (role) {
      crumbs.push('<span class="breadcrumb__sep">/</span>');
      crumbs.push(`<span>${role.title}</span>`);
    }
  }

  return `<div class="breadcrumb">${crumbs.join('')}</div>`;
}

function buildTopbar(route) {
  return `
    <header class="topbar">
      <div class="brand">PORTFOLIO</div>
      ${route.category === 'home' ? '' : buildBreadcrumb(route)}
    </header>
  `;
}

function buildPills(items) {
  return items.map((item) => `<span class="pill">${item}</span>`).join('');
}

function buildCategoryCard(category) {
  return `
    <button class="nav-card nav-card--home" type="button" data-route="#${category.id}">
      <div>
        <p class="eyebrow">Category</p>
        <h2 class="nav-card__title">${category.label}</h2>
        <p class="nav-card__subtitle">${category.description}</p>
      </div>
      <span class="nav-card__meta">Explore ${category.items.length} ${category.items.length > 1 ? 'items' : 'item'}</span>
    </button>
  `;
}

function buildItemCard(item, categoryId, extraLabel = '') {
  const subtitle = item.subtitle || item.intro || '';
  const isExternalLink = Boolean(item.link);
  const tag = isExternalLink ? 'a' : 'button';
  const href = isExternalLink ? item.link : `#${categoryId}/${item.id}`;
  const target = isExternalLink ? ' target="_blank" rel="noreferrer"' : '';
  const cardClasses = ['nav-card'];
  if (item.link || categoryId === 'experience' || extraLabel === 'Role') {
    cardClasses.push('nav-card--project');
  }
  const style = item.image ? `style="background-image: linear-gradient(180deg, rgba(0,0,0,0.24), rgba(0,0,0,0.54)), url('${asset(item.image)}')"` : '';

  return `
    <${tag} class="${cardClasses.join(' ')}" ${isExternalLink ? `href="${href}"${target}` : `type="button" data-route="${href}"`} ${style}>
      <div>
        <p class="eyebrow">${extraLabel}</p>
        <h3 class="nav-card__title">${item.title}</h3>
        <p class="nav-card__subtitle">${subtitle}</p>
      </div>
      <span class="nav-card__meta">${item.roles ? `${item.roles.length} role${item.roles.length > 1 ? 's' : ''}` : (item.link ? 'Open project' : 'Open details')}</span>
    </${tag}>
  `;
}

function buildDetailPage(title, subtitle, detail, backRoute) {
  const imagesSection = detail.sections.find(s => s.images);
  return `
    <section class="content-block detail-view">
      <div class="detail-heading">
        <p class="eyebrow">${subtitle}</p>
        <h1>${title}</h1>
        <p>${detail.intro}</p>
        <div class="detail-badges">${detail.bullets.map((badge) => `<span>${badge}</span>`).join('')}</div>
      </div>
      ${detail.sections
        .filter((section) => !section.images)
        .map(
          (section) => `
          <div class="detail-section">
            ${section.title ? `<h4>${section.title}</h4>` : ''}
            ${section.body?.length ? section.body.map((paragraph) => `<p>${paragraph}</p>`).join('') : ''}
          </div>
        `,
        )
        .join('')}
      ${imagesSection ? `
        <div class="detail-section">
          <h4>Post Performance</h4>
          <div class="image-grid ${imagesSection.columns === 2 ? 'image-grid--two' : ''}">
            ${imagesSection.images.map((img) => `
              <div class="image-item">
                <img src="${asset(img.src)}" alt="Post image">
                <p>${img.stats}</p>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${detail.placeholder ? '<div class="placeholder-note">Content coming soon. This layout is ready for the full case once the final copy and visuals are available.</div>' : ''}
      ${detail.external ? `<a class="button button--primary" href="${detail.external.href}" target="_blank" rel="noreferrer">${detail.external.label}</a>` : ''}
      <button class="button button--ghost" type="button" data-route="${backRoute}">Back</button>
    </section>
  `;
}

function renderHomeView() {
  return `
    <section class="home-view page-section">
      <div class="hero-card">
        <div class="hero-copy">
          <p class="eyebrow">${homeData.eyebrow}</p>
          <h1 class="hero-title">${homeData.title}</h1>
          <p class="hero-subtitle">${homeData.subtitle}</p>
          <div class="home-info">
            ${homeData.sections
              .map(
                (section) => `
              <div class="info-section">
                <h4>${section.title}</h4>
                ${section.content.map((line) => `<p>${line}</p>`).join('')}
              </div>
            `,
              )
              .join('')}
          </div>
        </div>
        <div class="hero-image">
          <img src="${homeData.heroImage}" alt="${homeData.title}" />
        </div>
      </div>
      <div class="explore-section">
        <div class="explore-header">
          <h2>Explore my work</h2>
        </div>
        <div class="action-grid">
          ${categories.map(buildCategoryCard).join('')}
        </div>
      </div>
      <div class="contact-card">
        <p class="contact-label">Contact</p>
        <p class="contact-email"><a href="mailto:${homeData.contact.email}">${homeData.contact.email}</a></p>
        <p class="contact-phone"><a href="tel:${homeData.contact.phone}">${homeData.contact.phone}</a></p>
      </div>
    </section>
  `;
}

function renderCategoryView(category) {
  const categoryTitle = category.id === 'academic' || category.id === 'cases' || category.id === 'experience' ? `<h1>${category.label}</h1>` : `<h1>${category.description}</h1>`;
  const categoryCopy = category.id === 'academic' || category.id === 'cases' || category.id === 'experience' ? '' : '<p class=\"section-copy\">Select a card below to open the next layer of content.</p>';
  return `
    <section class="page-section content-block">
      <div class="section-headline">
        <p class="eyebrow">${category.label}</p>
        ${categoryTitle}
        ${categoryCopy}
      </div>
      <div class="action-grid">
        ${category.items.map((item) => buildItemCard(item, category.id)).join('')}
      </div>
    </section>
  `;
}

function renderScommunicationsView(category, item) {
  return `
    <section class="page-section content-block">
      <div class="section-headline">
        <p class="eyebrow">${category.label}</p>
        <h1>${item.title}</h1>
        <p class="section-copy">${item.subtitle}</p>
      </div>
      <div class="expanded-role-grid">
        ${item.roles
          .map(
            (role) => `
            <section class="detail-view expanded-role">
              <div class="detail-heading">
                <p class="eyebrow">${item.title}</p>
                <h1>${role.title}</h1>
                <div class="detail-badges">${role.bullets.map((badge) => `<span>${badge}</span>`).join('')}</div>
              </div>
              ${role.sections
                .filter((section) => section.title !== 'Outcome')
                .map(
                  (section) => `
                    <div class="detail-section">
                      <h4>${section.title}</h4>
                      ${section.body.map((paragraph) => `<p>${paragraph}</p>`).join('')}
                    </div>
                  `,
                )
                .join('')}
              ${role.sections.find((section) => section.images) ? `
                <div class="detail-section">
                  <h4>Post Performance</h4>
                  <div class="image-grid ${role.sections.find((section) => section.images).columns === 2 ? 'image-grid--two' : ''}">
                    ${role.sections
                      .find((section) => section.images)
                      .images.map(
                        (img) => `
                          <div class="image-item">
                            <img src="${asset(img.src)}" alt="Post image">
                            <p>${img.stats}</p>
                          </div>
                        `,
                      )
                      .join('')}
                  </div>
                </div>
              ` : ''}
            </section>
          `,
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderDoiView(category, item) {
  const firstRole = item.roles[0];
  const remainingRoles = item.roles.slice(1);
  
  return `
    <section class="page-section content-block">
      <div class="section-headline">
        <p class="eyebrow">${category.label}</p>
        <h1>${item.title}</h1>
        <p class="section-copy">${item.subtitle}</p>
      </div>
      
      <div class="split-layout">
        <div class="split-left">
          <section class="detail-view expanded-role">
            <div class="detail-heading">
              <p class="eyebrow">${item.title}</p>
              <h1>${firstRole.title}</h1>
              <div class="detail-badges">${firstRole.bullets.map((badge) => `<span>${badge}</span>`).join('')}</div>
            </div>
            ${firstRole.sections
              .map(
                (section) => `
                  <div class="detail-section">
                    <h4>${section.title}</h4>
                    ${section.body.map((paragraph) => `<p>${paragraph}</p>`).join('')}
                  </div>
                `,
              )
              .join('')}
          </section>
        </div>
        <aside class="split-right">
          <div class="image-sidebar">
            ${item.images
              .map(
                (img) => `
                  <div class="image-card">
                    <img src="${asset(img.src)}" alt="Đội CTXH image" />
                  </div>
                `,
              )
              .join('')}
          </div>
        </aside>
      </div>
      
      <div class="full-width-section">
        ${remainingRoles
          .map(
            (role) => `
              <section class="detail-view expanded-role">
                <div class="detail-heading">
                  <p class="eyebrow">${item.title}</p>
                  <h1>${role.title}</h1>
                  <div class="detail-badges">${role.bullets.map((badge) => `<span>${badge}</span>`).join('')}</div>
                </div>
                ${role.sections
                  .filter((section) => section.title || (section.body && section.body.length > 0))
                  .map(
                    (section) => `
                      <div class="detail-section">
                        ${section.title ? `<h4>${section.title}</h4>` : ''}
                        ${section.body.map((paragraph) => `<p>${paragraph}</p>`).join('')}
                      </div>
                    `,
                  )
                  .join('')}
                ${role.sections.find((section) => section.images) ? `
                  <div class="detail-section">
                    <h4>Campaign Performance</h4>
                    <div class="image-grid ${role.sections.find((section) => section.images).columns === 2 ? 'image-grid--two' : ''}">
                      ${role.sections
                        .find((section) => section.images)
                        .images.map(
                          (img) => `
                            <div class="image-item">
                              <img src="${asset(img.src)}" alt="Post image">
                              <p>${img.stats}</p>
                            </div>
                          `,
                        )
                        .join('')}
                    </div>
                  </div>
                ` : ''}
              </section>
            `,
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderOrganizationView(category, item) {
  return `
    <section class="page-section content-block">
      <div class="section-headline">
        <p class="eyebrow">${category.label}</p>
        <h1>${item.title}</h1>
        <p class="section-copy">${item.subtitle}</p>
      </div>
      <div class="action-grid">
        ${item.roles.map((role) => buildItemCard(role, `${category.id}/${item.id}`, 'Role')).join('')}
      </div>
    </section>
  `;
}

function renderRoute() {
  const route = getRoute();
  const category = findCategory(route.category);
  let mainContent = '';

  if (route.category === 'home' || !category) {
    mainContent = renderHomeView();
  } else if (route.category === 'experience' && route.item && !route.subItem) {
    const item = findItem(category, route.item);
    if (item) {
      mainContent = item.id === 'scommunications' ? renderScommunicationsView(category, item) : item.id === 'doi' ? renderDoiView(category, item) : renderOrganizationView(category, item);
    } else {
      mainContent = renderCategoryView(category);
    }
  } else if (route.category === 'experience' && route.item && route.subItem) {
    const item = findItem(category, route.item);
    const role = findRole(item, route.subItem);
    if (item && role) {
      mainContent = buildDetailPage(role.title, item.title, role, `#${category.id}/${item.id}`);
    } else {
      mainContent = renderCategoryView(category);
    }
  } else if (route.category && route.item) {
    const item = findItem(category, route.item);
    if (item) {
      mainContent = buildDetailPage(item.title, category.label, item.detail || item, `#${category.id}`);
    } else {
      mainContent = renderCategoryView(category);
    }
  } else {
    mainContent = renderCategoryView(category);
  }

  document.getElementById('app').innerHTML = `
    <div class="shell">
      ${buildTopbar(route)}
      <main class="content">
        ${mainContent}
      </main>
    </div>
  `;
}

function handleNavigation(event) {
  const button = event.target.closest('[data-route]');
  if (!button) {
    return;
  }

  event.preventDefault();
  const route = button.dataset.route;
  pushRoute({ category: route.replace(/^#/, '').split('/')[0] || 'home', item: route.replace(/^#/, '').split('/')[1] || null, subItem: route.replace(/^#/, '').split('/')[2] || null });
}

window.addEventListener('popstate', renderRoute);
window.addEventListener('click', handleNavigation);
renderRoute();
