export const ACHIEVEMENT_CATEGORIES = [
  'All',
  'Hackathon Awards',
  'Internship Certificates',
  'Technical Workshops',
  'Certifications',
  'Academic Achievements',
];

// Credentials grounded directly in Balakrishnan S.'s ATS resume and academic record.
// Drop PDF or image scans into public/assets/certificates/ to enable inline previews.
export const ACHIEVEMENTS = [
  {
    id: 'cert-hackathon-arunai',
    category: 'Hackathon Awards',
    title: '3rd Prize — 24-Hour Hackathon',
    issuer: 'Arunai Engineering College',
    tag: '3rd Prize Winner',
    accent: 'lime',
    description:
      'Won 3rd Prize in a 24-Hour Hackathon at Arunai Engineering College through rapid prototyping, collaborative software engineering, and live demo presentation.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/arunai-hackathon-3rd-prize.pdf',
  },
  {
    id: 'cert-zidio-internship',
    category: 'Internship Certificates',
    title: 'Java Full Stack Internship',
    issuer: 'Zidio Development Pvt. Ltd. (Aug 20 – Oct 20, 2026)',
    tag: 'Full Stack Java',
    accent: 'cyan',
    description:
      'Internship experience developing full-stack web application features with Java, backend APIs, database integration, and modern frontend workflows.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/zidio-java-fullstack-internship.pdf',
  },
  {
    id: 'cert-aicte-edunet',
    category: 'Internship Certificates',
    title: 'Front-End Web Development Internship',
    issuer: 'AICTE Edunet Foundation (Aug 2025 – Sep 2025)',
    tag: 'Frontend Track',
    accent: 'lime',
    description:
      'Completed Front-End Web Development internship building responsive web interfaces using HTML, CSS, JavaScript, structured testing, and Git version control.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/aicte-edunet-internship.pdf',
  },
  {
    id: 'cert-fullstack-vac',
    category: 'Certifications',
    title: 'Full Stack Web Development Certification',
    issuer: 'Value Added Course (HTML, CSS, JavaScript)',
    tag: 'Certified Course',
    accent: 'cyan',
    description:
      'Completed Value Added Course certification covering Full Stack Web Development fundamentals with HTML, CSS, and JavaScript.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/fullstack-value-added-course.pdf',
  },
  {
    id: 'cert-tnsif-workshop',
    category: 'Technical Workshops',
    title: 'Java with Backend Engineering Track (TNSIF C2TC)',
    issuer: 'Technical Training & Backend Workshops',
    tag: 'Hands-On Workshop',
    accent: 'lime',
    description:
      'Practical backend engineering training and project submissions focusing on Java object-oriented systems, database connectivity, and service design.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/tnsif-java-backend.pdf',
  },
  {
    id: 'cert-academic-mvit',
    category: 'Academic Achievements',
    title: 'B.Tech Information Technology (CGPA: 7.56/10)',
    issuer: 'Manakula Vinayagar Institute of Technology (2023–2027)',
    tag: 'Academic Record',
    accent: 'cyan',
    description:
      'Consistent undergraduate academic standing alongside multiple deployed full-stack projects, IoT prototypes, and national hackathon builds.',
    previewType: 'pdf',
    previewUrl: '/assets/certificates/academic-record.pdf',
  },
];
