import { Skill, Education, Project, Certification } from './types';

export const personalInfo = {
  name: 'TALADA BHAGYA LAKSHMI',
  title: 'CSE-AI Student',
  subtitles: ['Python & Java Enthusiast', 'Aspiring Artificial Intelligence Professional'],
  tagline: 'Passionate about AI, Natural Language Processing, Web Development, and complex Algorithmic Problem Solving.',
  aboutText: [
    'I am a Computer Science & Engineering (Artificial Intelligence) student at Vignan\'s Institute of Engineering for Women. I am passionately focused on learning and applying state-of-the-art technologies, building innovative projects, and elevating my software engineering and critical problem-solving skills.',
    'My immediate professional objective is to begin a successful research-oriented or commercial software engineering career, delivering real-world impacts in the AI domain.'
  ],
  profileImage: '/src/assets/images/profile_avatar_1781502446886.jpg',
  contact: {
    email: 'bhagyalakshmi7796@gmail.com',
    phone: '+91 91779 6xxxx',
    location: 'Visakhapatnam, Andhra Pradesh, India',
    linkedin: 'https://www.linkedin.com/in/bhagya-lakshmi-3520352b8',
    github: 'https://github.com/bhagya2627',
  },
};

export const skillsData: Skill[] = [
  {
    name: 'Python',
    category: 'programming',
    level: 92,
    iconName: 'PythonIcon',
    description: 'Expert coding, automated script setups, data analysis packages, machine learning models, and NLP pipelines.'
  },
  {
    name: 'Java',
    category: 'programming',
    level: 85,
    iconName: 'CoffeeIcon',
    description: 'Object-Oriented Programming (OOP) architectures, clean modular encapsulation, and general-purpose development.'
  },
  {
    name: 'C Programming',
    category: 'programming',
    level: 80,
    iconName: 'CodeIcon',
    description: 'Fundamental structural logic, algorithmic puzzle solving, memory allocation arrays, and technical syntax basics.'
  },
  {
    name: 'Data Structures',
    category: 'development',
    level: 88,
    iconName: 'GitBranchIcon',
    description: 'Optimal linear and non-linear data representation (Linked Lists, Stack collections, Trees, and Sorting searches).'
  },
  {
    name: 'Object-Oriented Programming',
    category: 'development',
    level: 90,
    iconName: 'CpuIcon',
    description: 'Polymorphism interfaces, solid abstract patterns, constructor structures, and class hierarchy engineering.'
  },
  {
    name: 'SQL / MySQL (Basics)',
    category: 'programming',
    level: 85,
    iconName: 'DatabaseIcon',
    description: 'Relational table structure designing, basic querying, nested select statements, and structural schema layouts.'
  },
  {
    name: 'Machine Learning',
    category: 'development',
    level: 84,
    iconName: 'BrainCircuitIcon',
    description: 'Data classification pipelines, feature cleaning layouts, model evaluation matrices, and prediction estimators.'
  },
  {
    name: 'Natural Language Processing (NLP)',
    category: 'development',
    level: 82,
    iconName: 'MessageSquareTextIcon',
    description: 'Tokenization workflows, TF-IDF vectorizers, text likeness comparison using Cosine Similarity, and BERT semantic models.'
  },
  {
    name: 'Visual Studio Code',
    category: 'tools',
    level: 95,
    iconName: 'TerminalIcon',
    description: 'Advanced editor config, syntax helper extensions, local runtime shell terminal usage, and rapid versioning control workflows.'
  },
  {
    name: 'Microsoft Word',
    category: 'tools',
    level: 94,
    iconName: 'FileTextIcon',
    description: 'Professional document creation, corporate template formatting, structural layouts, and academic reporting.'
  }
];

export const educationTimeline: Education[] = [
  {
    institution: "Vignan's Institute of Engineering for Women",
    qualification: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
    duration: '2023 – Present',
    description: 'Developing core competence in AI models, machine learning algorithms, database systems, web programming, and complex data structures.',
    grade: 'CGPA: 8.20/10',
    achievements: [
      'Active member of the AI Research & Development Student Club.',
      'Core contributor to institutional semantic projects.'
    ]
  },
  {
    institution: 'Chaitanya Junior College for Girls',
    qualification: 'Intermediate Education',
    duration: '2021 – 2023',
    description: 'Specialized focus in Mathematics, Physics, and Chemistry (MPC) with a strong analytical foundation.',
    grade: 'Percentage: 89.7%',
    achievements: ['Ranked in the top percentage of the college science stream.']
  },
  {
    institution: 'Prathibha School',
    qualification: 'School Education',
    duration: 'Completed 2021',
    description: 'Secondary School Education focusing on multi-disciplinary curriculum, math contests, and fundamental laboratory layouts.',
    grade: 'Percentage: 99.6%',
    achievements: ['Excelled with top highest scores in mathematics and physical sciences board examinations.']
  }
];

export const internshipDetail = {
  role: 'Artificial Intelligence & Machine Learning Intern',
  company: 'Datavalley India Pvt. Ltd.',
  location: 'Vijayawada (Remote/Hybrid)',
  duration: 'Academic Term Intern',
  description: [
    'Learned core AI and Machine Learning concepts.',
    'Implemented basic machine learning models.',
    'Gained exposure to real-world AI applications.'
  ]
};

export const projectsData: Project[] = [
  {
    title: 'AI-Based Exam Paper Evaluator',
    description: 'NLP-powered system that automatically evaluates subjective answers using TF-IDF, Cosine Similarity, and BERT.',
    longDescription: 'Developed an NLP-powered system that automatically evaluates subjective answers using TF-IDF, Cosine Similarity, and BERT. Built a Streamlit application with role-based access for Teachers, Students, and Administrators.',
    image: 'https://files.catbox.moe/le0i7t.png',
    tags: ['Python', 'NLP', 'TF-IDF', 'BERT', 'Streamlit'],
    links: {
      github: 'https://github.com/bhagya2627/exam-paper-evaluator',
      demo: 'https://lovable.dev/projects/b30730db-5de8-41f2-bcab-273429595f88',
    },
    features: [
      'Developed NLP-powered subjective answer comparison using TF-IDF vectors.',
      'Implemented deep BERT transformers modeling syntax logic to evaluate semantic similarity.',
      'Built interactive Streamlit interfaces serving custom role logins for admin, tutor, and students.'
    ]
  },
  {
    title: 'Soil Depictor',
    description: 'Smart crop recommendation system that helps farmers identify suitable crops based on soil and location data.',
    longDescription: 'Developed a multilingual crop recommendation system that helps farmers identify suitable crops based on soil type and location. Includes graphical crop suitability analysis and support for Telugu, Hindi, and English.',
    image: '/src/assets/images/project_soil_1781502467297.jpg',
    tags: ['HTML', 'CSS', 'Node.js'],
    links: {
      github: 'https://github.com/bhagya2627/soil-depictor',
      demo: '#',
    },
    features: [
      'Predictive analytics using multi-parameter soil classifiers.',
      'Multilingual interface with built-in translations for Telugu, Hindi, and English.',
      'Interactive graphical dashboards of suitability thresholds.'
    ]
  },
  {
    title: 'TrendCart',
    description: 'E-commerce website with a user-friendly interface and product management features.',
    longDescription: 'An e-commerce web application that provides a modern online shopping experience with product browsing, responsive design, and user-friendly navigation.',
    image: '/src/assets/images/project_ecommerce_1781502482797.jpg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: {
      github: 'https://trend-cart-three.vercel.app/',
      demo: '#',
    },
    features: [
      'Instantly responsive shopping basket with animated count toggles.',
      'Fluid page scrolling category filtering and search optimization.',
      'Client-side persistent shopping simulation.'
    ]
  },
  {
    title: 'The Blue Eyes',
    description: 'Event decoration and event management website showcasing decoration services and event planning solutions.',
    longDescription: 'An event decoration and event management website designed to showcase decoration services, event planning packages, and customer engagement features.',
    image: 'https://files.catbox.moe/761dkz.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: {
      github: 'https://the-blue-eyes.vercel.app/',
      demo: '#',
    },
    features: [
      'Interactive decorative showcase with layout category selectors.',
      'Artistic visual grids presenting thematic planning galleries.',
      'Polished responsive design with micro-interaction hover states.'
    ]
  },
  {
    title: 'Choco Rocks',
    description: 'Chocolate-themed website with attractive UI design and product presentation.',
    longDescription: 'A chocolate-themed business website featuring product showcases, attractive UI design, responsive layouts, and interactive user experience.',
    image: '/src/assets/images/project_choco_1781502516167.jpg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: {
      github: 'https://choco-rocks.vercel.app/',
      demo: '#',
    },
    features: [
      'Stunning parallax scroll effects spotlighting premium truffles.',
      'Dynamic ingredient-to-energy metric toggle interactive calculator.',
      'Flawless responsive grid for tablets and mobile viewports.'
    ]
  },
  {
    title: 'CIVITAS AI',
    description: 'An AI-powered legal document simplifier that parses complex legalese into clear, understandable summaries using NLP and BERT architectures.',
    longDescription: 'A state-of-the-art NLP solution designed to parse dense, convoluted legal contracts, terms of service, or agreements. Built with Python, NLP transformers, and advanced BERT semantic mapping to extract key obligations, potential risks, and simplify text into highly readable, plain-language bullet points.',
    image: '/src/assets/images/civitas_ai_project_1781516466936.jpg',
    tags: ['Python', 'NLP', 'BERT', 'Transformers', 'FastAPI'],
    links: {
      github: 'https://github.com/bhagya2627/civitas-ai-legal-simplifier',
      demo: 'https://lovable.dev/projects/4c26147c-d32c-4848-84b0-64a4b49ee957',
    },
    features: [
      'Processes multi-page legal PDFs and identifies high-risk clauses or binding commitments automatically.',
      'Employs core NLP tokenization, dependency parsing, and BERT semantic summarizers to re-write complex legalese.',
      'Presents interactive side-by-side legal document comparison highlighting original text versus simplified segments.'
    ]
  }
];

export const certificationsData: Certification[] = [
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    category: 'Artificial Intelligence',
    issuer: 'Oracle',
    description: 'Certified in AI fundamentals, machine learning, and Oracle Cloud AI services.',
    iconType: 'ai'
  },
  {
    name: 'Database Management Systems',
    category: 'Database Management',
    issuer: 'NPTEL',
    iconType: 'database'
  },
  {
    name: 'Software Engineering',
    category: 'Software Development',
    issuer: 'NPTEL',
    iconType: 'software'
  },
  {
    name: 'Full Stack Development',
    category: 'Web Development',
    issuer: 'Infosys Springboard',
    iconType: 'web'
  },
  {
    name: '24-Hour GEN-AI Hackathon',
    category: 'Artificial Intelligence',
    issuer: 'Institution Level',
    achievement: 'Participant',
    iconType: 'ai'
  },
  {
    name: 'AI-Based Ideathons',
    category: 'Artificial Intelligence & Innovation',
    issuer: 'Institution Level',
    achievement: 'Participant',
    iconType: 'idea'
  }
];
