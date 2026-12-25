// All text on the site, based on Shiva's resume.

export const site = {
  name: 'Shiva Patel.',
  title: 'Shiva Krishna | Software Engineer',
  role: 'Software Engineer',
  location: 'Hyderabad, Telangana',
};

export const nav = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'Software Engineer at Noventiq',
  headline: 'Engineering reliable',
  accent: 'AI & Software systems',
  intro:
    "Hi, I'm Shiva Krishna. I bring AI and solid software engineering together to turn complex problems into simple, reliable products, from first idea to launch.",
  action: 'See my projects',
  tags: ['LLMs', 'RAG', 'AI agents', 'MERN Stack', 'Microsoft Azure'],
};

export const quotes = {
  afterHero: 'From writing code to engineering intelligence.',
  afterProjects: 'Great engineering builds the foundation; AI gives it the intelligence.',
};

export const experience = {
  eyebrow: 'Career',
  headline: 'Where I have',
  accent: 'worked',
  intro: 'From building React interfaces as an intern to backend and cloud services today.',
  roles: [
    {
      title: 'Software Engineer',
      company: 'Noventiq Global AI Solutions · Bengaluru',
      period: 'Jul 2024 – Present',
      points: [
        'Designed and developed Owners ID, a QR-based lost and found platform, including its REST APIs, payments and database.',
        'Engineered backend services for Triops, an Azure network monitoring module.',
      ],
      tools: ['NestJS(node)', 'AZ Functions (Jobs)', 'MongoDB','MSSQL', 'Azure APIs', 'Cashfree'],
    },
    {
      title: 'Associate Software Engineer',
      company: 'Adiverse Technologies LLP · Hyderabad',
      period: 'Oct 2023 – Jan 2024',
      points: ['Worked on the frontend of Adhikrit, an educational platform, using React and Redux.'],
      tools: ['React', 'Redux','PostgreSQL', 'SQLite'],
    },
  ],
};

export const projects = {
  eyebrow: 'Projects',
  headline: 'Things I have',
  accent: 'built',
  intro: 'Three products I have worked on, and the parts I was responsible for.',
  items: [
    {
      title: 'Owners ID',
      stack: 'NestJS · MongoDB · Cashfree Payment Gateway',
      summary:
        'A QR-based lost and found platform. People buy unique QR codes and attach them to products, vehicles, pets and personal belongings.',
      points: [
        'Built scalable REST APIs with NestJS.',
        'Integrated Cashfree for subscription purchases and wallet top-ups.',
        'Implemented secure payment sessions, and webhooks that activate subscriptions.',
        'Designed subscription-based access to notifications and finder communication.',
        'Designed the MongoDB schema for users, subscriptions, transactions and QR assets.',
      ],
      madeAt: 'Noventiq Global AI Solutions',
    },
    {
      title: 'Triops',
      stack: 'NestJS · Node.js · Azure APIs',
      summary: 'An Azure network monitoring module that helps teams find and troubleshoot issues faster.',
      points: [
        'Integrated Azure APIs to monitor network paths, load balancers, application gateways, VPN gateways and VPN tunnels.',
        'Implemented health monitoring and metrics for availability, performance, downtime and failure reasons.',
      ],
      madeAt: 'Noventiq Global AI Solutions',
    },
    {
      title: 'Adhikrit',
      stack: 'React · Redux',
      summary:
        'An educational platform that streamlines student management from admission to results, and supports online classes.',
      points: [
        'Created an intuitive, responsive user interface with React.',
        'Implemented Redux to manage state across the application.',
      ],
      madeAt: 'Adiverse Technologies LLP',
    },
  ],
};

export const about = {
  eyebrow: 'About',
  headline: 'What I',
  accent: 'work with',
  // text: "I'm a software engineer with a master's degree in computer applications, specialised in AI and machine learning. My recent work is on the backend: APIs, payments, databases and Azure. I have also worked on the frontend with React. I'm AI-103 certified, and my AI skills cover LLMs, RAG and AI agents.",
  skills: [
    {
      label: 'AI',
      items: [
        'LLM fundamentals',
        'Transformers & tokenization',
        'Prompt engineering',
        'LLM API integration',
        'RAG',
        'AI agents',
        'Model Context Protocol (MCP)',
        'AI-assisted development',
      ],
    },
    { label: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'NestJS', 'Express'] },
    { label: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
    { label: 'Databases', items: ['MongoDB', 'MSSQL', 'SQLite'] },
    { label: 'Microsoft Azure', items: ['App Services', 'Functions', 'Blob Storage', 'Document Intelligence'] },
    { label: 'DevOps and tools', items: ['Azure DevOps CI/CD', 'Docker', 'Git', 'GitHub'] },
    { label: 'Foundations', items: ['Problem solving', 'Data structures', 'Algorithms'] },
  ],
};

export const education = {
  eyebrow: 'Education',
  headline: 'Where I have',
  accent: 'studied',
  schools: [
    { title: 'MCA, AI & ML', place: 'Lovely Professional University, Punjab', year: '2025', result: '70%' },
    {
      title: 'Bachelor of Science, Computer Science',
      place: 'Chaitanya Deemed To Be University, Telangana',
      year: '2022',
      result: '8.1',
    },
    { title: '12th', place: 'Telangana State Board', year: '2019', result: '90.4%' },
    { title: '10th', place: 'State Board of Secondary Education, Telangana', year: '2017', result: '9.2 GPA' },
  ],
  certifications: [
    { code: 'AI-103', name: 'Azure AI Apps and Agents Developer Associate' },
    { code: 'AZ-900', name: 'Azure Fundamentals' },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  headline: "Let's work",
  accent: 'together',
  intro: 'Want to talk about a role, a project or an idea? Send me a message.',
  email: 'shivakrishnabandari59@gmail.com',
  phone: '+91 96522 96586',
  links: [
    { label: 'GitHub', href: 'https://github.com/Shivakrishna81' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shiva-krishna-bandari/' },
    { label: 'Instagram', href: 'https://www.instagram.com/shivaapatellll/' },
  ],
};
