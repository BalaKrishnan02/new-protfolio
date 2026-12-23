// All 6 required portfolio projects.
// Replace empty `demoUrl` / `repoUrl` with your exact verified URLs before publishing.
// Optional screenshots can be placed in public/assets/projects/<slug>.png

export const PROJECTS = [
  {
    id: 'acadex',
    number: '01',
    slug: 'acadex-student-information-system',
    name: 'Acadex – Student Information System',
    shortName: 'Acadex SIS',
    category: 'EdTech & Enterprise Portal',
    accent: 'lime',
    visualTheme: 'acadex',
    screenshot: '/assets/projects/acadex.png',
    shortDescription:
      'Centralized academic management portal unifying student profiles, attendance logs, course enrollments, and faculty records in a structured web dashboard.',
    overview:
      'Acadex streamlines institutional administration by replacing fragmented spreadsheets with a unified Student Information System. Designed around clear role views for students and faculty, it organizes academic records, attendance tracking, and course metadata into an intuitive, high-contrast interface.',
    problemSolved:
      'Eliminates manual cross-referencing across attendance registers, student rosters, and academic records through a single searchable interface.',
    features: [
      'Structured student directory with quick search and cohort filtering',
      'Attendance and semester record tracking across enrolled courses',
      'Role-conscious dashboard layouts separating administrative and student views',
      'Clean responsive tables and summary cards built for desktop and mobile',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'SQL Database'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'tracknet',
    number: '02',
    slug: 'tracknet-vehicle-number-plate-search',
    name: 'TrackNet – Vehicle and Number Plate Search',
    shortName: 'TrackNet',
    category: 'Search & Recognition Utility',
    accent: 'cyan',
    visualTheme: 'tracknet',
    screenshot: '/assets/projects/tracknet.png',
    shortDescription:
      'Fast vehicle registration and number plate lookup application built for structured querying, verification workflows, and clear match inspection.',
    overview:
      'TrackNet provides an engineering-focused interface for querying vehicle identifiers and registration plate records. Designed for rapid lookup and verification clarity, it emphasizes clean query validation, structured match results, and low-friction inspection.',
    problemSolved:
      'Reduces lookup friction by formatting vehicle plate inputs cleanly and presenting registration records in an unambiguous verification card.',
    features: [
      'Normalized number plate input validation and instant query formatting',
      'Structured vehicle record view displaying registration and status fields',
      'Recent search history drawer for rapid repeat verification',
      'Responsive single-screen workflow optimized for quick field checks',
    ],
    techStack: ['React', 'Vite', 'JavaScript', 'API Integration', 'CSS3'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'rcm',
    number: '03',
    slug: 'rcm-revenue-cycle-management',
    name: 'RCM – Revenue Cycle Management',
    shortName: 'RCM Platform',
    category: 'Healthcare FinOps System',
    accent: 'lime',
    visualTheme: 'rcm',
    screenshot: '/assets/projects/rcm.png',
    shortDescription:
      'Healthcare revenue workflow system modeling patient billing stages, claim tracking, coding validation, and payment reconciliation status.',
    overview:
      'RCM addresses the administrative lifecycle of healthcare billing—from patient registration and charge capture to claim submission and reconciliation. The interface brings clarity to multi-stage financial status tracking with structured tabular views and stage indicators.',
    problemSolved:
      'Gives billing coordinators clear visibility into claim bottlenecks, pending validations, and stage-by-stage financial workflows.',
    features: [
      'Multi-stage claim lifecycle board (Intake, Coding, Submitted, Settled)',
      'Structured ledger view with status badges and filterable claim records',
      'Validation-first form workflows to catch missing billing metadata early',
      'Clean summary panels designed for operational clarity without clutter',
    ],
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'REST APIs', 'Database Modeling'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'smart-hospital-queue',
    number: '04',
    slug: 'smart-hospital-queue-management',
    name: 'Smart Hospital Queue Management',
    shortName: 'Hospital Queue',
    category: 'Healthcare Operations',
    accent: 'cyan',
    visualTheme: 'queue',
    screenshot: '/assets/projects/smart-hospital-queue.png',
    shortDescription:
      'Real-time outpatient token and department queue management system designed to reduce lobby congestion and clarify wait sequences.',
    overview:
      'Built to modernize hospital waiting rooms, Smart Hospital Queue Management organizes outpatient flow into transparent department queues, priority triage states, and live token progression boards for reception staff and patients.',
    problemSolved:
      'Replaces crowded manual callouts with predictable token sequencing across clinical departments.',
    features: [
      'Department-wise token queue board showing active and upcoming patients',
      'Priority triage flag support for urgent consultations',
      'Staff control actions to advance, hold, or complete consultations',
      'High-visibility waiting room display mode with crisp contrast',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'State Management', 'Backend API'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'smart-waste',
    number: '05',
    slug: 'smart-waste-management-system',
    name: 'Smart Waste Management System',
    shortName: 'Smart Waste',
    category: 'Civic & Sustainability Tech',
    accent: 'lime',
    visualTheme: 'waste',
    screenshot: '/assets/projects/smart-waste.png',
    shortDescription:
      'Civic waste collection monitoring interface tracking bin fill statuses, collection zones, and sanitation dispatch workflows.',
    overview:
      'Smart Waste Management System provides municipal teams and campus coordinators with an actionable view of collection points, capacity thresholds, and pickup scheduling so resources can be dispatched where bins actually require servicing.',
    problemSolved:
      'Prevents overflowing collection points and redundant pickup routes by surfacing zone status and dispatch priorities clearly.',
    features: [
      'Zone-by-zone bin capacity and status monitoring dashboard',
      'Threshold alerts highlighting bins requiring immediate collection',
      'Collection route and dispatch log organization for sanitation teams',
      'Civic reporting workflow for logged cleanup requests',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'Database'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'hospital-appointment',
    number: '06',
    slug: 'hospital-appointment-application',
    name: 'Hospital Appointment Application',
    shortName: 'MedBook App',
    category: 'Patient Experience Web App',
    accent: 'cyan',
    visualTheme: 'appointment',
    screenshot: '/assets/projects/hospital-appointment.png',
    shortDescription:
      'Patient-centric doctor discovery and slot scheduling web application simplifying specialist selection, time-slot booking, and visit confirmations.',
    overview:
      'Hospital Appointment Application delivers a clean, accessible booking journey for patients seeking specialist consultations. Users can browse departments, inspect doctor availability windows, and confirm appointment slots with clear form validation.',
    problemSolved:
      'Reduces phone-line bottlenecks and scheduling errors through structured self-service slot selection.',
    features: [
      'Department and specialist directory with clear availability schedules',
      'Interactive date and time-slot selector preventing double-booked windows',
      'Validated patient intake form with confirmation summary receipt',
      'Mobile-first responsive interface tailored for patients on any device',
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Form Validation', 'REST APIs'],
    demoUrl: '',
    repoUrl: '',
  },
];
