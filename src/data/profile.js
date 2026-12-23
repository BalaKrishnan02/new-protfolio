const env = import.meta.env;

const githubUsername = (env.VITE_GITHUB_USERNAME || 'BalaKrishnan02').trim();
const githubUrl =
  (env.VITE_GITHUB_URL || '').trim() ||
  (githubUsername ? `https://github.com/${githubUsername}` : '');

export const PROFILE = {
  name: 'Balakrishnan S.',
  monogram: 'BS',
  title: 'B.Tech IT Student | Aspiring Software Developer',
  heroLines: ['CODE.', 'BUILD.', 'SHIP.'],
  intro:
    'Final-year B.Tech Information Technology student at Manakula Vinayagar Institute of Technology (2023–2027) with full-stack & frontend internship experience at Zidio Development Pvt. Ltd. and AICTE Edunet Foundation. I build structured web applications, SQL/MongoDB data workflows, and practical healthcare & civic systems.',
  availability: {
    active: true,
    text: 'Open to SDE Internships, Junior Roles & Freelance',
  },
  location: 'Tiruvannamalai, India',
  phone: '+91 8637660659',
  education: {
    degree: 'B.Tech Information Technology',
    institution: 'Manakula Vinayagar Institute of Technology',
    period: '2023–2027',
    score: 'CGPA: 7.56/10',
  },
  internship: {
    role: 'Java Full Stack & Front-End Intern',
    organization: 'Zidio Development Pvt. Ltd. • AICTE Edunet Foundation',
  },
  assets: {
    photoPath: '/assets/profile.jpg',
    resumePath: '/assets/resume.pdf',
    resumeFallbacks: ['/assets/Balakrishnan_S_ATS_Resume_Updated_Zidio.pdf'],
  },
  links: {
    githubUsername,
    githubUrl,
    linkedinUrl: (
      env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/balakrishnan-s-23b539293/'
    ).trim(),
    email: (env.VITE_PUBLIC_EMAIL || 'balakrishnan206k@gmail.com').trim(),
  },
};
