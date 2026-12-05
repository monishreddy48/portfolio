export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full Stack' | 'Database' | 'Computer Vision' | 'Generative AI';
  status: 'Completed' | 'In Active Development' | 'Prototype';
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    iconName?: string;
    description: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  credentialUrl?: string;
  badgeType: 'Oracle' | 'Red Hat' | 'Cisco' | 'VTU' | 'Verified';
  isPlaceholder?: boolean;
  notes?: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Ambassador' | 'Team Lead' | 'Internship / Training';
  description: string;
  responsibilities: string[];
  isEditableTemplate?: boolean;
}

export interface JourneyMilestone {
  step: string;
  phase: string;
  title: string;
  summary: string;
  skillsApplied: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Monish Reddy",
    initials: "MR",
    title: "AI & ML Student | Aspiring AI Engineer | Software Developer",
    shortTitle: "AI & ML Student · Aspiring AI Engineer",
    location: "Bengaluru, Karnataka, India",
    education: "Bachelor of Engineering in Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
    institution: "Nagarjuna College of Engineering and Technology (NCET), Bengaluru",
    affiliation: "Affiliated to Visvesvaraya Technological University (VTU), Belagavi",
    expectedGraduation: "2028",
    currentYear: "2nd Year Undergraduate",
    statusBadge: "Open to Learning Opportunities & Internships",
    portraitUrl: "/monish_reddy.jpg",
    portraitAlt: "Monish Reddy - AI & ML Student at NCET Bengaluru",

    // External Profiles
    github: "https://github.com/monishreddy48",
    linkedin: "https://www.linkedin.com/in/c-monish-reddy-33069b32a/",
    emailPlaceholder: "monishreddy48.dev@gmail.com", // Markable as editable placeholder
    isEmailConfirmed: false, // User can confirm or edit

    // Hero Quotes & Intros
    heroIntro: "I'm Monish Reddy, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I'm passionate about building intelligent applications, exploring emerging technologies and transforming ideas into practical solutions through software development and AI.",

    aboutNarrative: [
      "I'm a curious and driven engineering student with a growing interest in Artificial Intelligence, Machine Learning and Software Development.",
      "My learning journey involves building practical applications, exploring AI-powered tools, working with databases and developing solutions to real-world problems.",
      "I believe in learning by building, experimenting with new technologies and continuously improving my technical and problem-solving abilities."
    ],

    learningPhilosophy: "Learning by building: transforming foundational computational concepts into working software, testing hypotheses against real data, and iteratively refining code.",
    careerAspiration: "To build a robust foundation in machine learning, computer vision, and software engineering, ultimately contributing to high-impact intelligent systems."
  },

  heroMetrics: [
    {
      value: "4+",
      label: "Projects Built",
      subtext: "Full-stack & AI/ML focused"
    },
    {
      value: "2028",
      label: "B.E. AI & ML",
      subtext: "NCET, Bengaluru"
    },
    {
      value: "3+",
      label: "Verified Credentials",
      subtext: "Oracle, Red Hat, Cisco"
    },
    {
      value: "Open",
      label: "Internships & Collabs",
      subtext: "Summer / Academic terms"
    }
  ],

  aboutPillars: [
    {
      title: "Current Education",
      subtitle: "B.E. CSE (AI & ML) @ NCET",
      description: "Undergraduate curriculum covering algorithms, data structures, linear algebra, discrete math, and applied machine learning principles.",
      tag: "Academic Foundation"
    },
    {
      title: "Technical Interests",
      subtitle: "AI, Vision & Systems",
      description: "Exploring computer vision pipelines with OpenCV, conversational LLM systems with LangChain, and structured backends with Flask & MySQL.",
      tag: "Exploration"
    },
    {
      title: "Learning Philosophy",
      subtitle: "Learn by Building",
      description: "Writing code every day, testing emerging AI frameworks, and solving concrete problems rather than relying solely on passive theory.",
      tag: "Methodology"
    },
    {
      title: "Career Aspirations",
      subtitle: "Aspiring AI Engineer",
      description: "Aiming to architect reliable, production-ready intelligent software that solves tangible real-world challenges.",
      tag: "Long-term Goal"
    }
  ],

  education: {
    institution: "Nagarjuna College of Engineering and Technology (NCET)",
    location: "Bengaluru, Karnataka, India",
    degree: "Bachelor of Engineering in Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
    period: "2024 – 2028",
    status: "Currently Pursuing (Undergraduate)",
    affiliation: "Visvesvaraya Technological University (VTU)",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java / Python)",
      "Database Management Systems (MySQL)",
      "Machine Learning Fundamentals",
      "Computer Networks & Operating Systems",
      "Discrete Mathematics & Linear Algebra"
    ],
    note: "All academic details reflect current confirmed undergraduate standing without fabricated CGPA or awards."
  },

  skills: [
    {
      title: "Programming Languages",
      description: "Core languages used for algorithms, systems programming, and backend logic.",
      skills: [
        { name: "Python", description: "Primary language for AI/ML, data pipelines, Flask web apps, and automation." },
        { name: "C", description: "Foundational programming, memory management, pointers, and algorithmic logic." },
        { name: "Java", description: "Object-oriented software principles, classes, inheritance, and core data structures." },
        { name: "SQL", description: "Relational schema design, complex joins, indexing, and data retrieval." }
      ]
    },
    {
      title: "Web Development",
      description: "Building responsive interfaces and interactive client-facing experiences.",
      skills: [
        { name: "HTML5", description: "Semantic markup, modern web accessibility, and clean document structure." },
        { name: "CSS3", description: "Responsive layouts, Flexbox, Grid, transitions, and modern styling." },
        { name: "JavaScript", description: "Client-side scripting, DOM manipulation, asynchronous fetch APIs, and event handling." }
      ]
    },
    {
      title: "Databases",
      description: "Persistent storage, transactional integrity, and data modeling.",
      skills: [
        { name: "MySQL", description: "Relational schema design, normalization, foreign keys, and stored queries." },
        { name: "NoSQL", description: "Understanding document stores, unstructured data, and key-value paradigms." }
      ]
    },
    {
      title: "AI & Machine Learning",
      description: "Mathematical models, pattern recognition, and neural network concepts.",
      skills: [
        { name: "ML Fundamentals", description: "Supervised and unsupervised learning, evaluation metrics, and regression." },
        { name: "Deep Learning Fundamentals", description: "Neural network architectures, activations, loss functions, and backpropagation." },
        { name: "Generative AI", description: "Prompt engineering, tokenization, contextual LLM prompting, and embeddings." },
        { name: "Computer Vision", description: "Image processing, edge detection, video stream frame extraction, and detection." },
        { name: "Data Science Fundamentals", description: "Exploratory data analysis, data pre-processing, handling missing values." }
      ]
    },
    {
      title: "Tools & Frameworks",
      description: "Development workflows, version control, and rapid prototyping tools.",
      skills: [
        { name: "Git", description: "Distributed version control, branch management, and commit hygiene." },
        { name: "GitHub", description: "Open-source collaboration, issue tracking, and repository management." },
        { name: "Flask", description: "Lightweight Python microframework for REST APIs and full-stack web routing." },
        { name: "Streamlit", description: "Rapid UI prototyping for machine learning models and conversational assistants." },
        { name: "OpenCV", description: "Real-time computer vision, video frame processing, and color space transformations." },
        { name: "LangChain", description: "Chaining prompt templates, conversation buffer memory, and LLM providers." }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "zero-hunger-mission",
      title: "Zero Hunger Mission",
      subtitle: "Food Donation & Redistribution Platform",
      category: "Full Stack",
      status: "Completed",
      problem: "Restaurants and catering venues discard significant amounts of surplus edible food daily, while verified community NGOs struggle with unpredictable supply logistics to feed individuals in need.",
      solution: "Engineered a centralized web platform where food establishments can log surplus food with expiry timestamps, and verified NGOs can claim and schedule timely distribution, minimizing urban food wastage.",
      contribution: "Designed the relational MySQL schema for donations and reservation states, implemented secure Flask API endpoints, and created a responsive dashboard for donors and NGOs.",
      technologies: ["Python", "Flask", "MySQL", "HTML5", "CSS3", "JavaScript"],
      githubUrl: "https://github.com/monishreddy48/zero-hunger-mission",
      featured: true,
      highlights: [
        "Relational database design for real-time food inventory tracking",
        "Role-based routing for restaurant donors vs. NGO distributors",
        "Clean responsive web UI with immediate status feedback"
      ]
    },
    {
      id: "hospital-management-system",
      title: "Hospital Management System",
      subtitle: "Healthcare Workflow & Patient Record Software",
      category: "Database",
      status: "Completed",
      problem: "Paper-based or unstructured patient logs lead to scheduling bottlenecks, missing medical history records, and administrative inefficiencies in clinical environments.",
      solution: "Developed a comprehensive management system that centralizes patient registration, physician appointment scheduling, prescription tracking, and billing records.",
      contribution: "Architected a normalized MySQL database structure to maintain referential integrity across patients, doctors, and appointments, paired with Python/Flask backend logic.",
      technologies: ["Python", "Flask", "MySQL"],
      githubUrl: "https://github.com/monishreddy48/hospital_managment_system",
      featured: true,
      highlights: [
        "Normalized relational database preventing appointment collision",
        "CRUD workflows for patient admissions and diagnostic history",
        "Structured query optimization for administrative reporting"
      ]
    },
    {
      id: "real-time-object-detection",
      title: "Real-Time Object Detection",
      subtitle: "Computer Vision Video Stream Analysis",
      category: "Computer Vision",
      status: "In Active Development",
      problem: "Evaluating detection latency, frame drop rates, and accuracy across variable lighting and video resolutions when deploying computer vision algorithms.",
      solution: "Building a video processing pipeline utilizing OpenCV to detect and classify multiple objects in live video streams, benchmarking confidence thresholds and frame rate performance.",
      contribution: "Implemented the camera capture loop, frame preprocessing (resizing, normalization), bounding box rendering, and metric collection for inference timing.",
      technologies: ["Python", "OpenCV", "Computer Vision"],
      githubUrl: "https://github.com/monishreddy48",
      featured: true,
      highlights: [
        "Real-time video frame manipulation and color space conversion",
        "Configurable confidence threshold tuning to filter low-probability detections",
        "Currently in active development: benchmarking fps and detection consistency"
      ]
    },
    {
      id: "jarvis-personal-ai-assistant",
      title: "JARVIS – Personal AI Assistant",
      subtitle: "Context-Aware Conversational Assistant",
      category: "Generative AI",
      status: "Prototype",
      problem: "Standard web search often requires manual context assembly; a localized, fast conversational assistant allows rapid query resolution and contextual technical Q&A.",
      solution: "Created an interactive desktop/web assistant powered by Groq API's high-speed inference engine, orchestrated through LangChain for conversation history and prompt structuring.",
      contribution: "Configured LangChain conversation memory buffers, integrated Groq API keys, designed custom prompt directives, and built an interactive Streamlit UI.",
      technologies: ["Python", "Streamlit", "LangChain", "Groq API"],
      githubUrl: "https://github.com/monishreddy48",
      featured: true,
      highlights: [
        "Sub-second conversational response times via Groq inference",
        "Multi-turn context retention through LangChain memory buffers",
        "Clean, distraction-free conversational UI built with Streamlit"
      ]
    }
  ] as ProjectItem[],

  leadership: [
    {
      id: "google-student-ambassador",
      role: "Google Student Ambassador",
      organization: "Google Developer Student Programs / NCET Campus",
      period: "Current Engagement",
      type: "Ambassador",
      description: "Representing student developer initiatives on campus to cultivate hands-on peer learning around Google technologies, cloud fundamentals, and practical AI tools.",
      responsibilities: [
        "Encouraging peer participation in student developer bootcamps and workshops",
        "Sharing accessible learning tracks on Google Cloud, Python, and AI tools",
        "Fostering a collaborative coding culture across engineering batches"
      ]
    },
    {
      id: "samshodhana-vtu-vrif",
      role: "Team Leader (5-Member Student Team)",
      organization: "SAMSHODHANA – VTU VRIF (VTU Research and Innovation Foundation)",
      period: "Academic Initiative",
      type: "Team Lead",
      description: "Selected to lead and coordinate a dedicated five-member engineering student team under the prestigious VTU Research and Innovation Foundation program.",
      responsibilities: [
        "Directing project planning, task division, and technical deliverable milestones",
        "Coordinating team code reviews, documentation, and technical demonstrations",
        "Serving as the primary communication bridge between mentors and student researchers"
      ]
    },
    {
      id: "internship-training-placeholder",
      role: "Technical Intern / Trainee [Customizable Entry]",
      organization: "[Organization Name — Editable]",
      period: "[Date Range / Upcoming]",
      type: "Internship / Training",
      isEditableTemplate: true,
      description: "Structured placeholder for confirmed internships or industrial training programs. Monish can update this with confirmed organization details.",
      responsibilities: [
        "Application development or domain training in software engineering or AI",
        "Hands-on collaboration on enterprise or research deliverables",
        "Clearly marked as an editable template until confirmed by the student"
      ]
    }
  ] as LeadershipItem[],

  certifications: [
    {
      id: "cert-oracle",
      title: "Oracle Technical Certification",
      organization: "Oracle",
      issueDate: "Verified Credential",
      badgeType: "Oracle",
      notes: "Official technical badge/certification under the Oracle academic learning track.",
      isPlaceholder: false
    },
    {
      id: "cert-redhat",
      title: "Red Hat Certified Badge",
      organization: "Red Hat",
      issueDate: "Verified Credential",
      badgeType: "Red Hat",
      notes: "Technical recognition for enterprise software & Linux fundamentals.",
      isPlaceholder: false
    },
    {
      id: "cert-cisco",
      title: "Cisco Certified Badge",
      organization: "Cisco Networking Academy",
      issueDate: "Verified Credential",
      badgeType: "Cisco",
      notes: "Networking, cybersecurity, and computational logic credentials.",
      isPlaceholder: false
    },
    {
      id: "cert-vtu",
      title: "SAMSHODHANA Recognition",
      organization: "VTU Research and Innovation Foundation (VRIF)",
      issueDate: "Institutional Recognition",
      badgeType: "VTU",
      notes: "Recognition for research, team leadership, and innovation under VTU VRIF.",
      isPlaceholder: false
    }
  ] as CertificationItem[],

  learningJourney: [
    {
      step: "01",
      phase: "Foundations",
      title: "Mastering Programming & Algorithmic Logic",
      summary: "Began by mastering the fundamentals of procedural and object-oriented programming in C and Java, followed by Python for rapid logic prototyping and algorithmic problem solving.",
      skillsApplied: ["C", "Java", "Python", "Data Structures"]
    },
    {
      step: "02",
      phase: "Systems & Data",
      title: "Relational Databases & Full-Stack Applications",
      summary: "Recognized that software requires reliable persistence. Architected normalized relational schemas in MySQL and built end-to-end CRUD systems with Flask (Zero Hunger Mission & Hospital Management System).",
      skillsApplied: ["MySQL", "Flask", "HTML/CSS/JS", "Relational Schemas"]
    },
    {
      step: "03",
      phase: "AI Foundations",
      title: "Diving into Machine Learning & Mathematical Fundamentals",
      summary: "Transitioned from deterministic programming to statistical learning. Studied linear algebra, loss functions, regression, classification, and exploratory data analysis.",
      skillsApplied: ["Machine Learning", "Data Preprocessing", "Evaluation Metrics"]
    },
    {
      step: "04",
      phase: "Perception",
      title: "Exploring Computer Vision with OpenCV",
      summary: "Pushed into spatial and temporal data by working on real-time video stream processing, experimenting with bounding box overlays, and confidence threshold analysis.",
      skillsApplied: ["OpenCV", "Frame Preprocessing", "Stream Processing"]
    },
    {
      step: "05",
      phase: "Modern AI",
      title: "Generative AI, LLMs & Rapid Orchestration",
      summary: "Explored state-of-the-art Generative AI by integrating LangChain and ultra-fast Groq LLM inference to develop JARVIS, focusing on prompt architecture and context retention.",
      skillsApplied: ["LangChain", "Groq API", "Streamlit", "Prompt Engineering"]
    },
    {
      step: "06",
      phase: "Leadership",
      title: "Technical Leadership & Academic Advocacy",
      summary: "Bridged individual coding with collaborative teamwork as Team Leader for SAMSHODHANA (VTU VRIF) and campus representative as Google Student Ambassador.",
      skillsApplied: ["Team Leadership", "Code Reviews", "Technical Presentations"]
    }
  ] as JourneyMilestone[]
};
