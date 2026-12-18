/**
 * Single source of truth for all portfolio content.
 *
 * To add content, append an object to the matching array:
 *   - projects        -> new project card
 *   - experience      -> new timeline entry
 *   - certifications  -> new certificate card
 *   - education, achievements, leadership, skills work the same way.
 *
 * `icon` values are names from src/components/Icon.jsx.
 * `links` entries are { label, href, icon } (icon optional).
 * Project `preview` picks the card artwork: 'trace' | 'map' | anything else for a neutral default.
 */

const portfolioData = {
  meta: { name: 'Suhana Raj', resume: '/Suhana_Raj_Resume.pdf' },

  contact: {
    email: 'pk45458838@gmail.com',
    phone: '+91 7488060131',
    location: 'West Champaran, Bettiah, Bihar',
  },

  socials: [
    { label: 'GitHub', icon: 'Github', href: 'https://github.com/SuhanaRaj' },
    { label: 'LinkedIn', icon: 'Linkedin', href: 'https://linkedin.com/in/suhana-raj-a388b2307' },
    { label: 'Email', icon: 'Mail', href: 'mailto:pk45458838@gmail.com' },
  ],

  nav: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    role: 'Backend Developer',
    tagline:
      'Computer Science undergraduate building backend systems, REST APIs and AI/ML applications.',
    initials: 'SR',
    facts: [
      { icon: 'GraduationCap', label: 'Studying', value: 'B.Tech CSIT, KIET Group of Institutions (2028)' },
      { icon: 'Award', label: 'CGPA', value: '8.14 / 10 (current)' },
      { icon: 'Briefcase', label: 'Experience', value: 'Backend Development Intern, DecodeLab' },
      { icon: 'MapPin', label: 'Based in', value: 'Bettiah, Bihar' },
    ],
  },

  about: {
    title: 'About',
    description: 'A short introduction.',
    paragraphs: [
      'I am a Computer Science undergraduate with hands-on experience in backend development, AI/ML applications, and building scalable software solutions.',
      'I develop backend systems, design RESTful APIs, manage databases, and integrate intelligent solutions into real-world applications.',
      'With a strong foundation in Data Structures and Algorithms, problem-solving, and software development, I am interested in building efficient and impactful technologies.',
    ],
    focus: [
      { icon: 'Server', title: 'Backend development', text: 'Backend systems and RESTful APIs.' },
      { icon: 'Database', title: 'Databases', text: 'Managing and structuring application data.' },
      { icon: 'Brain', title: 'AI/ML applications', text: 'Intelligent features in real-world products.' },
      { icon: 'Binary', title: 'Problem solving', text: 'Data Structures and Algorithms foundation.' },
    ],
  },

  skills: {
    title: 'Skills',
    description: 'Languages, frameworks and tools I work with.',
    groups: [
      { title: 'Languages', icon: 'Code2', items: ['C', 'C++', 'Python', 'JavaScript', 'HTML', 'CSS'] },
      {
        title: 'Frameworks & libraries',
        icon: 'Layers',
        items: ['React.js', 'Node.js', 'Express.js', 'Socket.io', 'Ultralytics YOLO', 'OpenCV', 'PyTorch', 'FastAPI', 'NumPy'],
      },
      {
        title: 'Cloud & infrastructure',
        icon: 'Cloud',
        items: ['AWS (Cloud Practitioner)', 'Cloud Operations (Associate-level preparation)'],
      },
      { title: 'Developer tools', icon: 'Wrench', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Google Colab', 'Jupyter Notebook'] },
      { title: 'Databases', icon: 'Database', items: ['MongoDB'] },
      {
        title: 'Core concepts',
        icon: 'Binary',
        items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'REST APIs'],
      },
    ],
  },

  experience: {
    title: 'Experience',
    description: 'Where I have worked.',
    items: [
      {
        role: 'Backend Development Intern',
        org: 'DecodeLab',
        period: '1 month',
        tags: ['Node.js', 'Express.js', 'REST APIs'],
        bullets: [
          'Completed a one-month backend development internship focused on designing and developing an API suite.',
          'Built and tested RESTful APIs for handling application requests, data processing, and backend operations.',
          'Implemented API routes and integrated backend functionality to support efficient client-server communication.',
        ],
        links: [
          {
            label: 'Certificate',
            icon: 'BadgeCheck',
            href: 'https://drive.google.com/file/d/1IqIHVuGMJrXkPfmVEDLFqwAXhb_-rkTj/view?usp=drive_link',
          },
        ],
      },
    ],
  },

  projects: {
    title: 'Projects',
    description: 'Things I have built.',
    items: [
      {
        title: 'PulseTrace',
        period: 'October 2026',
        preview: 'trace',
        summary:
          'A real-time distributed tracing platform to monitor backend requests and identify performance bottlenecks and service failures.',
        highlights: [
          'Implemented trace and span tracking with telemetry collection to monitor request execution, response times, and errors.',
          'Built an interactive dashboard with trace timelines and service dependency visualization for efficient debugging.',
          'Created a dynamic backend registration system with SDK integration guides for Node.js/Express and Python/FastAPI applications.',
        ],
        tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
        links: [{ label: 'GitHub', icon: 'Github', href: 'https://github.com/SuhanaRaj/PulseTrace.git' }],
      },
      {
        title: 'NEXORA',
        period: '2026',
        preview: 'map',
        badge: 'Selected for SIH at college level',
        summary:
          'An AI-powered disaster response platform for real-time survivor detection, drone monitoring, and rescue prioritization.',
        highlights: [
          'Integrated YOLO-based human detection with live camera feeds to identify survivors and classify them by rescue priority.',
          'Built an interactive rescue dashboard featuring live geospatial mapping, drone monitoring, and survivor tracking using Leaflet.',
          'Selected at the college level for the Smart India Hackathon (SIH) for an innovative disaster management solution.',
        ],
        tags: ['React.js', 'Python', 'FastAPI', 'YOLO', 'Leaflet'],
        links: [
          { label: 'Live demo', icon: 'ExternalLink', href: 'https://the-nexora-puce.vercel.app/' },
          { label: 'GitHub', icon: 'Github', href: 'https://github.com/SuhanaRaj/NEXORA.git' },
        ],
      },
    ],
  },

  certifications: {
    title: 'Certifications',
    description: 'Credentials and completed programs.',
    items: [
      {
        title: 'AWS Cloud Practitioner',
        issuer: 'Amazon Web Services',
        icon: 'Cloud',
        href: 'https://drive.google.com/file/d/1IbmMD53N59JgwyetsYWPI4TtuC_7Stq0/view?usp=sharing',
      },
      {
        title: 'Backend Development Internship Certificate',
        issuer: 'DecodeLab',
        icon: 'Server',
        href: 'https://drive.google.com/file/d/1IqIHVuGMJrXkPfmVEDLFqwAXhb_-rkTj/view?usp=drive_link',
      },
    ],
  },

  education: {
    title: 'Education',
    description: 'My academic background.',
    items: [
      {
        degree: 'B.Tech. in Computer Science and Information Technology',
        school: 'KIET Group of Institutions',
        location: 'Ghaziabad, Uttar Pradesh',
        period: 'Sep 2024 to 2028 (expected)',
        score: 'CGPA 8.14/10 (current)',
      },
      {
        degree: 'Class XII',
        school: "St. Xavier's Higher Secondary School",
        location: 'Bettiah, Bihar',
        period: '2024',
        score: '87%',
      },
      {
        degree: 'Class X',
        school: 'The Assembly of God Church School',
        location: 'Bettiah, Bihar',
        period: '2022',
        score: '94.04%',
      },
    ],
  },

  achievements: {
    title: 'Achievements',
    description: 'Recognition and results.',
    items: [
      {
        icon: 'Trophy',
        title: 'Smart India Hackathon (SIH)',
        text: 'Selected at the college level for NEXORA, an innovative disaster management solution.',
      },
      {
        icon: 'Award',
        title: 'Class X: 94.04%',
        text: 'The Assembly of God Church School, Bettiah, 2022.',
      },
      {
        icon: 'GraduationCap',
        title: 'CGPA 8.14 / 10',
        text: 'Current CGPA in B.Tech. at KIET Group of Institutions.',
      },
    ],
  },

  leadership: {
    title: 'Leadership',
    description: 'Community and extracurricular work.',
    items: [
      {
        role: 'Core Member and Web Coordinator',
        org: 'INNOGEEKS, KIET Group of Institutions',
        period: 'Sep 2024 to present',
        bullets: [
          'Helped organize InnoHacks, a national-level hackathon, and NASA Space Apps Challenge.',
          'Taught web development fundamentals to first-year students through practical learning sessions.',
        ],
      },
      {
        role: 'Content Writer',
        org: 'Movie Society, KIET Group of Institutions',
        period: 'Sep 2024 to Nov 2025',
        bullets: ['Created content and reviews for society events and publications.'],
      },
    ],
  },

  contactSection: {
    title: 'Contact',
    heading: 'Get in touch',
    text: 'I am happy to hear about internships, backend and AI/ML projects, or collaborations. Email is the quickest way to reach me.',
  },
}

export default portfolioData
