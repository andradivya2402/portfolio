export const profile = {
  name: 'Divya Andra',
  initials: 'DA',
  title: 'Software Developer',
  email: 'andradivya24@gmail.com',
  github: 'https://github.com/andradivya2402',
  // Editable placeholder — replace with the correct LinkedIn profile URL.
  linkedin: 'https://www.linkedin.com/',
  // Placeholder until the real resume PDF is provided.
  resumeUrl: '#resume-placeholder',
  tagline: 'Passionate about building meaningful digital products, developing practical software solutions and exploring the possibilities of technology.',
  heroInterests:
    'My work and studies center on Java, Python, full-stack development and AI/ML — turning ideas into practical, working applications.',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const skillCategories = [
  {
    name: 'Programming Languages',
    icon: 'code' as const,
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    name: 'Frontend',
    icon: 'layout' as const,
    skills: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    name: 'Backend',
    icon: 'server' as const,
    skills: ['Node.js', 'Express.js', 'Flask', 'REST APIs'],
  },
  {
    name: 'Databases',
    icon: 'database' as const,
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    name: 'AI & Machine Learning',
    icon: 'brain' as const,
    skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'Librosa'],
  },
  {
    name: 'Tools',
    icon: 'wrench' as const,
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'MATLAB', 'Supabase'],
  },
];

export interface Internship {
  company: string;
  role: string;
  duration: string | null;
  domain: string;
  description: string;
  technologies: string[];
  responsibilities: string[];
  certificateUrl: string | null;
}

export const internships: Internship[] = [
  {
    company: 'SmartBridge',
    role: 'AI/ML Intern',
    duration: 'May 2026 – July 2026',
    domain: 'Artificial Intelligence and Machine Learning',
    description:
      'AI/ML internship experience involving exposure to artificial intelligence and machine learning concepts and applications.',
    technologies: [],
    responsibilities: [],
    certificateUrl: null,
  },
  {
    company: 'Infotact Solutions',
    role: 'Data Associate Intern',
    duration: null, // Hidden until confirmed.
    domain: 'Data Analytics',
    description:
      'Data Associate internship involving exposure to data-related technical workflows and practical project activities.',
    technologies: [],
    responsibilities: [],
    certificateUrl: null,
  },
];

export interface Project {
  name: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string | null; // Hidden until a real repo link exists.
  demoUrl: string | null; // Hidden until a real demo link exists.
  visual: 'shield' | 'network' | 'chart' | 'bus' | 'card';
}

export const projects: Project[] = [
  {
    name: 'TrustVault',
    subtitle: 'Secure Document Sharing Platform',
    description:
      'A secure document management and sharing application built to enable users to upload, manage and share documents with controlled access.',
    technologies: [
      'Python',
      'Flask',
      'PostgreSQL',
      'Supabase Storage',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    features: [
      'User registration and authentication',
      'Secure password hashing',
      'Document uploading',
      'Document sharing',
      'Permission management',
      'Access revocation',
      'Audit logging',
    ],
    githubUrl: null,
    demoUrl: null,
    visual: 'shield',
  },
  {
    name: 'MeshWeaver',
    subtitle: 'Zero-Dependency P2P Async Task Broker',
    description:
      'A Python-based peer-to-peer asynchronous task broker designed to support distributed task execution.',
    technologies: ['Python', 'Asyncio', 'TCP', 'Pytest', 'Git'],
    features: [
      'Asynchronous task execution',
      'Handler registration',
      'Task validation',
      'Concurrency management',
      'Timeout handling',
      'Automated testing',
    ],
    githubUrl: null,
    demoUrl: null,
    visual: 'network',
  },
  {
    name: 'ReviveOS',
    subtitle: 'AI-Powered Revenue Recovery Platform',
    description:
      'An intelligent revenue recovery solution developed as part of a buildathon, focused on analyzing revenue events and identifying opportunities for revenue recovery.',
    technologies: [
      'Python',
      'FastAPI',
      'Scikit-learn',
      'Machine Learning',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    features: [
      'Revenue event processing',
      'Machine learning-based prediction',
      'Revenue analysis',
      'Model training and evaluation',
      'Backend API integration',
      'Interactive dashboard',
    ],
    githubUrl: null,
    demoUrl: null,
    visual: 'chart',
  },
  {
    name: 'Smart Bus Tracking System',
    subtitle: 'Smart Transportation Solution',
    description:
      'A web application designed to provide bus tracking functionality and improve transportation visibility.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Interactive frontend',
      'Backend API integration',
      'Database management',
      'Bus tracking functionality',
    ],
    githubUrl: null,
    demoUrl: null,
    visual: 'bus',
  },
  {
    name: 'Credit Card Approval Prediction',
    subtitle: 'Machine Learning Prediction System',
    description:
      'A machine learning-based application designed to predict credit card approval outcomes using applicant-related data.',
    technologies: ['Python', 'Flask', 'Scikit-learn', 'HTML', 'CSS'],
    features: [
      'Data preprocessing',
      'Feature scaling',
      'Machine learning prediction',
      'Flask web application',
      'Interactive user interface',
    ],
    githubUrl: null,
    demoUrl: null,
    visual: 'card',
  },
];

export interface Certification {
  name: string;
  organization: string;
  date: string | null; // Hidden until confirmed.
  certificateUrl: string | null; // Hidden until available.
}

export const certifications: Certification[] = [
  {
    name: 'NPTEL Programming in Java',
    organization: 'NPTEL',
    date: null,
    certificateUrl: null,
  },
];

export const codingProfiles = [
  {
    platform: 'LeetCode',
    url: 'https://leetcode.com/',
    description:
      'Practice across data structures, algorithms and problem-solving patterns for technical interviews.',
  },
  {
    platform: 'GeeksforGeeks',
    url: 'https://www.geeksforgeeks.org/',
    description:
      'Computer science fundamentals, problem solving and course-based learning in core engineering topics.',
  },
  {
    platform: 'CodeChef',
    url: 'https://www.codechef.com/',
    description:
      'Competitive programming contests covering logic building, efficiency and algorithmic thinking.',
  },
  {
    platform: 'GitHub',
    url: 'https://github.com/andradivya2402',
    description:
      'Project repositories, coursework and open-source work across the full stack.',
  },
];

export const education = {
  degree: 'B.Tech – Electronics and Communication Engineering',
  institution: "Vignan's Lara Institute of Technology and Science",
  graduationYear: '2027',
  cgpa: '8.9',
};
