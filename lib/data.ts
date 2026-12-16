export const profile = {
  name: "Anas Malik S",
  handle: "Shadow",
  roles: [
    "Applied AI Engineer",
    "AI Researcher",
    "AI & Data Science Undergraduate",
  ],
  tagline:
    "Building intelligent systems powered by AI, Machine Learning and Large Language Models.",
  availability: "Open to internships & full-time AI/ML roles",
  location: "Madurai, Tamil Nadu, India",
  // TODO: replace with your real email
  email: "mranasmalik65@gmail.com",
  github: "https://github.com/anasmalik65",
  linkedin: "https://www.linkedin.com/in/anasmalik29",
  resumeUrl: "/resume.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraph:
    "I'm a final-year AI & Data Science student who builds end-to-end AI systems — from multi-agent research pipelines to satellite change-detection models. I care about the layer between a model and a useful product: retrieval, orchestration, and the backend that holds it together.",
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Large Language Models",
    "AI Agents",
    "RAG",
    "Backend Systems",
    "Research Automation",
  ],
};

export const techStack = [
  { name: "Python", category: "Language" },
  { name: "Java", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "SQL", category: "Language" },
  { name: "FastAPI", category: "Backend" },
  { name: "Flask", category: "Backend" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TailwindCSS", category: "Frontend" },
  { name: "PostgreSQL", category: "Data" },
  { name: "SQLite", category: "Data" },
  { name: "ChromaDB", category: "Data" },
  { name: "Docker", category: "Infra" },
  { name: "Git", category: "Infra" },
  { name: "GitHub", category: "Infra" },
  { name: "TensorFlow", category: "ML/AI" },
  { name: "PyTorch", category: "ML/AI" },
  { name: "Scikit-Learn", category: "ML/AI" },
  { name: "OpenAI API", category: "ML/AI" },
  { name: "Gemini API", category: "ML/AI" },
  { name: "LangChain", category: "ML/AI" },
  { name: "Ollama", category: "ML/AI" },
  { name: "Linux", category: "Infra" },
];

export const projectCategories = [
  "LLM & Agents",
  "Computer Vision",
  "Data & Retrieval",
  "Full-Stack",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  tags: string[];
  categories: ProjectCategory[];
  featured?: boolean;
  badge?: string;
  /** Direct repo link. If omitted, the modal links to your GitHub profile. */
  repo?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "ai-scientist",
    name: "AI Scientist Platform",
    tagline: "Multi-agent research assistant",
    description:
      "A multi-agent research assistant that takes a research question from literature review to a finished AI-written report.",
    highlights: [
      "Literature review across papers",
      "Research gap detection",
      "Hypothesis generation",
      "Experiment planning",
      "AI report generation",
    ],
    tags: ["Next.js", "FastAPI", "PostgreSQL", "ChromaDB", "Gemini API"],
    categories: ["LLM & Agents", "Full-Stack"],
    featured: true,
  },
  {
    id: "mscd-net",
    name: "MSCD-Net",
    tagline: "Semantic change detection on satellite time series",
    description:
      "Final-year research project extending MGCR-Net (arXiv:2508.01555): a multimodal spectral semantic change detection network with physics-grounded graph attention, trained on DynamicEarthNet.",
    highlights: [
      "Siamese PVTv2-b2 encoder over 4-channel RGB+NIR input",
      "Spectral text prompts (GNDVI, NDWI, PISI) through a frozen CLIP",
      "Graph attention fusion into LViT and an FPN decoder with a 7-class head",
      "Ablation across RGB-only, RGB+NIR, and RGB+NIR with spectral tokens",
    ],
    tags: ["PyTorch", "PVTv2", "CLIP", "DynamicEarthNet"],
    categories: ["Computer Vision"],
    badge: "Final-year project",
  },
  {
    id: "simis",
    name: "SIMIS",
    tagline: "Satellite Image Metadata Intelligence System",
    description:
      "AI-powered metadata extraction and semantic retrieval for satellite imagery.",
    highlights: [
      "Metadata extraction from satellite images",
      "Semantic retrieval over image metadata",
    ],
    tags: ["Python", "ChromaDB", "Embeddings"],
    categories: ["Data & Retrieval", "Computer Vision"],
  },
  {
    id: "ai-tutor",
    name: "AI Tutor",
    tagline: "Personalized learning assistant",
    description:
      "A personalized AI learning assistant supporting quizzes, PDF analysis and roadmap generation.",
    highlights: ["Quiz generation", "PDF analysis", "Learning roadmap generation"],
    tags: ["React", "FastAPI", "LangChain"],
    categories: ["LLM & Agents", "Full-Stack"],
  },
  {
    id: "infobot",
    name: "InfoBot",
    tagline: "Natural language database assistant",
    description:
      "A natural language database assistant capable of SQL generation and intelligent analytics.",
    highlights: ["Natural language to SQL", "Analytics over structured data"],
    tags: ["Python", "SQL", "OpenAI API"],
    categories: ["LLM & Agents", "Data & Retrieval"],
  },
  {
    id: "shadow",
    name: "Shadow",
    tagline: "Multi-agent AI system",
    description:
      "A multi-agent AI system where five coordinating agents work together, built on FastAPI and Gemini.",
    highlights: ["Five coordinating agents", "FastAPI backend", "Gemini-powered reasoning"],
    tags: ["FastAPI", "Gemini API"],
    categories: ["LLM & Agents"],
  },
  {
    id: "admissions-bot",
    name: "College Admissions Chatbot",
    tagline: "Selected for Smart India Hackathon 2024",
    description:
      "An AI chatbot for college admissions built on Llama 3-70B with a Flask backend and SQLite.",
    highlights: ["Llama 3-70B", "Flask backend", "SQLite storage"],
    tags: ["Llama 3", "Flask", "SQLite"],
    categories: ["LLM & Agents", "Full-Stack"],
    badge: "SIH 2024",
  },
  {
    id: "ppe-detection",
    name: "Industrial PPE Detection",
    tagline: "Computer vision for workplace safety",
    description:
      "Detects personal protective equipment in industrial settings using YOLOv8, OpenCV and CNNs.",
    highlights: ["YOLOv8 object detection", "OpenCV pipeline", "CNN-based classification"],
    tags: ["YOLOv8", "OpenCV", "CNN"],
    categories: ["Computer Vision"],
  },
];

export const experience = [
  {
    role: "Independent AI Developer",
    context: "Self-directed",
    period: "Ongoing",
    description:
      "Building production-ready AI applications focused on automation, LLMs and intelligent systems — multi-agent architectures, retrieval-augmented generation, and full-stack delivery.",
  },
  {
    role: "Research — Semantic Change Detection",
    context: "Final-year project, Mepco Schlenk Engineering College",
    period: "Final year",
    description:
      "Extending a published change-detection architecture with spectral, physics-grounded prompts and graph attention, evaluated on DynamicEarthNet.",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology",
    field: "Artificial Intelligence and Data Science",
    institution: "Mepco Schlenk Engineering College, Sivakasi",
    period: "2023 — 2027",
  },
];

export const certProviders = ["NPTEL", "IBM", "IEEE"];

export const achievements = [
  {
    icon: "trophy",
    title: "Smart India Hackathon 2024",
    meta: "Selected",
    description:
      "Team selected for SIH 2024 with an AI chatbot for college admissions built on Llama 3-70B.",
  },
  {
    icon: "award",
    title: "Professional certifications",
    meta: certProviders.join(" · "),
    description:
      "Certifications earned from NPTEL, IBM and IEEE alongside the degree.",
  },
  {
    icon: "flask",
    title: "Research-grade final-year project",
    meta: "MSCD-Net",
    description:
      "Builds on an arXiv paper (MGCR-Net) and extends it with spectral, physics-grounded graph attention.",
  },
];
