import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { PyTorch } from "@/components/ui/svgs/pytorch";
import { FastAPI } from "@/components/ui/svgs/fastapi";
import { MongoDB } from "@/components/ui/svgs/mongodb";
import { TailwindCSS } from "@/components/ui/svgs/tailwindcss";
import { CPlusPlus } from "@/components/ui/svgs/cplusplus";
import { LangGraph } from "@/components/ui/svgs/langgraph";
import { Neo4j } from "@/components/ui/svgs/neo4j";
import { PySpark } from "@/components/ui/svgs/pyspark";
import { HuggingFace } from "@/components/ui/svgs/huggingface";
import { Firebase } from "@/components/ui/svgs/firebase";

export const DATA = {
  name: "Manjeet Arvind Singh",
  initials: "MS",
  url: "https://manjeetmmiv.vercel.app",
  location: "Nagpur & Mumbai, India",
  locationLink: "https://www.google.com/maps/place/Nagpur",
  headline:
    "AI/ML Researcher (KgMASAL) · Data Science Intern @ Axis Bank · SDE Intern @ careerafair.com",
  description:
    "B.Tech (Major in EEE, Minor in CSE) at VNIT Nagpur, an Institute of National Importance. AI/ML Researcher in collaboration with TCS Research & Dept. of CSE, VNIT (Dr. Praveen Kumar), building production multi-agent AI, distributed data pipelines, and scalable full-stack systems.",
  summary:
    "I engineer production AI systems, conduct applied research, and ship full-stack software with measurable impact. As an **AI/ML Researcher**, I lead **KgMASAL** in collaboration with **TCS Research** and **Dr. Praveen Kumar** (Department of Computer Science & Engineering, VNIT Nagpur), with an **IEEE paper under review** and a **1st Prize** win at a National Level AI Hackathon. Previously at [Axis Bank](/#work), I built automated ERwin-to-YAML Semantic Model pipelines, an **O(n) deterministic join inference algorithm**, and distributed **PySpark/Hadoop** ingestion powering **Wisdom AI**. At [careerafair.com](https://careerafair.com), I shipped a live AI recommendation and payments platform serving active users, and on campus I serve as ML Head at [ACM-VNIT](/#leadership).",
  avatarUrl: "/me.png",
  highlights: [
    {
      label: "Data Science Intern",
      value: "Axis Bank",
      detail: "Wisdom AI · PySpark & O(n) Join Inference",
    },
    {
      label: "AI/ML Researcher · 1st Prize",
      value: "KgMASAL",
      detail: "TCS Research × VNIT CSE (Dr. Praveen Kumar) · IEEE Under Review",
    },
    {
      label: "Institute of National Importance",
      value: "VNIT Nagpur",
      detail: "B.Tech · Major in EEE, Minor in CSE ('27)",
    },
    {
      label: "ACM-VNIT ML Head",
      value: "100+ Mentored",
      detail: "Algorithms, ML & System Design",
    },
  ],
  skillGroups: [
    {
      category: "AI & Data Engineering",
      items: [
        { name: "LangGraph", icon: LangGraph },
        { name: "PyTorch", icon: PyTorch },
        { name: "Neo4j", icon: Neo4j },
        { name: "Hugging Face", icon: HuggingFace },
        { name: "PySpark", icon: PySpark },
        { name: "Semantic Modeling", icon: null },
        { name: "Agentic Workflows", icon: null },
      ],
    },
    {
      category: "Software & Full-Stack",
      items: [
        { name: "Python", icon: Python },
        { name: "C++", icon: CPlusPlus },
        { name: "TypeScript", icon: Typescript },
        { name: "Next.js", icon: NextjsIconDark },
        { name: "React", icon: ReactLight },
        { name: "FastAPI", icon: FastAPI },
        { name: "Node.js", icon: Nodejs },
        { name: "Tailwind CSS", icon: TailwindCSS },
        { name: "SQL / Oracle DB", icon: Postgresql },
        { name: "MongoDB", icon: MongoDB },
        { name: "Firebase", icon: Firebase },
        { name: "Docker", icon: Docker },
      ],
    },
  ],
  skills: [
    { name: "Python", icon: Python },
    { name: "C++", icon: CPlusPlus },
    { name: "LangGraph", icon: LangGraph },
    { name: "Neo4j", icon: Neo4j },
    { name: "PyTorch", icon: PyTorch },
    { name: "Hugging Face", icon: HuggingFace },
    { name: "PySpark", icon: PySpark },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "React", icon: ReactLight },
    { name: "TypeScript", icon: Typescript },
    { name: "FastAPI", icon: FastAPI },
    { name: "Node.js", icon: Nodejs },
    { name: "SQL / PostgreSQL", icon: Postgresql },
    { name: "MongoDB", icon: MongoDB },
    { name: "Firebase", icon: Firebase },
    { name: "Docker", icon: Docker },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "manjeetsinghmmiv@gmail.com",
    tel: "+91-7208638920",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ManjeetMMIV",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/manjeetvnit",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/manjeetvnit",
        icon: Icons.x,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:manjeetsinghmmiv@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "TCS Research × Dept. of CSE, VNIT Nagpur",
      href: "https://github.com/ManjeetMMIV/GraphMASAL",
      badges: ["AI/ML Researcher", "IEEE Under Review", "1st Prize"],
      location: "VNIT Nagpur",
      title: "Undergraduate AI/ML Researcher · KgMASAL (with Dr. Praveen Kumar)",
      logoUrl: "/logos/vnit.png",
      start: "2025",
      end: "Present",
      description:
        "Conducting research on KgMASAL in collaboration with TCS Research and Dr. Praveen Kumar (Department of Computer Science & Engineering, VNIT Nagpur).",
      bullets: [
        "Leading applied AI/ML research on KgMASAL in collaboration with TCS Research and Dr. Praveen Kumar (Dept. of CSE, VNIT Nagpur).",
        "Engineered a stateful dual-layer Neo4j Knowledge Graph with 4-agent LangGraph orchestration and a 5-Stage Corrective Hybrid RAG (CH-RAG) engine (+11.6% RAGAS faithfulness, +37.0% precision).",
        "Invented Multi-Source Multi-Sink Path Optimization (MSMS-CPO) achieving 100% prerequisite integrity and 0.9644 PathSim across 5 STEM curricula (IEEE paper under review; 1st Prize at National Level AI Hackathon).",
      ],
    },
    {
      company: "Axis Bank",
      href: "https://www.axisbank.com",
      badges: ["Data Science", "PySpark", "Wisdom AI"],
      location: "Mumbai, India",
      title: "Data Science Intern",
      logoUrl: "/logos/axisbank.svg",
      start: "May '26",
      end: "July '26",
      description:
        "Built an automated Semantic Model Pipeline converting ERwin schemas into structured YAML Semantic Models to power the production Wisdom AI natural language querying engine.",
      bullets: [
        "Built an automated Semantic Model Pipeline converting ERwin schemas into structured YAML Semantic Models to power the production Wisdom AI natural language querying engine.",
        "Engineered an O(n) deterministic join inference algorithm to automate relational graph resolution across large-scale enterprise schemas.",
        "Scaled data ingestion using a distributed PySpark engine on Hadoop (HDFS/YARN), reliably validating and loading structured models into Oracle DB.",
      ],
    },
    {
      company: "careerafair.com",
      href: "https://careerafair.com",
      badges: ["SDE Intern", "Live Production", "React.js"],
      location: "Remote",
      title: "Software Development Eng (SDE) Intern",
      logoUrl: "/logos/careerafair.png",
      start: "2025",
      end: "2026",
      description:
        "Engineered and deployed careerafair.com enabling students to explore colleges, exams, and career paths using AI personalized recommendation APIs.",
      bullets: [
        "Engineered and deployed careerafair.com enabling students to explore colleges, exams, and career paths using AI personalized recommendation APIs.",
        "Developed responsive user interfaces using React.js, designing scalable UI architecture for dataset visualization and navigation.",
        "Integrated secure payment gateways and dynamic user flows for real-world usage, maintaining a live application serving active users.",
      ],
    },
  ],
  leadership: [
    {
      company: "ACM-VNIT (Coding Club of VNIT)",
      href: "https://github.com/ManjeetMMIV",
      badges: ["Leadership", "100+ Mentored"],
      location: "VNIT Nagpur",
      title: "Machine Learning Head",
      logoUrl: "/logos/acm.png",
      start: "Jan '25",
      end: "Present",
      description:
        "Lead the ML division; designed technical roadmaps and mentored 100+ engineers in algorithmic problem-solving and software design.",
      bullets: [
        "Lead ML division; designed tech roadmaps and mentored 100+ engineers in robust algorithmic problem-solving and software design.",
      ],
    },
    {
      company: "AXIS VNIT (Central India's Largest Tech Fest)",
      href: "https://www.axisvnit.in",
      badges: ["Next.js", "Firebase", "Tech Evaluator"],
      location: "VNIT Nagpur",
      title: "Core Web Developer & Tech Evaluator",
      logoUrl: "/logos/axisvnit.png",
      start: "2024",
      end: "Present",
      description:
        "Architected and deployed the official tech fest platform using Next.js, React, and Firebase; co-managed 3 flagship events and evaluated ML projects.",
      bullets: [
        "Architected and deployed the official platform using Next.js, React, and Firebase; optimized SSR, API latency, and responsive UI ensuring smooth high-traffic scalability.",
        "Co-managed 3 flagship events (Insomnia Hackathon, Web Reshape, AI Ideathon), coordinating execution across technical, design, and operations teams.",
        "Evaluated real-world ML projects assessing code scalability and architectural modularity.",
      ],
    },
  ],
  projects: [
    {
      title: "KgMASAL · Knowledge-Graph Multi-Agent Tutor",
      href: "https://graphmasal-3.onrender.com/",
      dates: "TCS Research × VNIT CSE (Dr. Praveen Kumar) · IEEE Under Review",
      active: true,
      description:
        "Research in collaboration with **TCS Research** & **Dr. Praveen Kumar** (Dept. of CSE, VNIT). Stateful dual-layer **Neo4j** Knowledge Graph with 4-agent **LangGraph** orchestration, 5-Stage **CH-RAG** (**+11.6%** RAGAS faithfulness, **+37.0%** precision), and **MSMS-CPO** (**100%** prerequisite integrity, **0.9644 PathSim**).",
      technologies: [
        "LangGraph",
        "Neo4j Aura",
        "CH-RAG",
        "HyDE",
        "MongoDB Atlas",
        "FastAPI",
      ],
      links: [
        {
          type: "Live",
          href: "https://graphmasal-3.onrender.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/ManjeetMMIV/GraphMASAL",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/kgmasal.svg",
      video: "",
    },
    {
      title: "Deepfake Detection System",
      href: "https://github.com/ManjeetMMIV/DeepFakeDetection",
      dates: "94% Precision · 7,260 Videos",
      active: true,
      description:
        "End-to-end computer vision inference pipeline combining **EfficientNet-B4** and **Bi-LSTM** with **Test-Time Augmentation (TTA)** for video-stream classification. Generalizes across **7,260 multi-benchmark videos** with **94% precision** and **74.52% validation accuracy**, packaged for real-time web deployment.",
      technologies: [
        "PyTorch",
        "Hugging Face Spaces",
        "EfficientNet-B4",
        "Bi-LSTM",
        "TTA",
        "Docker",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/ManjeetMMIV/DeepFakeDetection",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/deepfake.svg",
      video: "",
    },
    {
      title: "langrag · Multilingual Voice RAG",
      href: "https://task2-phi-kohl.vercel.app/",
      dates: "Qdrant Cloud + BM25 + STT",
      active: true,
      description:
        "Voice-enabled retrieval-augmented generation over AI4Bharat multilingual MS MARCO. Transcribes speech via **ElevenLabs STT**, queries a hybrid dense + sparse index (**Qdrant Cloud + BM25**), and performs automated relevance & hallucination verification.",
      technologies: [
        "Python",
        "TypeScript",
        "Qdrant Cloud",
        "BM25",
        "ElevenLabs STT",
        "Docker",
      ],
      links: [
        {
          type: "Live",
          href: "https://task2-phi-kohl.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/ManjeetMMIV/task2",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/langrag.svg",
      video: "",
    },
    {
      title: "AXIS '26 · VNIT Tech Fest Platform",
      href: "https://www.axisvnit.in",
      dates: "High-Traffic Live Production",
      active: true,
      description:
        "Architected and deployed the official platform for **AXIS '26** (Central India's largest tech fest at VNIT Nagpur) using **Next.js, React, and Firebase**. Optimized SSR, API latency, and responsive UI for seamless high-traffic scalability across flagship events.",
      technologies: [
        "Next.js",
        "React",
        "Firebase",
        "SSR Optimization",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Live",
          href: "https://www.axisvnit.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/axis26.png",
      video: "",
    },
    {
      title: "BhumiRakshak · Blockchain & Agentic AI",
      href: "https://github.com/ManjeetMMIV/vnithack-Blockchain-Agentic-AI-",
      dates: "Nagpur Police & ACB Prototype",
      active: true,
      description:
        "Autonomous multi-agent AI & graph intelligence land fraud detection platform built for Nagpur City Police & Anti-Corruption Bureau (ACB), featuring real-time SSE agent streaming, force-directed graph visualization, and **Solidity** verification.",
      technologies: [
        "JavaScript",
        "React",
        "Express",
        "Solidity",
        "SSE Streaming",
        "Agentic AI",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/ManjeetMMIV/vnithack-Blockchain-Agentic-AI-",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/bhumirakshak.svg",
      video: "",
    },
  ],
  achievements: [
    {
      title: "First Prize – National Level AI Hackathon",
      subtitle: "GraphMASAL Multi-Agent Systems Architecture",
      badge: "1st Place",
      description:
        "Awarded First Prize nationally for engineering KgMASAL's dual-layer Neo4j + LangGraph architecture and 5-Stage Corrective Hybrid RAG engine.",
    },
    {
      title: "Viksit Bharat Young Leader",
      subtitle: "Bharat Mandapam · New Delhi",
      badge: "National Delegate",
      description:
        "Selected for tech-driven policy formulation at Bharat Mandapam; engaged directly with Sarvam AI and Union Cabinet Ministers.",
    },
    {
      title: "Databricks × Accenture Certified",
      subtitle: "Scalable Data & AI Solutions",
      badge: "Certification",
      description:
        "Certified in architecting production-grade distributed data pipelines, lakehouse analytics, and scalable enterprise AI solutions.",
    },
    {
      title: "Machine Learning Specialization",
      subtitle: "Stanford University & DeepLearning.AI",
      badge: "Certification",
      description:
        "Completed foundational and applied specialization in supervised learning, neural networks, recommender systems, and reinforcement learning.",
    },
  ],
  hackathons: [
    {
      title: "National Level AI Hackathon · First Prize (KgMASAL)",
      dates: "2026",
      location: "India",
      description:
        "Won First Prize for KgMASAL's dual-layer Neo4j Knowledge Graph and 4-agent LangGraph adaptive tutoring system (+11.6% RAGAS faithfulness, +37.0% precision, IEEE paper under review).",
      image: "/logos/vnit.png",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://graphmasal-3.onrender.com/",
        },
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ManjeetMMIV/GraphMASAL",
        },
      ],
    },
    {
      title: "VNIT Hackathon · BhumiRakshak",
      dates: "August 2026",
      location: "VNIT Nagpur, India",
      description:
        "Built BhumiRakshak, an autonomous multi-agent AI & graph intelligence land fraud detection platform for Nagpur City Police & ACB with live SSE reasoning streams and Solidity verification.",
      image: "/logos/vnit.png",
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ManjeetMMIV/vnithack-Blockchain-Agentic-AI-",
        },
      ],
    },
    {
      title: "Multilingual AI Hackathon · langrag",
      dates: "August 2026",
      location: "Remote",
      description:
        "Built a voice-enabled multilingual RAG system over AI4Bharat MS MARCO combining ElevenLabs STT, Qdrant Cloud dense retrieval, BM25 sparse search, and automated hallucination checks.",
      image: "/logos/langrag.svg",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://task2-phi-kohl.vercel.app/",
        },
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ManjeetMMIV/task2",
        },
      ],
    },
    {
      title: "Smart India Hackathon · Groundwater & AI LMS",
      dates: "September 2026",
      location: "India",
      description:
        "Built two SIH prototypes: a data-driven groundwater monitoring solution and an AI-powered Learning Management System for personalized student learning paths.",
      image: "/logos/sih.svg",
      links: [
        {
          title: "Groundwater SIH",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ManjeetMMIV/groundwater-SIH",
        },
        {
          title: "AI LMS SIH",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ManjeetMMIV/ai-lms-sih2",
        },
      ],
    },
  ],
} as const;
