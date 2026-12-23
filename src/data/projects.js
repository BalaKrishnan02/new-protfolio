// All 6 portfolio projects mapped strictly to verified URLs from github.com/BalaKrishnan02.
// Projects without public GitHub repos leave demoUrl/repoUrl empty rather than inventing links.

export const PROJECTS = [
  {
    id: 'acadex',
    number: '01',
    slug: 'acadex-student-information-system',
    name: 'Acadex – Student Information System',
    shortName: 'Acadex SIS',
    category: 'Full-Stack Academic Portal',
    accent: 'lime',
    visualTheme: 'acadex',
    screenshot: '/assets/projects/acadex.png',
    shortDescription:
      'Web-based student information system built with React, Node.js/Express, and MongoDB for structured CRUD operations across student, teacher, and admin records.',
    overview:
      'Acadex streamlines institutional administration by centralizing student profiles, course enrollments, attendance logs, marks, and activity submissions in a role-based web portal built with React (Vite), Express, and MongoDB.',
    problemSolved:
      'Improves academic record accessibility and reduces manual administrative handling through structured student, teacher, and admin dashboards.',
    features: [
      'Role-based authentication and dashboards for Students, Teachers, and Admins',
      'Full MongoDB CRUD workflows for student profiles, courses, and marks',
      'Attendance tracking and QR-assisted academic workflow modules',
      'Responsive glassmorphism interface built with React and Vite',
    ],
    techStack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB'],
    demoUrl: 'https://acadex-mu.vercel.app/',
    repoUrl: 'https://github.com/BalaKrishnan02/student-information-system',
  },
  {
    id: 'tracknet',
    number: '02',
    slug: 'tracknet-vehicle-number-plate-search',
    name: 'TrackNet – Vehicle and Number Plate Search',
    shortName: 'TrackNet',
    category: 'AI Traffic & ANPR Prototype',
    accent: 'cyan',
    visualTheme: 'tracknet',
    screenshot: '/assets/projects/tracknet.png',
    shortDescription:
      'AI-powered vehicle tracking and number plate lookup prototype analyzing uploaded CCTV traffic footage using ANPR/OCR and timestamped trajectory search.',
    overview:
      'TrackNet analyzes uploaded CCTV traffic videos to detect vehicles and recognize registration plates via ANPR/OCR techniques, pairing OCR matching with video timestamps to trace vehicle appearances across footage.',
    problemSolved:
      'Enables rapid registration-number queries across CCTV footage with OCR typo tolerance and timestamped route verification.',
    features: [
      'Vehicle detection and number plate recognition pipeline using ANPR & OCR',
      'Plate matching and validation workflow handling near-match OCR readings',
      'Timestamped vehicle search across uploaded CCTV camera footage',
      'Web command center interface for traffic monitoring and watchlist alerts',
    ],
    techStack: ['Python', 'ANPR / OCR', 'JavaScript', 'Computer Vision', 'WebSockets'],
    demoUrl: 'https://tracknet-seven.vercel.app/',
    repoUrl: 'https://github.com/BalaKrishnan02/Tracknet',
  },
  {
    id: 'rcm',
    number: '03',
    slug: 'rcm-revenue-cycle-management',
    name: 'RCM – Revenue Cycle Management',
    shortName: 'RCM Insight',
    category: 'Healthcare FinOps Command Center',
    accent: 'lime',
    visualTheme: 'rcm',
    screenshot: '/assets/projects/rcm.png',
    shortDescription:
      'Real-time healthcare Revenue Cycle Command Center pairing a React + Vite dashboard with a Java 17 Spring Boot backend, MongoDB Atlas, and FastAPI analytics.',
    overview:
      'RCM Insight models end-to-end healthcare billing workflows and smart billing priority queues across a multi-service stack: a React 18 SPA frontend deployed on Vercel, a Java 17 Spring Boot REST backend, MongoDB Atlas persistence, and a Python FastAPI ML engine.',
    problemSolved:
      'Helps billing teams monitor claim lifecycle stages, surface priority queues, and identify potential billing bottlenecks early.',
    features: [
      'React 18 + Vite frontend dashboard with interactive billing priority queues',
      'Java 17 & Spring Boot 3 REST backend connected to MongoDB Atlas',
      'FastAPI microservice integration for predictive billing risk scoring',
      'Multi-stage claim lifecycle visualization from intake to reconciliation',
    ],
    techStack: ['React 18', 'Java 17', 'Spring Boot', 'MongoDB Atlas', 'FastAPI'],
    demoUrl: 'https://rcm-50.vercel.app/',
    repoUrl: 'https://github.com/BalaKrishnan02/Revenue-Cycle-Command-Center',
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
      'Outpatient token and department queue management system designed to organize clinic wait sequences and reduce lobby congestion.',
    overview:
      'Smart Hospital Queue Management structures hospital outpatient flows into department-scoped token queues, priority triage flags, and clear waiting-room progression boards for staff and patients.',
    problemSolved:
      'Replaces crowded manual callouts with predictable, transparent token progression across clinical departments.',
    features: [
      'Department-wise outpatient token queue board showing active and next tokens',
      'Priority triage support for urgent clinical consultations',
      'Staff workflow controls to advance, hold, or complete patient visits',
      'High-contrast waiting room layout built for desktop and tablet displays',
    ],
    techStack: ['React', 'JavaScript', 'HTML5 / CSS3', 'REST APIs', 'SQL / Database'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'smart-waste',
    number: '05',
    slug: 'smart-waste-management-system',
    name: 'Smart Waste Management System',
    shortName: 'Smart Waste IoT',
    category: 'IoT & Civic Sustainability',
    accent: 'lime',
    visualTheme: 'waste',
    screenshot: '/assets/projects/smart-waste.png',
    shortDescription:
      'IoT-enabled smart waste monitoring system built with Arduino/ESP hardware and Blynk cloud telemetry to track bin fill levels and pickup readiness.',
    overview:
      'Built on microcontroller sensor telemetry and Blynk IoT integration, the Smart Waste Management System monitors waste bin fill states in real time so sanitation teams can prioritize full collection points.',
    problemSolved:
      'Prevents overflowing municipal or campus bins by reporting fill-level thresholds before manual inspection.',
    features: [
      'Microcontroller sensor telemetry written in C++ / Arduino IDE',
      'Blynk IoT cloud integration for remote bin status alerts',
      'Threshold-triggered notification flow for timely sanitation dispatch',
      'Zone-oriented monitoring concept reducing redundant collection trips',
    ],
    techStack: ['C++', 'Arduino IDE', 'Blynk IoT', 'Sensors', 'Cloud Telemetry'],
    demoUrl: '',
    repoUrl: 'https://github.com/BalaKrishnan02/SMART-WASTE-MANAGEMENT-SYSTEM-USING-BYLNK-IOT',
  },
  {
    id: 'hospital-appointment',
    number: '06',
    slug: 'hospital-appointment-application',
    name: 'Hospital Appointment Application',
    shortName: 'MedBook App',
    category: 'Patient Scheduling Web App',
    accent: 'cyan',
    visualTheme: 'appointment',
    screenshot: '/assets/projects/hospital-appointment.png',
    shortDescription:
      'Patient-centric doctor discovery and appointment scheduling web application streamlining specialist selection, time-slot booking, and visit confirmation.',
    overview:
      'Hospital Appointment Application gives patients a straightforward self-service booking experience—browse specialties, inspect available time slots, validate patient details, and confirm appointments cleanly on mobile or desktop.',
    problemSolved:
      'Reduces phone-desk booking friction and scheduling conflicts through structured self-service time-slot selection.',
    features: [
      'Specialty and doctor listing with structured availability schedules',
      'Interactive date and time-slot selector preventing overlapping bookings',
      'Validated patient intake workflow with clear appointment confirmation',
      'Mobile-responsive frontend built with modern web fundamentals',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Form Validation', 'REST APIs'],
    demoUrl: '',
    repoUrl: '',
  },
];
