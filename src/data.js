export const LINKS = {
  linkedin: 'https://linkedin.com/in/vishakan-s',
  github: 'https://github.com/vishakan79',
  leetcode: 'https://leetcode.com/u/5gEMKyWF81',
  email: 'vishakansundararaj@gmail.com',
  phone: '+91 79042 18754',
  phoneHref: 'tel:+917904218754',
  location: 'Kovilpatti, Tamil Nadu',
};

export const NAV = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
];

export const ROTATING = [
  'Spring Boot APIs',
  'React frontends',
  'AI features with LLMs',
  'CI/CD pipelines on AWS',
];

export const ABOUT = [
  'I am a Full Stack Engineer and AI Engineer with AWS and DevOps skills. I build secure, scalable applications with Java, Spring Boot, React and PostgreSQL, add LLM features, and ship them with CI/CD pipelines.',
  'I moved into software from Electronics and Communication Engineering (B.E., CGPA 8.1). That background taught me to debug systems end to end, and I keep sharpening it by solving 250+ data structures and algorithms problems.',
  'Recent work includes Nitpick, an AI code reviewer for GitHub pull requests, and ServicePro, a role-based field service platform with live tracking and AI triage. Both are deployed and live.',
  'I am looking for Full Stack Engineer, AI Engineer or AWS DevOps roles where I can contribute to real products and keep growing.',
];

export const COMPETENCIES = [
  'Java 21, Spring Boot, Spring Security and REST APIs',
  'JWT authentication, role-based access control and email OTP verification',
  'LLM features with Groq and Gemini: request triage, assistants and email generation',
  'Queues and real time: RabbitMQ, Redis and WebSockets',
  'PostgreSQL and MySQL with Flyway, Spring Data JPA and Hibernate',
  'CI/CD with GitHub Actions, AWS EC2 deployments, Vercel and Render',
  'Solved 250+ data structures and algorithms problems',
  '1st prize at the Kalasalingam University Ideathon, 2024',
];

export const STATS = [
  ['6', 'Live projects'],
  ['2', 'Internships'],
  ['250+', 'DSA problems solved'],
  ['8.1', 'CGPA'],
];

export const SKILLS = [
  { title: 'Languages', color: 'cyan', items: ['Java', 'C', 'Python'] },
  { title: 'Backend', color: 'blue', items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'JWT', 'REST APIs', 'Spring Data JPA', 'Hibernate', 'Spring WebClient', 'WebSockets', 'RabbitMQ', 'Redis'] },
  { title: 'Frontend', color: 'green', items: ['HTML', 'CSS', 'JavaScript (basics)', 'React.js (basics)', 'Tailwind CSS', 'Material-UI'] },
  { title: 'Databases', color: 'pink', items: ['MySQL', 'Neon (PostgreSQL)'] },
  { title: 'AI Engineering', color: 'violet', items: ['Groq LLM API', 'Gemini API', 'AI request triage', 'Server-side LLM proxy'] },
  { title: 'Cloud and DevOps', color: 'orange', items: ['AWS (EC2, S3, VPC, IAM, RDS)', 'CI/CD with GitHub Actions', 'Vercel', 'Render'] },
  { title: 'Developer Tools', color: 'red', items: ['Git', 'GitHub', 'Maven', 'IntelliJ IDEA', 'Postman'] },
  { title: 'Core Concepts', color: 'teal', items: ['OOP', 'Data Structures and Algorithms', 'Java Collections', 'Exception Handling', 'Networking Basics'] },
];

export const PROJECTS = [
  {
    slug: 'nitpick',
    color: 'cyan',
    title: 'Nitpick',
    kind: 'AI code review for GitHub pull requests',
    desc: 'Reviews every pull request automatically. A webhook verified with HMAC-SHA256 queues the job through RabbitMQ to a worker that combines a Groq LLM with a static scanner for SQL injection and N+1 queries, then posts comments on the exact lines and a quality score. Postgres is the queue of record with SKIP LOCKED retries, so no review is lost if the broker is down.',
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'RabbitMQ', 'Redis', 'Groq AI', 'React', 'Tailwind CSS', 'Docker', 'GitHub Actions', 'Vercel', 'Render'],
    live: 'https://nitpick-omega.vercel.app',
    github: 'https://github.com/vishakan79/nitpick',
  },
  {
    slug: 'servicepro',
    color: 'violet',
    title: 'ServicePro',
    kind: 'Field service management platform',
    desc: 'Covers the flow from service request to assignment, work order, parts and invoice, with role-based access for 5 roles. Groq LLMs run behind a server-side proxy for AI request triage, technician assignment and an assistant chat. Secured with Spring Security, JWT refresh cookies and email OTP, with live technician tracking over WebSockets. A GitHub Actions pipeline cut API cold start from about 190 s to 18 s.',
    stack: ['Java 21', 'Spring Boot', 'JWT', 'React', 'TypeScript', 'PostgreSQL', 'AWS EC2', 'Docker', 'GitHub Actions', 'Groq AI', 'Vercel'],
    live: 'https://servicepro-five.vercel.app',
    github: 'https://github.com/vishakan79/servicepro',
  },
  {
    slug: 'email-ai-reactor',
    color: 'green',
    title: 'Email AI Reactor',
    kind: 'AI email assistant with Gemini integration',
    desc: 'A full-stack assistant that uses Gemini AI to write context-aware, tone-specific email replies in real time. Spring Boot REST APIs call Gemini through Spring WebClient, with a Material-UI frontend and a companion Chrome Extension. Tested by 5+ users.',
    stack: ['Java', 'Spring Boot', 'REST APIs', 'React', 'Gemini AI', 'Vercel'],
    live: 'https://smart-email-writter.vercel.app',
  },
  {
    slug: 'linklytics',
    color: 'orange',
    title: 'Linklytics',
    kind: 'Secure URL shortener with click analytics',
    desc: 'Users sign in and track how their short links perform. Spring Security and JWT protect the endpoints, and Spring Data JPA with Hibernate over MySQL stores URL mappings and click tracking across 100+ links. REST APIs follow a Controller-Service-Repository design and were validated with Postman.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Hibernate', 'MySQL', 'React', 'Vercel'],
    live: 'https://linklytics-pied.vercel.app',
  },
  {
    slug: 'greennest',
    color: 'green',
    title: 'GreenNest Living',
    kind: 'Guest house management application',
    desc: 'Runs a shared guest house from one place. Residents report issues with a photo and follow them to a resolution, see bed availability, use the washing machine queue and check the kitchen cleaning schedule, including date-change requests. Admins approve new accounts, assign the weekly cleaning person, verify photo proof, forward issues to HR and edit the house location and caretaker details. Resident and admin logins are separate, and the theme follows light or dark mode.',
    stack: ['React', 'React Router', 'REST API', 'Role-based access', 'Dark mode', 'Vercel'],
    live: 'https://greennest-guesthouse-frontend.vercel.app',
  },
  {
    slug: 'door-access',
    color: 'cyan',
    title: 'Door Access',
    kind: 'Employee door locking access management',
    desc: 'An admin console for RFID door locks. It holds the employee directory with each RFID card and door, and lets an admin allow or block access with a switch per row or for many employees at once, with a confirmation before blocking. The dashboard shows employee and access totals, and the log lists every card tap with who, which door, when and the result. Forms check duplicate employee IDs and RFID numbers while typing, and attendance records are left untouched.',
    stack: ['React', 'REST API', 'RFID', 'Admin dashboard', 'Vercel'],
    live: 'https://door-access-tau.vercel.app',
  },
];

export const EXPERIENCE = [
  {
    role: 'Application Engineer Intern',
    org: 'Signals and Systems Pvt Ltd',
    when: 'Apr 2026 to Jun 2026',
    points: ['4 April 2026 to 6 June 2026.'],
  },
  {
    role: 'Web Development Intern (Remote)',
    org: 'Bluon Tech',
    when: 'Jun 2023 to Sep 2023',
    points: [
      'Built 8+ responsive, cross-browser web pages with HTML, CSS, JavaScript and React.js, improving UI consistency across devices.',
      'Delivered 5 feature enhancements to a live production website with a remote engineering team.',
      'Used Git/GitHub pull requests for code review across a remote team.',
    ],
  },
];

export const EDUCATION = [
  {
    title: 'B.E. in Electronics and Communication Engineering',
    school: 'P.S.R Engineering College',
    place: 'Sivakasi, Tamil Nadu',
    when: '2023 - 2026',
    badge: 'CGPA: 8.1 / 10',
  },
  {
    title: 'Diploma in Electronics and Communication Engineering',
    school: 'P.S.R Polytechnic College',
    place: 'Sivakasi, Tamil Nadu',
    when: '2020 - 2023',
    badge: 'Percentage: 85%',
  },
];

export const CERTS = [
  ['JV', 'Java Core', 'Udemy', 'cyan'],
  ['JS', 'JavaScript', 'Udemy', 'orange'],
  ['PY', 'Python', 'Skills India', 'green'],
  ['FS', 'Full Stack Java Developer', 'Udemy', 'blue'],
  ['DSA', 'Data Structures and Algorithms', 'Take U Forward', 'pink'],
  ['LLD', 'LLD, Networking and DBMS', 'Take U Forward', 'violet'],
  ['AWS', 'Cloud AWS', 'Udemy', 'red'],
];

export const ACHIEVEMENTS = [
  ['1st Prize, Ideathon', 'Kalasalingam University, Aug 2024. Presented an Advanced Electric Vehicle Charging Technology solution.'],
  ['Participant, Wonders of AI Hackathon', 'Kalasalingam University, Aug 2024. Built AI-based solutions in a 24-hour team hackathon.'],
  ['250+ DSA problems solved', 'Practised data structures and algorithms regularly on LeetCode.'],
];

export const WHAT = [
  ['01', 'Full Stack Engineering', 'Spring Boot APIs with JWT security and React frontends, built as clean Controller-Service-Repository layers over PostgreSQL and MySQL.'],
  ['02', 'AI Engineering', 'LLM features with Groq and Gemini behind a server-side proxy: request triage, technician assignment, assistants and email generation.'],
  ['03', 'Cloud and DevOps', 'CI/CD with GitHub Actions, deployments on AWS EC2 with S3, VPC, IAM and RDS, plus Vercel and Render. ServicePro API cold start fell from about 190 s to 18 s.'],
  ['04', 'Problem Solving', '250+ data structures and algorithms problems solved, with LLD, networking and DBMS fundamentals from Take U Forward.'],
];

export const BRAND = 'Vishakan';

export const SOFT = [
  ['🧩', 'Problem Solving', 'Breaks big problems into small testable steps and debugs end to end.'],
  ['🤝', 'Team Collaboration', 'Works through pull requests and code reviews with remote teams.'],
  ['💬', 'Clear Communication', 'Explains technical choices in plain words to teammates and users.'],
  ['⚡', 'Quick Learner', 'Picks up new tools fast, from LLM APIs to AWS services.'],
  ['🎯', 'Ownership', 'Takes a feature from idea to a deployed, working product.'],
  ['🔁', 'Adaptability', 'Moved from electronics into software and keeps growing across the stack.'],
  ['🛡️', 'Security Mindset', 'Builds with JWT, role-based access and verified webhooks by default.'],
  ['⏱️', 'Time Management', 'Balances internships, projects and DSA practice on a steady routine.'],
];

export const ROUTES = [
  { id: 'home', path: '/', label: 'Home', title: '00 // Overview' },
  { id: 'dossier', path: '/dossier', label: 'Dossier', title: '01 // Engineering Dossier' },
  { id: 'projects', path: '/projects', label: 'Projects', title: '02 // Selected Systems' },
  { id: 'stack', path: '/stack', label: 'Stack', title: '03 // Capabilities and Stack' },
  { id: 'certs', path: '/certs', label: 'Certs', title: '04 // Credentials' },
  { id: 'contact', path: '/contact', label: 'Contact', title: '05 // Contact and Dispatch' },
];

export const FOCUS = {
  fullstack: {
    label: 'FULL-STACK', badge: 'SPRING BOOT + REACT', headline: 'JAVA 21 • SPRING BOOT • REACT',
    detail: 'Secure REST APIs with JWT and role-based access, React frontends, PostgreSQL and MySQL persistence.',
    metric: '6 LIVE APPS', nodes: ['Java 21', 'Spring Boot', 'React', 'PostgreSQL'],
  },
  ai: {
    label: 'AI SYSTEMS', badge: 'LLM FEATURES', headline: 'GROQ • GEMINI • AI TRIAGE',
    detail: 'LLM features behind a server-side proxy: pull request review, request triage, assistants and email replies.',
    metric: 'NITPICK + SERVICEPRO', nodes: ['Groq', 'Gemini', 'RabbitMQ', 'Redis'],
  },
  devops: {
    label: 'AWS + DEVOPS', badge: 'CI/CD', headline: 'AWS • GITHUB ACTIONS • VERCEL',
    detail: 'EC2 deployments with S3, VPC, IAM and RDS, and GitHub Actions pipelines. ServicePro API cold start fell from about 190 s to 18 s.',
    metric: '190 s TO 18 s', nodes: ['EC2', 'S3', 'GitHub Actions', 'Render'],
  },
};

export const TICKER = ['FULL-STACK', 'AI SYSTEMS', 'SPRING BOOT', 'REACT', 'AWS', 'CI/CD', 'POSTGRESQL', 'LLM'];
