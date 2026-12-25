// ============================================================
// PERSONAL INFORMATION
// ============================================================

export const personal = {
  name: 'Vinay Kumar',
  role: 'Java Backend Developer',
  city: 'Bengaluru, India',
  location: 'Bengaluru, Karnataka, India',
  email: 'kvinay7221@gmail.com',
  phone: '+919065934001',
  github: 'https://github.com/vi362',
  githubUser: 'vi362',
  linkedin: 'https://www.linkedin.com/in/vinay-kumar-546a35253/',
  resumeId: '1XL2ZQqJ98hfoAc31ZLaTUi_uqLOcIf_Z',
  resumeUpdated: null as string | null,
};

// ============================================================
// SHARED TYPES
// ============================================================

export interface MediaItem {
  title: string;
  type: 'image' | 'document' | 'link';
  url: string;
}

export interface Project {
  name: string;
  repo: string;
  kind: string;
  filters: string[];
  stack: string[];
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  implementation: string;
  challenge: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  employmentType: string;
  location: string;
  locationType: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string[];
  skills: string[];
  media: MediaItem[];
  organizationUrl: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  school: string;
  board?: string;
  location: string;
  startDate: string;
  endDate: string;
  grade: string;
  activities: string[];
  relevantCoursework: string[];
  description: string;
  media: MediaItem[];
}

export interface Certification {
  name: string;
  issuer: string;
  issueDate?: string;
  expirationDate?: string | null;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
  media?: MediaItem[];
  preview?: string;
  verification?: string;
}

export interface Achievement {
  title: string;
  detail: string;
  source?: string;
}

// ============================================================
// NAVIGATION
// ============================================================

export const navigation = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Education',
  'Certifications',
  'Achievements',
  'Engineering',
  'Contact',
] as const;

// ============================================================
// TECHNICAL SKILLS
// ============================================================

export const skillGroups = {
  Languages: [
    'Java',
    'Python',
    'SQL',
  ],

  Fundamentals: [
    'Object-Oriented Programming',
    'Data Structures & Algorithms',
    'Java Collections Framework',
    'Exception Handling',
    'Multithreading & Concurrency',
    'Java 8+ Features',
    'JVM Architecture',
    'Operating Systems',
    'Computer Networks',
    'Database Management Systems',
    'SOLID Principles',
    'Design Patterns',
  ],

  'Java & Spring Core': [
    'Core Java',
    'Spring Core',
    'Spring Boot',
    'Spring Annotations',
    'Dependency Injection',
    'Spring Bean Lifecycle',
    'Spring AOP',
    'Spring Boot Auto Configuration',
    'Spring MVC',
    'Spring Validation',
    'Spring Data JPA',
    'Spring Security',
  ],

  'Backend Development': [
    'REST APIs',
    'RESTful Web Services',
    'JDBC',
    'JPA',
    'Hibernate',
    'JPQL',
    'Microservices',
    'Monolithic Architecture',
    'API Versioning',
    'Request Validation',
  ],

  'Spring AI & Generative AI': [
    'Spring AI',
    'Generative AI',
    'Large Language Models (LLMs)',
    'OpenAI API',
    'ChatClient API',
    'Prompt Engineering',
    'Retrieval-Augmented Generation (RAG)',
    'LLM Integration',
    'Embeddings',
    'Vector Databases',
    'Semantic Search',
    'AI Function Calling',
    'Structured AI Output',
    'AI Agents',
  ],

  'AI & Machine Learning': [
    'Machine Learning',
    'Supervised Learning',
    'Unsupervised Learning',
    'Regression',
    'Classification',
    'Clustering',
    'Feature Engineering',
    'Model Evaluation',
    'Hyperparameter Tuning',
    'Predictive Modeling',
    'Scikit-learn',
    'NumPy',
    'Pandas',
  ],

  'Deep Learning & Computer Vision': [
    'Deep Learning',
    'Artificial Neural Networks (ANN)',
    'Convolutional Neural Networks (CNN)',
    'Computer Vision',
    'Natural Language Processing (NLP)',
    'Transfer Learning',
    'PyTorch',
    'OpenCV',
    'Model Training & Evaluation',
    'Matplotlib',
  ],

  'Persistence & Databases': [
    'MySQL',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'Database Normalization',
    'Database Indexing',
    'Query Optimization',
    'ACID Properties',
    'Database Transactions',
    'Connection Pooling',
    'Criteria API',
  ],

  'API Development & Documentation': [
    'REST API Design',
    'Swagger / OpenAPI',
    'Postman',
    'JSON',
    'HTTP & HTTPS',
    'API Documentation',
    'API Integration',
  ],

  Security: [
    'Spring Security',
    'JWT Authentication',
    'OAuth 2.0',
    'Role-Based Access Control (RBAC)',
    'Password Hashing',
    'API Security',
    'OWASP Top 10',
    'Secure Coding Practices',
  ],

  Messaging: [
    'Apache Kafka',
    'RabbitMQ',
    'Event-Driven Architecture',
    'Asynchronous Processing',
  ],

  Testing: [
    'JUnit 5',
    'Mockito',
    'Unit Testing',
    'Integration Testing',
    'Test-Driven Development',
    'Testcontainers',
  ],

  'Architecture & System Design': [
    'System Design',
    'Low-Level Design (LLD)',
    'High-Level Design (HLD)',
    'Layered Architecture',
    'Clean Architecture',
    'Distributed Systems',
    'Scalability & Reliability',
    'Microservices Architecture',
  ],

  'Cloud & DevOps': [
    'AWS',
    'AWS EC2',
    'AWS S3',
    'Docker',
    'Docker Compose',
    'Kubernetes',
    'Jenkins',
    'GitHub Actions',
    'CI/CD',
    'Linux',
    'Nginx',
    'Containerization',
  ],

  Tools: [
    'Git',
    'GitHub',
    'Eclipse',
    'IntelliJ IDEA',
    'Postman',
    'Maven',
    'Git Bash',
    'Linux CLI',
    'pgAdmin',
    'Redis CLI',
    'SonarQube',
    'JMeter',
  ],
} as const;

// Technologies with practical application.
// Keep this list limited to technologies you can confidently demonstrate.

export const applied = new Set<string>([
  'Python',
  'REST APIs',
  'MySQL',
]);

// ============================================================
// SOFT SKILLS
// ============================================================

export const softSkills = [
  [
    'Problem-Solving',
    'Break ambiguous problems into smaller, testable steps.',
  ],
  [
    'Analytical Thinking',
    'Look for evidence before drawing conclusions.',
  ],
  [
    'Communication',
    'Describe decisions, constraints, and trade-offs clearly.',
  ],
  [
    'Team Collaboration',
    'Share context early and welcome feedback.',
  ],
  [
    'Adaptability',
    'Revisit the approach as new information arrives.',
  ],
  [
    'Time Management',
    'Prioritize work and set realistic milestones.',
  ],
  [
    'Continuous Learning',
    'Build small experiments to make concepts concrete.',
  ],
  [
    'Leadership',
    'Help a team align on goals and next steps.',
  ],
  [
    'Critical Thinking',
    'Question assumptions and verify expected behavior.',
  ],
] as const;

// ============================================================
// PROJECT FILTERS
// ============================================================

export const projectFilters = [
  'All Projects',
  'Java',
  'Spring Boot',
  'Backend',
  'Microservices',
  'AI / ML',
  'Python',
] as const;

// ============================================================
// PROJECTS
// ============================================================

export const projects: Project[] = [
  {
    name: 'BookMart',
    repo: 'BookMart',
    kind: 'Backend',
    filters: ['Backend'],
    stack: [
      'Node.js',
      'Express',
      'MySQL',
      'Socket.io',
    ],
    overview:
      'A campus marketplace for buying, selling, and reselling college textbooks.',
    problem:
      'Students need a local way to find textbooks and coordinate purchases.',
    solution:
      'A mobile marketplace with searchable listings, location-based browsing, and buyer–seller chat.',
    architecture:
      'Expo mobile client → Express API → Sequelize / MySQL, with Socket.io for chat.',
    implementation:
      'The README documents JWT login, image uploads, search, and real-time messaging.',
    challenge:
      'Development across devices is handled through a configurable server address.',
  },

  {
    name: 'Nyaya AI',
    repo: 'NyayaAI',
    kind: 'AI / ML',
    filters: ['AI / ML', 'Python', 'Backend'],
    stack: [
      'Python',
      'Django',
      'PostgreSQL',
      'React',
    ],
    overview:
      'A legal-document and semantic search platform using traditional NLP rather than an LLM.',
    problem:
      'Legal research and document lookup span multiple reference collections.',
    solution:
      'A searchable legal database with document processing and FIR templates.',
    architecture:
      'React frontend and mobile client → Django REST API → PostgreSQL and NLP models.',
    implementation:
      'The README describes JWT authentication, semantic search, PDF processing, and multilingual support.',
    challenge:
      'The documented search approach uses TF-IDF and semantic similarity to find relevant passages.',
  },

  {
    name: 'Aadhaar Enrolment Insights',
    repo: 'UIDAI-Aadhaar-Enrolment-Data-Analysis-Insights',
    kind: 'Data analysis',
    filters: ['Python'],
    stack: [
      'Python',
      'Pandas',
      'Jupyter',
      'Power BI',
    ],
    overview:
      'Exploratory analysis of public UIDAI enrolment and update datasets.',
    problem:
      'Data spread across files contains inconsistent geographic labels and irregular trends.',
    solution:
      'Consolidate records, normalize geographic labels, and visualize regional trends and anomalies.',
    architecture:
      'Public CSV files → Python cleaning and aggregations → notebook and dashboard visuals.',
    implementation:
      'The README describes age and regional groupings, heatmaps, and anomaly flags.',
    challenge:
      'Inconsistent state and district names are normalized before geographic comparisons.',
  },
];

// ============================================================
// PROFESSIONAL EXPERIENCE
// ============================================================

export const experience: ExperienceItem[] = [
  {
    title: 'Data Science Intern',
    organization: 'CAIES Foundation',
    employmentType: 'Internship',
    location: 'Patna, Bihar, India',
    locationType: '',
    startDate: 'July 2025',
    endDate: 'August 2025',
    currentlyWorking: false,

    description: [
      'Developed an air-quality analysis application using Streamlit and OpenAQ data.',
      'Analyzed PM2.5 measurements across 10+ cities.',
      'Implemented health-risk estimation and data interpretation features.',
      'Improved interpretation of air-quality information by approximately 30%, according to the supplied project information.',
    ],

    skills: [
      'Python',
      'Streamlit',
      'OpenAQ API',
      'Data Analysis',
    ],

    media: [],
    organizationUrl: '',
  },

  {
    title: 'Web Design and Development Wing Lead',
    organization: 'Techfest, Usha Martin University',
    employmentType: 'Leadership',
    location: 'Ranchi, Jharkhand, India',
    locationType: '',
    startDate: 'October 2025',
    endDate: 'November 2025',
    currentlyWorking: false,

    description: [
      'Led the Web Design and Development Wing.',
      'Contributed to the development of web portals.',
      'Supported website development and technical coordination.',
      'Collaborated with team members on web development activities.',
    ],

    skills: [
      'Web Development',
      'Team Leadership',
      'Technical Coordination',
      'Website Development',
    ],

    media: [],
    organizationUrl: '',
  },
];

// ============================================================
// EDUCATION
// ============================================================

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    school: 'Usha Martin University',
    location: 'Ranchi, Jharkhand, India',
    startDate: 'October 2022',
    endDate: 'June 2026',
    grade: '8.47 CGPA',

    activities: [
      'Data Manipulation',
      'Programming and Coding',
      'Technical Skill Development',
    ],

    relevantCoursework: [
      'Object-Oriented Programming',
      'Data Structures and Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Software Engineering',
      'Computer Organization and Architecture',
      'Artificial Intelligence',
    ],

    description: '',
    media: [],
  },

  {
    degree: 'Intermediate',
    field: 'Physics, Chemistry, Mathematics (PCM) and Computer Science with Python',
    school: 'Tender Heart Sr. Sec. School',
    board: 'CBSE',
    location: 'Tupudana, Ranchi, Jharkhand, India',
    startDate: '2020',
    endDate: '2022',
    grade: '',

    activities: [
      'Sports',
      'Communication',
    ],

    relevantCoursework: [
      'Physics',
      'Chemistry',
      'Mathematics',
      'Computer Science',
      'Python Programming',
      'English',
    ],

    description: '',
    media: [],
  },

  {
    degree: 'Matriculation',
    field: 'General Subjects',
    school: 'Montfort Sr. Sec. School',
    board: 'CBSE',
    location: 'Gumla, Jharkhand, India',
    startDate: '2012',
    endDate: '2020',
    grade: '',

    activities: [
      'Sports',
      'Painting',
    ],

    relevantCoursework: [
      'Social Science',
      'Science',
      'Mathematics',
      'English',
      'Hindi',
      'Information Technology',
    ],

    description: '',
    media: [],
  },
];

// ============================================================
// CERTIFICATIONS
// ============================================================

export const certifications: Certification[] = [
  {
    name: 'Cloud Computing Certification',
    issuer: 'NPTEL',
    issueDate: 'May 2026',
    expirationDate: null,
    credentialId: 'NPTEL26CS55S964500129',
    credentialUrl: '',
    skills: [
      'Cloud Computing',
    ],
    media: [],
    preview: '',
    verification: '',
  },

  {
    name: 'McKinsey.org Forward Program',
    issuer: 'McKinsey & Company',
    issueDate: '',
    expirationDate: null,
    credentialId: 'f38fba65-fa5e-46b5-be01-f728104f2978',
    credentialUrl: '',
    skills: [
      'Problem Solving',
    ],
    media: [],
    preview: '',
    verification: '',
  },
];

// ============================================================
// ACHIEVEMENTS
// ============================================================

export const achievements: Achievement[] = [];

// ============================================================
// RESUME LINKS
// ============================================================

export const resume = {
  view: `https://drive.google.com/file/d/${personal.resumeId}/view?usp=sharing`,

  preview: `https://drive.google.com/file/d/${personal.resumeId}/preview`,

  download: `https://drive.google.com/uc?export=download&id=${personal.resumeId}`,
};