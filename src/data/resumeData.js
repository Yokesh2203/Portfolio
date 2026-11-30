export const resumeData = {
  personal: {
    name: 'Yokesh J',
    initials: 'YJ',
    roles: ['Software Developer', 'Full Stack Developer', 'AI Engineer'],
    headline: 'Building full-stack web platforms and context-aware RAG systems.',
    phone: '6382636787',
    email: 'yokeshjayan@gmail.com',
    githubLabel: 'github.com/Yokesh2203',
    githubUrl: 'https://github.com/Yokesh2203',
    careerObjective:
      'Final-year B.Tech student in Artificial Intelligence and Data Science with hands-on experience in full-stack web development and RAG systems, seeking an entry-level Software Developer, Full Stack Developer, or AI Engineer role.',
    availability: 'Open to Entry-Level Software, Full Stack & AI Engineer Roles',
    graduationYear: 'Class of 2027',
  },

  highlights: [
    { label: 'Internships', value: '2', detail: 'RAG (ThisAI) & BI (AdroIT)' },
    { label: 'Featured Projects', value: '3', detail: 'Full-Stack & RAG Systems' },
    { label: 'B.Tech CGPA', value: '7.68 / 10', detail: 'Up to Semester V' },
    { label: 'Languages', value: '2', detail: 'English & Tamil' },
  ],

  architecturePipelines: [
    {
      id: 'rag',
      label: 'RAG Pipeline',
      badge: 'ThisAI · LangChain · FAISS',
      summary:
        'Document preprocessing, chunking, embedding generation, vector indexing, and context-aware retrieval for Q&A.',
      steps: [
        { title: 'Document Preprocessing', tech: 'Python · Text Chunking' },
        { title: 'Embedding Generation', tech: 'Vector Representations' },
        { title: 'Vector Indexing', tech: 'FAISS Semantic Search' },
        { title: 'Context-Aware Q&A', tech: 'LLM + LangChain' },
      ],
    },
    {
      id: 'fullstack',
      label: 'Full-Stack Web',
      badge: 'React.js · Flask · MongoDB',
      summary:
        'End-to-end applications handling authentication, customer orders, billing, kitchen workflows, and inventory via REST APIs.',
      steps: [
        { title: 'Responsive Client UI', tech: 'React.js · HTML · CSS' },
        { title: 'REST API & Auth Layer', tech: 'Flask · Python / Node.js' },
        { title: 'Order & Workflow Engine', tech: 'Billing · Inventory · Tracking' },
        { title: 'Document Persistence', tech: 'MongoDB · MySQL · SQLite' },
      ],
    },
    {
      id: 'analytics',
      label: 'BI & Analytics',
      badge: 'IBM Cognos · AdroIT',
      summary:
        'Interactive dashboards and analytical reporting to translate raw operational metrics into actionable business insights.',
      steps: [
        { title: 'Data Preparation', tech: 'Pandas · NumPy · SQL' },
        { title: 'Business Modeling', tech: 'IBM Cognos Analytics' },
        { title: 'Visual Dashboards', tech: 'Interactive Charts & KPIs' },
        { title: 'Analytical Reporting', tech: 'Data-Driven Decisions' },
      ],
    },
  ],

  experience: [
    {
      id: 'thisai-rag',
      role: 'RAG Intern',
      company: 'ThisAI',
      period: 'June 2026 – July 2026',
      mode: 'AI Engineering Internship',
      points: [
        'Developed a Retrieval-Augmented Generation (RAG) system for document question answering.',
        'Performed document preprocessing, text chunking, embedding generation, and semantic retrieval.',
        'Implemented vector indexing and context-aware information retrieval using Python.',
      ],
      stack: ['Python', 'RAG', 'Text Chunking', 'Embeddings', 'Vector Indexing', 'Semantic Retrieval'],
    },
    {
      id: 'adroit-cognos',
      role: 'IBM Cognos Analytics Intern',
      company: 'AdroIT Technologies Innovative Solutions',
      period: 'March 2026 – April 2026',
      mode: 'Virtual Internship',
      points: [
        'Completed a virtual internship focused on IBM Cognos Analytics and Business Intelligence.',
        'Created interactive dashboards and analytical reports to present business insights.',
        'Applied data visualization and reporting techniques to support data-driven decision-making.',
      ],
      stack: ['IBM Cognos Analytics', 'Business Intelligence', 'Data Visualization', 'Analytical Reporting'],
    },
  ],

  projects: [
    {
      id: 'cloud-kitchen',
      title: 'Cloud Kitchen Management System',
      category: 'Full-Stack',
      tagline: 'End-to-end operations platform for orders, kitchen workflows, inventory, and administration.',
      points: [
        'Built a full-stack platform for customer orders, kitchen workflows, inventory, and admin tasks.',
        'Implemented authentication, order tracking, and database management through REST APIs.',
      ],
      technologies: ['Flask', 'React.js', 'MongoDB'],
      architecture: [
        'Frontend interface built with React.js for customer ordering, order tracking, and admin controls',
        'REST API backend powered by Flask managing authentication, kitchen workflow states, and inventory updates',
        'MongoDB database storing user accounts, menu items, order lifecycles, and inventory records',
      ],
    },
    {
      id: 'rag-system',
      title: 'Retrieval-Augmented Generation (RAG) System',
      category: 'AI / RAG',
      tagline: 'AI-powered document Q&A engine combining semantic vector search with Large Language Models.',
      points: [
        'Built an AI-powered document Q&A system using Large Language Models and vector search.',
        'Implemented text chunking, embeddings, and semantic retrieval for context-aware responses.',
      ],
      technologies: ['Python', 'LangChain', 'FAISS'],
      architecture: [
        'Document ingestion and text chunking pipeline implemented in Python with LangChain',
        'Dense embedding generation mapped into a FAISS vector index for low-latency semantic similarity search',
        'Context-aware LLM response generation grounded strictly in retrieved document chunks',
      ],
    },
    {
      id: 'vj-home-food',
      title: 'VJ Home Food Management System',
      category: 'Full-Stack',
      tagline: 'Web application streamlining menu management, customer orders, billing, and live order tracking.',
      points: [
        'Built a web-based application for menu management, customer orders, billing, and order tracking.',
        'Designed the frontend and integrated backend database functionality to manage food-related data.',
      ],
      technologies: ['React.js', 'Flask', 'MongoDB'],
      architecture: [
        'React.js user interface designed for intuitive menu browsing, order placement, billing, and tracking',
        'Flask backend service handling order submission, billing calculations, and menu CRUD endpoints',
        'MongoDB persistence layer managing food catalog items, customer orders, and billing records',
      ],
    },
  ],

  skillGroups: [
    {
      category: 'Programming Languages',
      items: ['Python', 'Java', 'JavaScript', 'SQL'],
    },
    {
      category: 'Web Technologies',
      items: ['HTML', 'CSS', 'React.js', 'Node.js', 'Flask'],
    },
    {
      category: 'AI / ML Libraries',
      items: ['LangChain', 'Pandas', 'NumPy', 'BeautifulSoup'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'MongoDB', 'SQLite', 'FAISS'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'VS Code'],
    },
  ],

  education: [
    {
      degree: 'B.Tech in Artificial Intelligence and Data Science',
      institution: 'Nadar Saraswathi College of Engineering and Technology',
      period: '2023 – 2027',
      score: 'CGPA: 7.68/10 (Up to Semester V)',
      current: true,
    },
    {
      degree: 'Higher Secondary Education (12th Standard)',
      institution: 'Mary Matha Matriculation Higher Secondary School',
      period: '2023',
      score: 'Percentage: 69%',
      current: false,
    },
  ],

  certifications: [
    {
      title: 'Basics of Python',
      issuer: 'CSC',
    },
    {
      title: 'Basics of Java',
      issuer: 'CSC',
    },
  ],

  languages: ['Tamil', 'English'],
};

