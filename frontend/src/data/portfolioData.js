export const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const HERO_DATA = {
  badge: 'Java Full Stack • Open to Placements',
  intro: "HELLO, I'M",
  name: 'CHANDRU',
  nameSuffix: 'M',
  rolePrefix: 'Java Full Stack',
  roleHighlight: 'Developer',
  description:
    "I'm a Computer Science Engineering student passionate about Java Full Stack Development, building modern web applications and turning ideas into practical solutions. Currently learning, creating, and growing as a developer.",
};

export const ABOUT_PILLARS = [
  {
    label: 'Field of Study',
    value: 'Computer Science & Engineering (AI & Analytics)',
    iconKey: 'graduation',
  },
  {
    label: 'Academic Year',
    value: 'Third Year Student',
    iconKey: 'calendar',
  },
  {
    label: 'Core Interest',
    value: 'Java Full Stack Development',
    iconKey: 'layers',
  },
  {
    label: 'Current Focus',
    value: 'Software Development Placements',
    iconKey: 'target',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Backend Engineering Mindset',
    description:
      'Focused on building structured, secure server-side applications with Java, Spring Boot, and relational databases.',
    iconKey: 'server',
  },
  {
    title: 'Modern Frontend Craft',
    description:
      'Creating responsive, accessible user interfaces using React, JavaScript, HTML, and clean modular CSS.',
    iconKey: 'layout',
  },
  {
    title: 'Placement & Problem Solving',
    description:
      'Continuously strengthening data structures, algorithms, and full-stack architecture skills for software engineering roles.',
    iconKey: 'compass',
  },
];

export const SKILLS_LIST = [
  {
    name: 'Java',
    category: 'Backend',
    focus: 'Object-oriented programming, collections, and core backend logic.',
    iconKey: 'coffee',
  },
  {
    name: 'Spring Boot',
    category: 'Backend',
    focus: 'RESTful APIs, layered architecture, and Spring Security integration.',
    iconKey: 'server',
  },
  {
    name: 'HTML',
    category: 'Frontend',
    focus: 'Semantic markup, accessible document structure, and clean SEO.',
    iconKey: 'code',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    focus: 'Responsive grid/flexbox layouts, modern variables, and UI polish.',
    iconKey: 'palette',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    focus: 'Interactive DOM workflows, asynchronous APIs, and ES6+ patterns.',
    iconKey: 'braces',
  },
  {
    name: 'React',
    category: 'Frontend',
    focus: 'Reusable component architecture, state management, and smooth UX.',
    iconKey: 'atom',
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    focus: 'Relational schema design, SQL queries, and persistent data modeling.',
    iconKey: 'database',
  },
  {
    name: 'Git',
    category: 'Version Control',
    focus: 'Branching workflows, clean commit history, and collaborative tracking.',
    iconKey: 'gitBranch',
  },
  {
    name: 'GitHub',
    category: 'Collaboration',
    focus: 'Remote repository management, code reviews, and project hosting.',
    iconKey: 'github',
  },
];

export const FEATURED_PROJECT = {
  title: 'Civiconnect',
  badge: 'Featured Project',
  status: 'Java 21 • Spring Boot Full Stack',
  shortDescription:
    'A civic issue reporting and management platform connecting citizens with administrators to report, manage, and track public infrastructure issues.',
  description:
    'Civiconnect is a civic issue reporting and management platform that connects citizens with administrators. Citizens can report public infrastructure problems, while administrators can manage reports and track their progress.',
  keyFeatures: [
    {
      text: 'Citizen registration and authentication.',
      iconKey: 'userCheck',
    },
    {
      text: 'JWT-based authentication and role-based authorization.',
      iconKey: 'shield',
    },
    {
      text: 'Civic issue reporting with image uploads.',
      iconKey: 'imagePlus',
    },
    {
      text: 'Issue categories: Roads, Streetlights, Garbage, Water, Traffic and Other.',
      iconKey: 'tags',
    },
    {
      text: 'Admin dashboard for managing reported issues.',
      iconKey: 'dashboard',
    },
    {
      text: 'Issue status tracking.',
      iconKey: 'activity',
    },
    {
      text: 'Event calendar.',
      iconKey: 'calendar',
    },
    {
      text: 'Email notification system using Spring Application Events and JavaMailSender.',
      iconKey: 'mailCheck',
    },
  ],
  technologies: [
    'Java 21',
    'Spring Boot',
    'Spring Security',
    'JWT',
    'Spring Data JPA',
    'PostgreSQL',
    'HTML',
    'CSS',
    'JavaScript',
  ],
  architecture: [
    {
      title: 'JWT Authentication & Role-Based Authorization',
      text: 'Spring Security with stateless JWT authentication and role-based access control separating citizen and administrator workflows.',
      iconKey: 'shield',
    },
    {
      title: 'Image Uploads & Issue Management',
      text: 'Civic issue reporting supporting image uploads, issue categorization, and PostgreSQL persistence via Spring Data JPA.',
      iconKey: 'database',
    },
    {
      title: 'Event-Driven Email Notifications',
      text: 'Automated email notification system implemented with Spring Application Events and JavaMailSender.',
      iconKey: 'mailCheck',
    },
    {
      title: 'Admin Dashboard & Event Calendar',
      text: 'Admin dashboard for managing reported issues, tracking issue status progress, and viewing the event calendar.',
      iconKey: 'server',
    },
  ],
};

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'chandrukamatchi0@gmail.com',
    href: 'mailto:chandrukamatchi0@gmail.com',
    isExternal: false,
    iconKey: 'mail',
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/Chandru-Muthu',
    href: 'https://github.com/Chandru-Muthu',
    isExternal: true,
    iconKey: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/your-profile (Placeholder)',
    href: 'https://linkedin.com/',
    isExternal: true,
    iconKey: 'linkedin',
  },
];
