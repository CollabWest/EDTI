(function () {
  // Public-facing fields from AI Classroom Stories → Get Involved — Competitions.
  // Date-sensitive statuses are omitted; readers check the organizer for the current cycle.
  const opportunities = [
  {
    "name": "Presidential SI Challenge (formerly Presidential AI Challenge)",
    "kind": "Competition",
    "region": "United States / eligible US overseas schools",
    "eligibility": "K–12 teams and educator teams; supervising adult",
    "description": "Develop or propose AI-based solutions to school/community problems",
    "url": "https://www.si.gov/initiatives/presidential-challenge",
    "types": [
      "competition"
    ],
    "aliases": [
      "U.S. Presidential AI Challenge",
      "US Presidential AI Challenge 2026"
    ]
  },
  {
    "name": "Samsung Solve for Tomorrow (US)",
    "kind": "Competition",
    "region": "United States",
    "eligibility": "Public school students grades 6–12; teacher submits",
    "description": "Community problems solved with STEM; 2026–27 adds AI Impact Award",
    "url": "https://solve.mit.edu/samsungsolvefortomorrow",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "USA–North America AI Olympiad",
    "kind": "Competition",
    "region": "US / Canada (qualified eligibility)",
    "eligibility": "Middle/high-school students under 20; not full-time university",
    "description": "Competitive AI knowledge, coding, ML and mathematical problem-solving",
    "url": "https://www.usaaio.org/usa-na-aio/2027",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "USA Junior AI Olympiad",
    "kind": "Competition",
    "region": "USAAIO eligibility — verify geography",
    "eligibility": "Grade 8 or below; under age 16 as of Aug 30, 2027",
    "description": "Introductory AI olympiad for younger learners",
    "url": "https://www.usaaio.org/usa-j-aio-2027",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "International Olympiad in Artificial Intelligence (IOAI)",
    "kind": "Competition",
    "region": "Global; national qualification",
    "eligibility": "High-school students selected through accredited national process",
    "description": "International AI theory and applied problem solving",
    "url": "https://ioai-official.org/",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "Technovation Challenge / Technovation Girls",
    "kind": "Competition + mentorship",
    "region": "Global",
    "eligibility": "Ages 8–18; check eligibility for the specific track.",
    "description": "Build technology/AI app to solve a community issue, develop business plan and pitch",
    "url": "https://my.technovation.org/register",
    "types": [
      "competition",
      "showcase"
    ],
    "aliases": [
      "Technovation Challenge 2026",
      "Technovation Challenge"
    ],
    "linkText": "Student registration"
  },
  {
    "name": "Estonia ProgeTiiger / Engineering Academy AI Ideas Contest",
    "kind": "Competition",
    "region": "Estonia",
    "eligibility": "Grades 1–12 including vocational students; teams 2–5 with teacher",
    "description": "Propose smart-city AI idea; poster, presentation, video or simple prototype acceptable",
    "url": "https://www.harno.ee/uudised/harno-kutsub-opilasi-osalema-ai-ideekonkursil-kus-mure-naed-laita-seal-tule-ja-ai-ta",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "North Carolina AI Solve-a-Thon",
    "kind": "Competition",
    "region": "North Carolina, USA",
    "eligibility": "Student teams with adult coach; check grade eligibility for next edition",
    "description": "Find local community issue, create AI-assisted solution and pitch",
    "url": "https://docs.google.com/document/d/1gZTYCTSgv1-btn8Woofz_KxaHr5Px38ag3pmgboFCJM/edit?usp=sharing",
    "types": [
      "competition"
    ],
    "aliases": [
      "NC AI Solve-A-Thon"
    ],
    "linkText": "Program details"
  },
  {
    "name": "Intel AI Global Impact Festival",
    "kind": "Festival / student awards",
    "region": "Global participating regions",
    "eligibility": "Students, educators and AI-skilling partners",
    "description": "Showcase AI-for-good inventions and student innovation",
    "url": "https://www.intel.com/content/www/us/en/corporate/artificial-intelligence/impact-festival.html",
    "types": [
      "showcase"
    ],
    "aliases": []
  },
  {
    "name": "ITU Robotics for Good Youth Challenge",
    "kind": "Competition",
    "region": "Global, where local chapters operate",
    "eligibility": "Youth teams by local chapter rules",
    "description": "Robotics and AI addressing humanitarian problems; 2026–27 focus on health emergencies",
    "url": "https://aiforgood.itu.int/robotics-for-good-youth-challenge/",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "International AI Startup Challenge",
    "kind": "Competition",
    "region": "Global online",
    "eligibility": "Students ages 13–18",
    "description": "Build an AI startup and pitch after seven-week build sprint",
    "url": "https://www.joiniasc.org/",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "Samsung Solve for Tomorrow (UK)",
    "kind": "Competition",
    "region": "United Kingdom",
    "eligibility": "11–18 and further education students; teacher or tutor submits",
    "description": "Develop tech-for-good concept then prototype and pitch",
    "url": "https://solvefortomorrowuk.com/students/",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "World Artificial Intelligence Competition for Youth (WAICY)",
    "kind": "Competition — art / video / AI projects",
    "region": "Global",
    "eligibility": "Ages 6–18",
    "description": "Submit AI projects, original AI-generated art or videos",
    "url": "https://www.waicy.org/",
    "types": [
      "competition"
    ],
    "aliases": [
      "WAICY 2025",
      "WAICY Europe 2025"
    ]
  },
  {
    "name": "Visionary Voices Global AI Creativity Competition",
    "kind": "Competition — image / video",
    "region": "Global",
    "eligibility": "Ages 14–18",
    "description": "Make original images or videos using AI across fashion, product, motion, robotics and still imagery",
    "url": "https://visionaryvoices.ai/",
    "types": [
      "competition"
    ],
    "aliases": []
  },
  {
    "name": "AIYES Student AI Competition",
    "kind": "Competition — generative video and applications",
    "region": "Global",
    "eligibility": "Elementary through high school",
    "description": "Create original 3–5 minute AI videos with process documentation, or enter other technical tracks",
    "url": "https://www.ai-yes.org/upcoming-competition",
    "types": [
      "competition"
    ],
    "aliases": [
      "AIYES 2026"
    ]
  },
  {
    "name": "Global Youth AI Ethics Competition",
    "kind": "Competition — creative expression",
    "region": "Global",
    "eligibility": "Grades 5–12",
    "description": "Use art, video and short essays to explore ethical questions about AI",
    "url": "https://ethicwiseai.org/competition",
    "types": [
      "competition"
    ],
    "aliases": [
      "Global Youth AI Ethics Competition 2026"
    ]
  }
];
  function render() {
    const grid = document.querySelector('[data-competition-grid]');
    if (!grid) return;
    const projects = Array.isArray(window.STG_PROJECTS) ? window.STG_PROJECTS : [];
    const make = (tag, value, className) => {
      const el = document.createElement(tag);
      if (className) el.className = className;
      if (value) el.textContent = value;
      return el;
    };
    const count = document.querySelector('[data-competition-count]');
    if (count) {
      count.textContent = String(opportunities.length);
      if (count.nextElementSibling) count.nextElementSibling.textContent = 'student AI opportunities to explore';
    }
    const cards = opportunities.map(item => {
      const card = make('article', null, 'competition-card');
      card.append(make('p', item.kind, 'competition-card-type'), make('h3', item.name), make('p', item.description));
      for (const [label, value] of [['Where', item.region], ['Who', item.eligibility]]) {
        const line = make('p');
        line.append(make('strong', label + ': '), document.createTextNode(value));
        card.append(line);
      }
      const matched = [...new Set(projects.filter(p => p.name && item.aliases.includes(p.competition)).map(p => p.name))];
      if (matched.length) {
        const examples = make('div', null, 'competition-card-projects');
        examples.setAttribute('aria-label', 'Example projects');
        matched.slice(0, 4).forEach(name => examples.append(make('span', name, 'competition-project')));
        card.append(examples, make('p', matched.length + (matched.length === 1 ? ' project' : ' projects') + ' in our research', 'competition-card-count'));
      }
      if (/^https:\/\/[^\s]+$/i.test(item.url)) {
        const label = item.linkText || 'Organizer site';
        const link = make('a', label + ' ↗', 'competition-project');
        link.href = item.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', item.name + ': ' + label + ' (opens in a new tab)');
        const links = make('div', null, 'competition-card-projects');
        links.append(link);
        card.append(links);
      }
      return { card, types: item.types };
    });
    grid.replaceChildren(...cards.map(item => item.card));
    const buttons = [...document.querySelectorAll('.competition-filters button')];
    const filter = button => {
      for (const b of buttons) {
        b.classList.toggle('is-active', b === button);
        b.setAttribute('aria-pressed', String(b === button));
      }
      const selected = button.dataset.filter;
      for (const item of cards) item.card.hidden = selected !== 'all' && !item.types.includes(selected);
    };
    for (const button of buttons) button.addEventListener('click', () => filter(button));
    if (buttons.length) filter(buttons.find(b => b.dataset.filter === 'all') || buttons[0]);
  }
  render();
})();
