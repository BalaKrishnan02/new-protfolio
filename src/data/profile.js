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
    'Undergraduate Information Technology engineer at Manakula Vinayagar Institute of Technology with hands-on frontend internship experience through AICTE Edunet Foundation. I design and build resilient web interfaces, full-stack management systems, and practical healthcare and civic software.',
  availability: {
    active: true,
    text: 'Open to SDE Internships, Junior Roles & Freelance',
  },
  education: {
    degree: 'B.Tech Information Technology',
    institution: 'Manakula Vinayagar Institute of Technology',
  },
  internship: {
    role: 'Frontend Web Development Intern',
    organization: 'AICTE Edunet Foundation',
  },
  assets: {
    // Drop your portrait into public/assets/profile.jpg (or update path)
    photoPath: '/assets/profile.jpg',
    // Drop your resume PDF into public/assets/resume.pdf (or keep original filename)
    resumePath: '/assets/resume.pdf',
    resumeFallbacks: ['/assets/Balakrishnan_S_ATS_Resume_Updated_Zidio.pdf'],
  },
  links: {
    githubUsername,
    githubUrl,
    linkedinUrl: (env.VITE_LINKEDIN_URL || '').trim(),
    email: (env.VITE_PUBLIC_EMAIL || 'balakrishnan206k@gmail.com').trim(),
  },
};
