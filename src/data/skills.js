// Skill matrix organized strictly by the 8 engineering categories.
// No fabricated proficiency percentages, years, or unverified claims are rendered.
// Customize or trim items inside each category's `items` array to match your exact resume.

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    code: '01 / UI SYSTEMS',
    accent: 'lime',
    icon: 'Layout',
    summary:
      'Component-driven user interfaces, responsive layouts, accessible interactions, and motion choreography.',
    span: 'lg:col-span-2',
    items: [
      {
        name: 'React',
        description: 'Reusable component architecture, hooks, and stateful UI flows.',
        icon: 'Atom',
      },
      {
        name: 'Tailwind CSS',
        description: 'Utility-first design tokens, dark themes, and responsive grid systems.',
        icon: 'Palette',
      },
      {
        name: 'Framer Motion',
        description: 'Spring-physics transitions, gesture dragging, and layout animations.',
        icon: 'Sparkles',
      },
      {
        name: 'HTML5 & CSS3',
        description: 'Semantic markup, flexbox/grid composition, and modern web standards.',
        icon: 'Code2',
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
      'Application servers, validation pipelines, role-based workflows, and structured request handling.',
    span: 'lg:col-span-1',
    items: [
      {
        name: 'Node.js & Express',
        description: 'RESTful routing, middleware validation, and serverless API endpoints.',
        icon: 'Cpu',
      },
      {
        name: 'Serverless Functions',
        description: 'Stateless request handlers for secure form relay and secrets isolation.',
        icon: 'Webhook',
      },
      {
        name: 'Authentication Flows',
        description: 'Session handling, protected routes, and role-aware access control.',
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
      'Strongly-structured application logic across web scripting, object-oriented fundamentals, and queries.',
    span: 'lg:col-span-1',
    items: [
      {
        name: 'JavaScript (ES6+)',
        description: 'Asynchronous programming, modular ESM, and browser DOM manipulation.',
        icon: 'Braces',
      },
      {
        name: 'Java',
        description: 'Object-oriented design, data structures, and academic software modeling.',
        icon: 'Coffee',
      },
      {
        name: 'Python',
        description: 'Scripting, data processing workflows, and problem-solving automation.',
        icon: 'FileCode2',
      },
      {
        name: 'SQL',
        description: 'Relational queries, schema definitions, joins, and record filtering.',
        icon: 'Database',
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
      'Structured data modeling for student records, hospital queues, billing ledgers, and civic tracking.',
    span: 'lg:col-span-1',
    items: [
      {
        name: 'MySQL',
        description: 'Normalized relational schemas, foreign-key integrity, and indexed lookups.',
        icon: 'TableProperties',
      },
      {
        name: 'MongoDB',
        description: 'Flexible document storage for JSON-first web applications.',
        icon: 'Layers',
      },
      {
        name: 'Schema Modeling',
        description: 'Designing entity relationships for multi-role information systems.',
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
      'Static edge hosting, serverless compute deployment, and environment-scoped configuration.',
    span: 'lg:col-span-1',
    items: [
      {
        name: 'Vercel / Edge Hosting',
        description: 'Zero-config frontend builds paired with serverless `/api` routes.',
        icon: 'Globe',
      },
      {
        name: 'GitHub Pages',
        description: 'Automated static site publishing from repository branches.',
        icon: 'UploadCloud',
      },
      {
        name: 'Environment Secrets',
        description: 'Strict separation of public client variables and server-side keys.',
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
      'Fast local bundling, source version control, linting, and collaborative debugging.',
    span: 'lg:col-span-1',
    items: [
      {
        name: 'Vite',
        description: 'Instant HMR dev server and optimized Rollup production bundling.',
        icon: 'Zap',
      },
      {
        name: 'Git & GitHub',
        description: 'Branch workflows, commit hygiene, pull requests, and issue tracking.',
        icon: 'GitBranch',
      },
      {
        name: 'VS Code & DevTools',
        description: 'ESLint diagnostics, network profiling, and responsive viewport inspection.',
        icon: 'MonitorCog',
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
      'Consuming third-party REST APIs cleanly with graceful loading, error, and fallback states.',
    span: 'lg:col-span-1',
    items: [
      {
        name: 'REST / JSON APIs',
        description: 'Typed fetch wrappers, error boundaries, and asynchronous state management.',
        icon: 'ArrowLeftRight',
      },
      {
        name: 'GitHub REST API',
        description: 'Live repository metadata, language aggregation, and public activity feeds.',
        icon: 'Github',
      },
      {
        name: 'Email & Webhook Relay',
        description: 'Confirmed delivery pipelines via EmailJS, Formspree, or Resend.',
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
      'Maintainable architecture, accessible interfaces, defensive validation, and iterative delivery.',
    span: 'lg:col-span-2',
    items: [
      {
        name: 'Component Modularity',
        description: 'Single-responsibility UI modules and centralized domain data layers.',
        icon: 'Blocks',
      },
      {
        name: 'Responsive & Accessible UI',
        description: 'Keyboard navigation, focus states, semantic landmarks, and mobile parity.',
        icon: 'Accessibility',
      },
      {
        name: 'Input & Form Validation',
        description: 'Client + server validation, spam honeypots, and explicit error feedback.',
        icon: 'CheckCircle2',
      },
      {
        name: 'Agile Prototyping',
        description: 'Rapid hackathon-to-production iteration with user-centric refinement.',
        icon: 'Rocket',
      },
    ],
  },
];
