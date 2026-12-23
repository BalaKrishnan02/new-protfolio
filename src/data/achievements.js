export const ACHIEVEMENT_CATEGORIES = [
  'All',
  'Hackathon Awards',
  'Internship Certificates',
  'Technical Workshops',
  'Certifications',
  'Academic Achievements',
];

// Place your certificate images (.png/.jpg/.webp) or PDFs (.pdf) in public/assets/certificates/
// and update `previewUrl` and `verified` metadata for each credential.
export const ACHIEVEMENTS = [
  {
    id: 'cert-aicte-edunet',
    category: 'Internship Certificates',
    title: 'Frontend Web Development Internship Certificate',
    issuer: 'AICTE Edunet Foundation',
    tag: 'Verified Program',
    accent: 'cyan',
    description:
      'Completion credential for the Frontend Web Development Internship covering responsive UI engineering, semantic web architecture, and modern JavaScript interfaces.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/aicte-edunet-internship.pdf',
  },
  {
    id: 'cert-hackathon',
    category: 'Hackathon Awards',
    title: 'Hackathon Innovation & Prototyping Participation',
    issuer: 'Collegiate & Technical Hackathon Track',
    tag: 'Team Build',
    accent: 'lime',
    description:
      'Recognized for collaborative problem solving and rapid web prototyping across healthcare and civic automation themes.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/hackathon-certificate.pdf',
  },
  {
    id: 'cert-workshop-web',
    category: 'Technical Workshops',
    title: 'Modern Web Engineering & UI Architecture Workshop',
    issuer: 'Technical Seminar / Department Workshop',
    tag: 'Hands-On Lab',
    accent: 'cyan',
    description:
      'Practical workshop completion focused on modern component workflows, responsive design systems, and REST API integration.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/web-workshop.pdf',
  },
  {
    id: 'cert-core-dev',
    category: 'Certifications',
    title: 'Software & Web Development Skill Certification',
    issuer: 'Accredited Online / Technical Assessment Track',
    tag: 'Skill Credential',
    accent: 'lime',
    description:
      'Structured technical certification validating foundational frontend, programming, and database workflow competencies.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/developer-certification.pdf',
  },
  {
    id: 'cert-academic-mvit',
    category: 'Academic Achievements',
    title: 'B.Tech IT Project Expo & Academic Excellence',
    issuer: 'Manakula Vinayagar Institute of Technology',
    tag: 'B.Tech IT',
    accent: 'cyan',
    description:
      'Academic project presentation and continuous coursework progression in Information Technology engineering systems.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/academic-achievement.pdf',
  },
];
