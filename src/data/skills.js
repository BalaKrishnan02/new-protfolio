// Verified 8-category engineering matrix aligned strictly with Balakrishnan S.'s
// ATS resume, GitHub repositories (github.com/BalaKrishnan02), and portfolio work.
// No synthetic percentages or fabricated proficiency scores are shown.

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    code: '01 / UI SYSTEMS',
    accent: 'lime',
    icon: 'Layout',
    summary:
      'Responsive, glassmorphic, and accessible user interfaces developed across internship and full-stack academic projects.',
    items: [
      {
        name: 'React & Vite',
        description: 'Component-based SPAs including Acadex SIS, TrackNet, and RCM Insight.',
        icon: 'Atom',
      },
      {
        name: 'HTML5 & CSS3',
        description: 'Semantic layouts, responsive grid/flexbox systems, and custom styling.',
        icon: 'Code2',
      },
      {
        name: 'Tailwind CSS',
        description: 'Utility-first dark interfaces, design tokens, and mobile responsiveness.',
        icon: 'Palette',
      },
      {
        name: 'Framer Motion',
        description: 'Interactive animations, spring transitions, and 3D carousel choreography.',
        icon: 'Sparkles',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    code: '02 / SERVER LOGIC',
    accent: 'cyan',
    icon: 'Server',
    summary:
      'Server-side application development using Java Spring Boot, Node.js/Express, and Python FastAPI.',
    items: [
      {
        name: 'Java & Spring Boot',
        description: 'Full-stack backend APIs, Spring Data JPA, and service modeling.',
        icon: 'Cpu',
      },
      {
        name: 'Node.js & Express',
        description: 'REST routes, CRUD endpoints, and MongoDB-backed web portals.',
        icon: 'Webhook',
      },
      {
        name: 'FastAPI (Python)',
        description: 'Lightweight Python backend services supporting ML and analytics flows.',
        icon: 'ShieldCheck',
      },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    code: '03 / CORE SYNTAX',
    accent: 'lime',
    icon: 'Terminal',
    summary:
      'Core programming, querying, and scripting languages verified across resume coursework and repositories.',
    items: [
      {
        name: 'Java',
        description: 'Object-oriented backend development, TNSIF Java backend tracks, and Spring Boot.',
        icon: 'Coffee',
      },
      {
        name: 'JavaScript (ES6+)',
        description: 'Interactive browser logic, React apps, async APIs, and DOM manipulation.',
        icon: 'Braces',
      },
      {
        name: 'SQL',
        description: 'Structured queries, relational joins, filtering, and data validation.',
        icon: 'Database',
      },
      {
        name: 'Python & C / C++',
        description: 'ML/ANPR data processing in Python and embedded ESP/Arduino firmware in C++.',
        icon: 'FileCode2',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    code: '04 / PERSISTENCE',
    accent: 'cyan',
    icon: 'Database',
    summary:
      'Relational and NoSQL database workflows supporting CRUD operations, analytics, and cloud clusters.',
    items: [
      {
        name: 'MySQL & RDBMS',
        description: 'Relational table modeling, constraints, and structured SQL querying.',
        icon: 'TableProperties',
      },
      {
        name: 'MongoDB & NoSQL',
        description: 'Document collections and Mongoose/Atlas storage in Acadex and RCM.',
        icon: 'Layers',
      },
      {
        name: 'Data Modeling & ETL',
        description: 'Schema design, data warehousing fundamentals, and sensor data pipelines.',
        icon: 'GitFork',
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Technologies',
    code: '05 / DEPLOYMENT',
    accent: 'lime',
    icon: 'Cloud',
    summary:
      'Cloud deployment platforms, AWS fundamentals, and real-time backend-as-a-service tooling.',
    items: [
      {
        name: 'AWS Fundamentals',
        description: 'Core cloud architecture concepts for storage, compute, and analytics.',
        icon: 'Globe',
      },
      {
        name: 'Firebase',
        description: 'Cloud-backed web app integration and real-time data synchronization.',
        icon: 'UploadCloud',
      },
      {
        name: 'Vercel & GitHub Pages',
        description: 'Live production hosting for React SPAs including Acadex, TrackNet, and RCM.',
        icon: 'Lock',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    code: '06 / WORKFLOW',
    accent: 'cyan',
    icon: 'Wrench',
    summary:
      'Daily engineering toolchain for coding, embedded prototyping, container packaging, and version control.',
    items: [
      {
        name: 'Git & GitHub',
        description: 'Version control, branching, repository management across 20+ public repos.',
        icon: 'GitBranch',
      },
      {
        name: 'VS Code & IntelliJ IDEA',
        description: 'Full-stack Java, React, and Python debugging and code authoring.',
        icon: 'MonitorCog',
      },
      {
        name: 'Arduino IDE & Docker',
        description: 'ESP32/IoT sensor sketches and containerized backend deployment workflows.',
        icon: 'Zap',
      },
    ],
  },
  {
    id: 'api',
    title: 'API Integration',
    code: '07 / CONNECTIVITY',
    accent: 'lime',
    icon: 'Cable',
    summary:
      'Connecting frontend interfaces with REST APIs, real-time GitHub telemetry, and email delivery services.',
    items: [
      {
        name: 'REST / JSON APIs',
        description: 'Fetch/Axios client integration connecting React SPAs to Spring/Express backends.',
        icon: 'ArrowLeftRight',
      },
      {
        name: 'GitHub REST API',
        description: 'Live public repository, language distribution, and event activity feeds.',
        icon: 'Github',
      },
      {
        name: 'Email & Form Relay',
        description: 'Verified FormSubmit, Formspree, EmailJS, and Resend relay pipelines.',
        icon: 'MailCheck',
      },
    ],
  },
  {
    id: 'practices',
    title: 'Software Development Practices',
    code: '08 / ENGINEERING',
    accent: 'cyan',
    icon: 'Compass',
    summary:
      'Structured development, testing, validation, and rapid hackathon delivery practices.',
    items: [
      {
        name: 'CRUD & Modular Design',
        description: 'Clean separation of data models, API services, and reusable UI components.',
        icon: 'Blocks',
      },
      {
        name: 'Responsive & Accessible UI',
        description: 'Mobile-first layouts, semantic HTML, and keyboard-accessible controls.',
        icon: 'Accessibility',
      },
      {
        name: 'Testing & Form Validation',
        description: 'Structured input validation, spam guards, and verified API error handling.',
        icon: 'CheckCircle2',
      },
      {
        name: 'Hackathon Prototyping',
        description: '24-hour rapid prototyping from problem statement to working live demo.',
        icon: 'Rocket',
      },
    ],
  },
];
