"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  Briefcase, 
  UploadCloud, 
  CheckCircle, 
  AlertTriangle, 
  Lightbulb, 
  Terminal, 
  Settings, 
  Code, 
  FileText, 
  ArrowRight, 
  Database, 
  Cpu, 
  Award, 
  Copy, 
  Check, 
  RefreshCw, 
  Sliders, 
  HelpCircle,
  X,
  FileCode,
  Info
} from "lucide-react";

// ==========================================
// MOCK DATA (PRELOADED JOBS & RESUMES)
// ==========================================

const MOCK_JOBS = [
  {
    id: "frontend-architect",
    title: "Senior Frontend Architect",
    department: "Engineering",
    experience: "5+ Years",
    salary: "$140,000 - $180,000",
    tags: ["React", "Next.js", "TypeScript", "TailwindCSS"],
    description: `We are looking for a Senior Frontend Architect to lead the design and implementation of our next-generation web applications. You will be responsible for defining our frontend tech stack, building reusable component libraries, optimizing page speeds, and establishing architectural guidelines.

Required Skills & Experience:
- 5+ years of software engineering experience focusing on modern frontend web systems.
- Masterful expertise in React, Next.js (App Router), and TypeScript.
- Strong proficiency in responsive modern CSS, including TailwindCSS and CSS variables.
- Solid understanding of state management (Zustand, Redux) and performance optimization.
- Experience setting up automated frontend testing using Jest and Playwright.
- Excellent collaboration and architecture design communication skills.`
  },
  {
    id: "ai-engineer",
    title: "AI / ML Research Engineer",
    department: "AI & Innovation",
    experience: "3+ Years",
    salary: "$160,000 - $210,000",
    tags: ["Python", "OpenAI API", "Vector Embeddings", "RAG Systems"],
    description: `Join our AI team to build state-of-the-art semantic search and retrieval systems. In this role, you will design and implement LLM-powered workflows, configure RAG (Retrieval-Augmented Generation) pipelines, generate and search over multi-dimensional vector embeddings, and scale our AI model orchestration layers.

Required Skills & Experience:
- 3+ years working in AI/ML software engineering or data science.
- Masterful expertise in Python, PyTorch, or TensorFlow.
- Experience with OpenAI APIs, vector databases (Pinecone, Supabase pgvector), and semantic similarity search.
- Knowledge of LLM fine-tuning, prompt engineering, and conversational UI pipelines.
- Familiarity with TypeScript and Node.js backend environments is a major plus.
- Bachelor's or Master's degree in Computer Science, AI, or Mathematics.`
  },
  {
    id: "product-manager",
    title: "Technical Product Manager",
    department: "Product Management",
    experience: "4+ Years",
    salary: "$130,000 - $160,000",
    tags: ["Product Roadmap", "Agile/Scrum", "Figma", "User Analytics"],
    description: `We are seeking a Technical Product Manager to own the lifecycle of our smart automation product suite. You will collaborate closely with engineering, design, and business teams to define the product roadmap, translate user requirements into detailed technical specifications, run agile sprint planning, and analyze user interaction telemetry.

Required Skills & Experience:
- 4+ years of product management experience at a technology company.
- Solid background working in Agile/Scrum structures, running sprint retrospectives, and managing backlogs.
- Ability to sketch design wireframes and work closely with design systems in Figma.
- Experience using user analytics tools (Mixpanel, Hotjar) to drive quantitative roadmap decisions.
- Background in software engineering or technical architecture is highly preferred.`
  }
];

const PRELOADED_RESUMES = [
  {
    id: "high-match",
    name: "Alex Carter (High Match - Frontend Architect)",
    type: "Frontend Specialist",
    text: `ALEX CARTER
Email: alex.carter@devmail.com | Phone: +1-555-0192 | GitHub: github.com/alexcarter-dev
San Francisco, CA

PROFESSIONAL SUMMARY
Highly accomplished Senior Frontend Engineer and Architect with 7+ years of experience designing, building, and optimizing web applications. Proven track record of developing responsive, high-fidelity design systems, implementing state-of-the-art server-side rendered frameworks (Next.js), and coordinating large architectural migrations. Passionate about TypeScript, React, semantic HTML, and lightning-fast web performance metrics.

CORE TECHNICAL SKILLS
- Languages: TypeScript, JavaScript (ES6+), HTML5, CSS3, SQL
- Frameworks & Libraries: React, Next.js (App Router, Pages Router), Node.js, Express, Zustand, Redux Toolkit
- Styling: TailwindCSS, Vanilla CSS, Styled Components, PostCSS
- Testing & Tools: Jest, Playwright, Git, Docker, Webpack, Vercel

PROFESSIONAL EXPERIENCE
Senior Frontend Architect | TechVanguard Systems | 2023 - Present
- Spearheaded migration of client dashboard from legacy SPA to modern Next.js App Router, resulting in a 42% improvement in Largest Contentful Paint (LCP) and a 15% increase in user retention.
- Created and maintained a unified TailwindCSS-based UI library utilized across 4 distinct corporate products, reducing designer-to-developer handoff time by 30%.
- Authored custom TypeScript linting rules and architecture guidelines, onboarding 12 new engineers.
- Designed testing workflows using Jest and Playwright, bringing unit test coverage to 92%.

Lead React Developer | CloudSphere Inc. | 2020 - 2023
- Led a team of 4 frontend developers to build a real-time collaborative workspace canvas using React, Tailwind, and WebSockets.
- Optimized Redux state stores and virtualized complex grid views, improving rendering times by 60%.
- Integrated RESTful and GraphQL APIs with robust error boundary handling.

EDUCATION
Master of Science in Computer Science | Stanford University
Bachelor of Science in Software Engineering | University of California, Berkeley`
  },
  {
    id: "medium-match",
    name: "Jordan Lin (Medium Match - Generalist Full-Stack)",
    type: "Full-Stack Generalist",
    text: `JORDAN LIN
Denver, CO | jordan.lin@email.com | +1-555-8831 | linkedin.com/in/jordanlin

SUMMARY
Versatile Full-Stack Software Engineer with 4 years of professional experience across Python backend architectures and modern JavaScript user interfaces. Skilled in building reliable APIs, managing relational databases, and constructing user-centric dashboards. Solid foundational knowledge of frontend technologies, looking to grow further into software architecture and advanced responsive styling paradigms.

TECHNICAL SKILLS
- Frontend: JavaScript (ES6), React, HTML, CSS, Bootstrap
- Backend: Python, Django, Flask, Node.js, Express
- Databases: PostgreSQL, MongoDB, Redis
- Infrastructure: Docker, AWS (S3, EC2), Git, CI/CD pipelines

PROFESSIONAL EXPERIENCE
Full Stack Engineer | Apex Financial | 2022 - Present
- Maintained and expanded critical features of a financial transaction dashboard using React and Python (Django).
- Designed and documented clean, RESTful APIs using Django REST Framework for web and mobile consumer streams.
- Replaced custom Bootstrap styling with initial Tailwind utility tests, improving loading speeds across mobile portals.
- Managed PostgreSQL database schemas, indexing queries to cut server database response times by 20%.

Software Engineer | DevFlow Solutions | 2020 - 2022
- Developed responsive landing pages and dashboard modules in React, ensuring cross-browser compatibility.
- Integrated third-party APIs (Stripe, Twilio) for subscription models and sms notification networks.
- Authored unit tests in PyTest and Jest, ensuring 75% coverage across new logic directories.

EDUCATION
Bachelor of Science in Computer Science | Colorado State University`
  },
  {
    id: "low-match",
    name: "Sarah Patel (Low Match - Backend Data Engineer)",
    type: "Data/Backend Specialist",
    text: `SARAH PATEL
Seattle, WA | sarah.patel@datahub.net | github.com/spatel-data

PROFESSIONAL SUMMARY
Analytical Data Engineer with 3+ years of experience constructing robust data pipelines, orchestrating large datasets, and implementing server-side logic. Expertise in Python, PyTorch, SQL database management, and large-scale parallel processing. Solid track record in database tuning, ETL workflows, and model deployment configurations. Highly focused on high-volume statistics, with minimal frontend involvement.

TECHNICAL SPECIALTIES
- Data Engineering: Python, SQL, Apache Spark, Airflow, Hadoop
- AI & ML: PyTorch, TensorFlow, Pandas, NumPy, Scikit-Learn
- Databases: PostgreSQL, Snowflake, MySQL, Redis, MongoDB
- Platforms & Tools: AWS (S3, Redshift), Docker, Linux, Git, Jenkins

EXPERIENCE
Associate Data Engineer | DataMax Corp | 2023 - Present
- Created and optimized Apache Airflow DAGs for ingesting 15M+ daily transaction logs into AWS Redshift clusters.
- Developed scalable Python ETL microservices, parsing and cleaning complex unstructured JSON documents.
- Co-developed a predictive machine learning pipeline in PyTorch, deploying model checkpoints within Docker containers.
- Collaborated with system administrators to maintain database cluster configurations.

Junior Data Analyst | Insight Analytics | 2021 - 2023
- Written complex SQL queries and window functions to generate executive operations performance dashboards.
- Utilized Pandas and NumPy to execute statistical trend analyses, identifying core product retention variables.
- Maintained Docker files and managed local dev environments.

EDUCATION
Bachelor of Science in Data Science | University of Washington`
  }
];

// ==========================================
// CODE WALKTHROUGH SNIPPETS
// ==========================================

const CODE_WALKTHROUGH = {
  installation: `# 1. Initialize modern Next.js project
npx create-next-app@latest job-board-ai --typescript --tailwind --eslint

# 2. Navigate to project root
cd job-board-ai

# 3. Install required AI and Database SDKs
npm install openai @supabase/supabase-js

# 4. Install server-side PDF parsing tools
npm install pdf-parse
npm install --save-dev @types/pdf-parse`,

  schema: `-- Enable the vector extension in your Supabase Postgres database
create extension if not exists vector;

-- Create the resumes table to store extracted text and high-dimensional embeddings
create table resumes (
  id uuid primary key default gen_random_uuid(),
  content text not null,                -- Raw extracted text from PDF
  embedding vector(1536) not null,      -- 1536-dim OpenAI text-embedding-3-small
  metadata jsonb default '{}'::jsonb,   -- Upload filename, timestamp, size
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create a spatial index to enable rapid Approximate Nearest Neighbor (ANN) search
create index on resumes using hnsw (embedding vector_cosine_ops);

-- Create a PostgreSQL function (RPC) to calculate vector cosine similarity
create or replace function match_resumes (
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
returns table (
  id uuid,
  content text,
  metadata jsonb,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    resumes.id,
    resumes.content,
    resumes.metadata,
    1 - (resumes.embedding <=> query_embedding) as similarity -- Cosine Similarity formula
  from resumes
  where 1 - (resumes.embedding <=> query_embedding) > match_threshold
  order by resumes.embedding <=> query_embedding
  limit match_count;
end;
$$;`,

  apiRoute: `import { NextRequest, NextResponse } from "next/server";
import pdf from "pdf-parse";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("resume") as File;
    const jobDescription = formData.get("jobDescription") as string;
    
    // Parse uploaded PDF
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const pdfData = await pdf(buffer);
    const resumeText = pdfData.text;

    // Initialize OpenAI
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

    // Generate embedding for Resume Text
    const resumeResponse = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: resumeText
    });
    const resumeEmbedding = resumeResponse.data[0].embedding;

    // Generate embedding for Job Description
    const jdResponse = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: jobDescription
    });
    const jdEmbedding = jdResponse.data[0].embedding;

    // Optional: Query/Insert into Supabase
    const supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );
    
    const { data, error } = await supabase.rpc("match_resumes", {
      query_embedding: resumeEmbedding,
      match_threshold: 0.3,
      match_count: 5
    });

    // Alternatively, calculate cosine similarity client/server side
    const similarity = calculateCosine(resumeEmbedding, jdEmbedding);

    return NextResponse.json({ score: Math.round(similarity * 100) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

function calculateCosine(vecA: number[], vecB: number[]) {
  const dot = vecA.reduce((sum, val, i) => sum + val * vecB[i], 0);
  const magA = Math.sqrt(vecA.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(vecB.reduce((sum, val) => sum + val * val, 0));
  return dot / (magA * magB);
}`,

  math: `// JS implementation of vector cosine similarity
// Formula: Similarity = (A • B) / (||A|| * ||B||)
export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  if (vecA.length !== vecB.length) {
    throw new Error("Vectors must have identical dimensions");
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    magnitudeA += vecA[i] * vecA[i];
    magnitudeB += vecB[i] * vecB[i];
  }

  const normA = Math.sqrt(magnitudeA);
  const normB = Math.sqrt(magnitudeB);

  if (normA === 0 || normB === 0) {
    return 0; // Prevent division by zero
  }

  return dotProduct / (normA * normB);
}`
};

export default function SmartJobBoard() {
  // --- STATE PARAMETERS ---
  const [selectedJobId, setSelectedJobId] = useState(MOCK_JOBS[0].id);
  const [customJobDesc, setCustomJobDesc] = useState("");
  const [useCustomJob, setUseCustomJob] = useState(false);
  
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [selectedResumeId, setSelectedResumeId] = useState<string>("high-match");

  // Credentials for Live Mode
  const [openaiKey, setOpenaiKey] = useState("");
  const [supabaseUrl, setSupabaseUrl] = useState("");
  const [supabaseKey, setSupabaseKey] = useState("");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLiveActive, setIsLiveActive] = useState(false);

  // Pipeline execution state
  const [matchingInProgress, setMatchingInProgress] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(0); // 0: idle, 1: text-extraction, 2: embedding, 3: cosine-similarity, 4: results
  const [animatedTextSnippet, setAnimatedTextSnippet] = useState("");
  const [simulatedVectors, setSimulatedVectors] = useState<number[]>([]);

  // Results State
  const [matchResult, setMatchResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeResultTab, setActiveResultTab] = useState<"strengths" | "gaps" | "tips" | "resume-text">("strengths");
  
  // Tech Walkthrough Tabs
  const [activeCodeTab, setActiveCodeTab] = useState<"install" | "schema" | "api" | "math">("install");
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textTerminalEndRef = useRef<HTMLDivElement>(null);

  // Get active job description
  const activeJob = MOCK_JOBS.find(j => j.id === selectedJobId)!;
  const currentJobDescriptionText = useCustomJob ? customJobDesc : activeJob.description;

  // Sync Live Status indicator
  useEffect(() => {
    if (openaiKey.trim()) {
      setIsLiveActive(true);
    } else {
      setIsLiveActive(false);
    }
  }, [openaiKey]);

  // Copy-to-clipboard handler
  const copyCodeToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedStates(prev => ({ ...prev, [key]: false }));
    }, 2000);
  };

  // Preloaded resume selection sync
  useEffect(() => {
    if (selectedResumeId && selectedResumeId !== "custom") {
      const selected = PRELOADED_RESUMES.find(r => r.id === selectedResumeId);
      if (selected) {
        setResumeText(selected.text);
        setUploadedFile(null);
      }
    }
  }, [selectedResumeId]);

  // Handle PDF/TXT file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFile(file);
    setSelectedResumeId("custom");
    setResumeText(""); // will extract via API

    // Quick visual cue of processing file
    setPipelineStep(0);
    setMatchResult(null);
    setErrorMsg("");
  };

  // Drag and drop handlers
  const [isDragging, setIsDragging] = useState(false);
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setUploadedFile(file);
      setSelectedResumeId("custom");
      setResumeText("");
      setMatchResult(null);
      setErrorMsg("");
    }
  };

  // Trigger main alignment pipeline
  const runSemanticAlignment = async () => {
    setMatchingInProgress(true);
    setErrorMsg("");
    setMatchResult(null);
    setPipelineStep(1); // 1: Text extraction

    // Retrieve resume input source
    const payload = new FormData();
    payload.append("jobDescription", currentJobDescriptionText);
    
    if (openaiKey.trim()) {
      payload.append("openaiKey", openaiKey);
      if (supabaseUrl.trim() && supabaseKey.trim()) {
        payload.append("supabaseUrl", supabaseUrl);
        payload.append("supabaseKey", supabaseKey);
      }
    }

    if (selectedResumeId === "custom") {
      if (!uploadedFile) {
        setErrorMsg("Please upload a PDF/TXT resume or select one of the preloaded profiles first.");
        setMatchingInProgress(false);
        setPipelineStep(0);
        return;
      }
      payload.append("resume", uploadedFile);
    } else {
      payload.append("resumeText", resumeText);
    }

    // Step 1 animation: Extracted text stream simulation
    const simulatedText = selectedResumeId === "custom" 
      ? `[FILE INFO] Parsing file: ${uploadedFile?.name}... Type: ${uploadedFile?.type}...\n[EXTRACTING] Scanning document layout streams...\n[PARSING] Recovering ASCII characters...\n[SUCCESS] Extraction completed.` 
      : resumeText;

    let textIdx = 0;
    const interval = setInterval(() => {
      setAnimatedTextSnippet(simulatedText.slice(0, textIdx) + "█");
      textIdx += 15;
      if (textIdx > 400 || textIdx > simulatedText.length) {
        clearInterval(interval);
      }
    }, 15);

    try {
      // API call to next.js backend
      const res = await fetch("/api/match", {
        method: "POST",
        body: payload
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze resume.");
      }

      // Step 2: Vector embedding animation
      clearInterval(interval);
      setAnimatedTextSnippet(data.extractedText);
      setPipelineStep(2);

      // Generate a mock array of 1536 floating values for visualization
      const mockVector = Array.from({ length: 64 }, () => Math.random() * 2 - 1);
      setSimulatedVectors(mockVector);

      await new Promise(r => setTimeout(r, 1200));

      // Step 3: Cosine Similarity calculation animation
      setPipelineStep(3);
      await new Promise(r => setTimeout(r, 1400));

      // Step 4: Finalizing & outputting results
      setPipelineStep(4);
      setMatchResult(data);
      
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected error occurred during processing.");
      setPipelineStep(0);
    } finally {
      setMatchingInProgress(false);
    }
  };

  // Reset demo
  const resetDemo = () => {
    setMatchResult(null);
    setPipelineStep(0);
    setErrorMsg("");
    setUploadedFile(null);
    setSelectedResumeId("high-match");
    setResumeText(PRELOADED_RESUMES[0].text);
  };

  // CSS for matching level color rings
  const getScoreColorClass = (score: number) => {
    if (score >= 80) return "text-emerald-500 stroke-emerald-500";
    if (score >= 50) return "text-amber-500 stroke-amber-500";
    return "text-rose-500 stroke-rose-500";
  };

  const getScoreBgColorClass = (score: number) => {
    if (score >= 80) return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    if (score >= 50) return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    return "bg-rose-500/10 text-rose-400 border-rose-500/20";
  };

  return (
    <div className="flex-1 bg-zinc-950 text-zinc-100 flex flex-col font-sans relative overflow-hidden">
      
      {/* Background radial glows for high-tech premium aesthetics */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none animate-float-1" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none animate-float-2" />
      <div className="absolute top-[40%] left-[45%] w-[400px] h-[400px] rounded-full bg-emerald-900/5 blur-[100px] pointer-events-none animate-float-3" />

      {/* Glassmorphic Navbar */}
      <header className="sticky top-0 z-40 bg-zinc-950/75 backdrop-blur-xl border-b border-zinc-800/80 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
              TalentVector
            </h1>
            <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Smart Job Board</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Mode Badge Indicator */}
          <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium font-mono ${
            isLiveActive 
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
              : "bg-blue-500/10 text-blue-400 border-blue-500/20"
          }`}>
            <span className={`h-1.5 w-1.5 rounded-full ${isLiveActive ? "bg-emerald-400 animate-pulse" : "bg-blue-400 animate-pulse"}`} />
            {isLiveActive ? "LIVE MODE ACTIVE" : "LOCAL DEMO MODE"}
          </div>

          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-sm font-medium transition-all"
          >
            <Settings className="h-4 w-4 text-zinc-400" />
            <span className="hidden md:inline">API Config</span>
          </button>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-12 z-10">
        
        {/* ==========================================
            HERO SECTION & PROBLEM STATEMENT
            ========================================== */}
        <section className="text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 py-4 border-b border-zinc-900 pb-12">
          <div className="flex-1 flex flex-col gap-4">
            <div className="inline-flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-medium font-mono bg-blue-500/10 text-blue-400 border border-blue-500/25">
                Embeddings / semantic search
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium font-mono bg-amber-500/10 text-amber-400 border border-amber-500/25">
                Next.js
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                Supabase
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium font-mono bg-rose-500/10 text-rose-400 border border-rose-500/25">
                OpenAI API
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-white mt-2">
              Smart job board with <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400">
                AI resume matching
              </span>
            </h2>

            <p className="text-zinc-400 max-w-xl text-base md:text-lg leading-relaxed mt-1">
              Job seekers send generic CVs and get no feedback. Recruiters are flooded with irrelevant applications. 
              <strong> TalentVector</strong> scores how well each resume matches a given job description using vector cosine similarity.
            </p>
          </div>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-blue-500/30 transition-all flex flex-col justify-between gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-blue-500/5 blur-2xl pointer-events-none group-hover:bg-blue-500/10 transition-all" />
              <div>
                <span className="text-[10px] font-mono tracking-widest text-blue-400 font-bold uppercase">Problem</span>
                <h3 className="font-bold text-white text-base mt-1">Semantic Similarity</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                  Match candidate resumes to complex job descriptions using advanced high-dimensional neural vector embeddings rather than simplistic, easily-gamed keywords.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-purple-500/30 transition-all flex flex-col justify-between gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-purple-500/5 blur-2xl pointer-events-none group-hover:bg-purple-500/10 transition-all" />
              <div>
                <span className="text-[10px] font-mono tracking-widest text-purple-400 font-bold uppercase">Where to Build</span>
                <h3 className="font-bold text-white text-base mt-1">Stack Ecosystem</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                  Developed securely within a VS Code & Next.js environment, designed for serverless deployment on Vercel, backed by a persistent relational database on Supabase.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            THE LIVE PLAYGROUND PLAYGROUND
            ========================================== */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">AI Matching Playground</h3>
              <p className="text-sm text-zinc-400 mt-1">Select a vacancy profile and upload or pick a candidate resume to witness the matching algorithm.</p>
            </div>

            {matchResult && (
              <button 
                onClick={resetDemo}
                className="self-start flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-400 hover:text-white transition-all"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset Engine
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT INPUT PANEL: JOBS AND RESUMES */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* SECTION: JOB SELECTION */}
              <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-900 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-blue-400" />
                    <span className="font-bold text-sm text-white">1. Select Job Vacancy</span>
                  </div>

                  <div className="flex rounded-lg bg-zinc-950 p-1 border border-zinc-800/80 text-[11px] font-medium">
                    <button 
                      onClick={() => setUseCustomJob(false)}
                      className={`px-2.5 py-1 rounded-md transition-all ${!useCustomJob ? "bg-zinc-850 text-white font-semibold" : "text-zinc-400"}`}
                    >
                      Preset Templates
                    </button>
                    <button 
                      onClick={() => setUseCustomJob(true)}
                      className={`px-2.5 py-1 rounded-md transition-all ${useCustomJob ? "bg-zinc-850 text-white font-semibold" : "text-zinc-400"}`}
                    >
                      Custom Description
                    </button>
                  </div>
                </div>

                {!useCustomJob ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {MOCK_JOBS.map(job => (
                        <button
                          key={job.id}
                          onClick={() => setSelectedJobId(job.id)}
                          className={`p-3 text-left rounded-xl border transition-all flex flex-col gap-1.5 ${
                            selectedJobId === job.id 
                              ? "bg-blue-600/10 border-blue-500/50 shadow-md shadow-blue-500/5" 
                              : "bg-zinc-950/60 border-zinc-800 hover:border-zinc-700"
                          }`}
                        >
                          <span className={`text-[10px] font-mono font-semibold tracking-wider uppercase ${selectedJobId === job.id ? "text-blue-400" : "text-zinc-500"}`}>
                            {job.department}
                          </span>
                          <span className="font-bold text-xs text-white leading-tight truncate">{job.title}</span>
                          <span className="text-[10px] text-zinc-400">{job.experience}</span>
                        </button>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 flex flex-col gap-2 relative">
                      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 font-medium">
                        <span>EST. COMP: {activeJob.salary}</span>
                        <span>CORE: {activeJob.tags.slice(0, 2).join(", ")}</span>
                      </div>
                      <p className="leading-relaxed whitespace-pre-line font-sans no-scrollbar max-h-[140px] overflow-y-auto">
                        {activeJob.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-zinc-400 font-bold uppercase">Paste Custom Job Description</label>
                    <textarea
                      value={customJobDesc}
                      onChange={(e) => setCustomJobDesc(e.target.value)}
                      placeholder={`Paste roles, technical skills and expectations. For example:\n- Must have 3 years React & TypeScript development experience.\n- Familiarity with vector embeddings, similarity scores, and relational database systems.\n- Excellent English writing skills...`}
                      className="w-full h-[180px] rounded-xl bg-zinc-950 border border-zinc-800 p-4 text-xs font-sans text-zinc-300 focus:outline-none focus:border-blue-500 transition-all resize-none"
                    />
                  </div>
                )}
              </div>

              {/* SECTION: RESUME SELECTION */}
              <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-900 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-purple-400" />
                    <span className="font-bold text-sm text-white">2. Select or Upload Resume</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  {PRELOADED_RESUMES.map(res => (
                    <button
                      key={res.id}
                      onClick={() => setSelectedResumeId(res.id)}
                      className={`p-3 text-left rounded-xl border transition-all flex flex-col gap-1 ${
                        selectedResumeId === res.id 
                          ? "bg-purple-600/10 border-purple-500/50 shadow-md shadow-purple-500/5" 
                          : "bg-zinc-950/60 border-zinc-800 hover:border-zinc-700"
                      }`}
                    >
                      <span className={`text-[10px] font-mono font-bold tracking-wider uppercase ${selectedResumeId === res.id ? "text-purple-400" : "text-zinc-500"}`}>
                        {res.type}
                      </span>
                      <span className="font-bold text-xs text-white leading-tight truncate">{res.name.split(" ")[0]}</span>
                      <span className="text-[10px] text-zinc-400">Template Profile</span>
                    </button>
                  ))}

                  <button
                    onClick={() => {
                      setSelectedResumeId("custom");
                      fileInputRef.current?.click();
                    }}
                    className={`p-3 text-left rounded-xl border transition-all flex flex-col justify-center items-center gap-1 border-dashed ${
                      selectedResumeId === "custom" 
                        ? "bg-purple-600/10 border-purple-500/60" 
                        : "bg-zinc-950/40 border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    <UploadCloud className={`h-4 w-4 ${selectedResumeId === "custom" ? "text-purple-400" : "text-zinc-400"}`} />
                    <span className="font-bold text-xs text-white">Custom PDF</span>
                    <span className="text-[10px] text-zinc-400">Upload File</span>
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept=".pdf,.txt"
                    className="hidden"
                  />
                </div>

                {selectedResumeId === "custom" ? (
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`p-6 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${
                      isDragging 
                        ? "border-purple-400 bg-purple-500/5" 
                        : uploadedFile 
                          ? "border-purple-500/50 bg-purple-500/5" 
                          : "border-zinc-800 bg-zinc-950 hover:border-zinc-700"
                    }`}
                  >
                    <UploadCloud className="h-8 w-8 text-purple-400 animate-bounce" />
                    {uploadedFile ? (
                      <div className="text-center">
                        <p className="text-xs font-bold text-white">{uploadedFile.name}</p>
                        <p className="text-[10px] text-zinc-500 mt-1 font-mono">{(uploadedFile.size / 1024).toFixed(1)} KB • CLICK OR DRAG TO REPLACE</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <p className="text-xs text-zinc-300 font-semibold">Drag & Drop Resume Here or Click to Browse</p>
                        <p className="text-[10px] text-zinc-500 mt-1 font-mono">SUPPORTS .PDF & .TXT FILE FORMATS</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 font-medium border-b border-zinc-900 pb-1.5">
                      <span>PRELOADED PREVIEW:</span>
                      <span>UTF-8 ENCODING</span>
                    </div>
                    <p className="leading-relaxed whitespace-pre-line font-mono max-h-[140px] overflow-y-auto no-scrollbar pt-1.5 text-zinc-400">
                      {resumeText}
                    </p>
                  </div>
                )}

                <button
                  disabled={matchingInProgress}
                  onClick={runSemanticAlignment}
                  className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-purple-500/10 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  {matchingInProgress ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Computing Vector Math...
                    </>
                  ) : (
                    <>
                      <Cpu className="h-4 w-4" />
                      Run Semantic AI Matching
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>

            </div>

            {/* RIGHT DISPLAY PANEL: LIVE DYNAMIC ANIMATIONS / MATCH REPORT */}
            <div className="lg:col-span-5 flex flex-col gap-6">

              {/* SECTION: INTERACTIVE PIPELINE DYNAMIC ANIMATIONS */}
              {pipelineStep > 0 && pipelineStep < 4 && (
                <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-900 flex flex-col gap-6 animate-pulse-glow">
                  <div className="flex items-center gap-2 border-b border-zinc-850 pb-3">
                    <Terminal className="h-4 w-4 text-emerald-400" />
                    <span className="font-bold text-sm text-white">Pipeline Processing Visualizer</span>
                  </div>

                  {/* STEP 1: PARSING TEXT */}
                  {pipelineStep === 1 && (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-400">1. DOCUMENT PARSING</span>
                        <span className="text-emerald-400 animate-pulse">EXTRACTING RAW TEXT...</span>
                      </div>
                      
                      <div className="relative h-44 w-full bg-zinc-950 rounded-xl border border-zinc-800 p-4 font-mono text-[10px] text-emerald-400/80 overflow-hidden flex flex-col justify-end gap-1">
                        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-zinc-950 to-transparent pointer-events-none" />
                        <div className="absolute top-0 inset-x-0 h-1 bg-emerald-500/40 animate-scan pointer-events-none" />
                        <div className="whitespace-pre-line leading-normal break-all select-none">
                          {animatedTextSnippet}
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-500 leading-normal">
                        Using Server-side Node.js <code className="font-mono text-zinc-300">pdf-parse</code> binary streams to extract printable characters from raw PDF buffer.
                      </p>
                    </div>
                  )}

                  {/* STEP 2: EMBEDDING VECTORS */}
                  {pipelineStep === 2 && (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-400">2. SEMANTIC EMBEDDING</span>
                        <span className="text-blue-400 animate-pulse">GENERATING VECTOR SPACE...</span>
                      </div>
                      
                      <div className="h-44 w-full bg-zinc-950 rounded-xl border border-zinc-800 p-4 font-mono text-[9px] text-blue-400/80 overflow-y-auto no-scrollbar grid grid-cols-8 gap-1.5 items-center justify-items-center">
                        {simulatedVectors.map((val, idx) => (
                          <div 
                            key={idx}
                            style={{ opacity: Math.abs(val) }}
                            className="w-full text-center py-1 rounded bg-blue-500/10 border border-blue-500/20 truncate animate-pulse"
                          >
                            {val.toFixed(2)}
                          </div>
                        ))}
                      </div>
                      <p className="text-[11px] text-zinc-500 leading-normal">
                        Sending tokenized strings to OpenAI <code className="font-mono text-zinc-300">text-embedding-3-small</code> API, mapping the CV content into a high-dimensional vector space of <strong>1,536 dimensions</strong>.
                      </p>
                    </div>
                  )}

                  {/* STEP 3: COSINE SIMILARTY FORMULA */}
                  {pipelineStep === 3 && (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-400">3. VECTOR MATRIX MATCH</span>
                        <span className="text-purple-400 animate-pulse">CALCULATING COSINE SIMILARITY...</span>
                      </div>
                      
                      <div className="h-44 w-full bg-zinc-950 rounded-xl border border-zinc-850 flex flex-col justify-center items-center gap-4 p-4 font-mono text-center">
                        {/* Cosine math graphic */}
                        <div className="flex flex-col gap-1 items-center">
                          <div className="text-sm font-semibold tracking-wide text-zinc-200">
                            Similarity = <span className="text-blue-400">A</span> &bull; <span className="text-purple-400">B</span> / (||A|| &times; ||B||)
                          </div>
                          <div className="w-48 h-[1px] bg-zinc-700 my-1" />
                          <div className="text-xs text-zinc-500">
                            cos(&theta;) = dot_product / (magA &times; magB)
                          </div>
                        </div>

                        {/* Animated intersecting rings */}
                        <div className="flex items-center gap-2">
                          <div className="h-10 w-10 rounded-full border-2 border-blue-500/50 bg-blue-500/5 animate-pulse" />
                          <div className="h-2 w-12 border-t-2 border-dashed border-zinc-700" />
                          <div className="h-10 w-10 rounded-full border-2 border-purple-500/50 bg-purple-500/5 animate-pulse" />
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-500 leading-normal">
                        Evaluating the geometric angle &theta; between the Resume vector (A) and Job description vector (B). Values closer to 1.0 indicate semantic matches, regardless of strict keyword overlaps.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* STATE: IDLE GRAPHIC OR MOCK RESULTS */}
              {pipelineStep === 0 && !matchResult && !errorMsg && (
                <div className="p-8 rounded-2xl bg-zinc-900/20 border border-zinc-900/60 border-dashed min-h-[300px] flex flex-col justify-center items-center text-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 animate-bounce">
                    <Cpu className="h-6 w-6 text-zinc-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-zinc-300">Semantic Matching Engine Idle</h4>
                    <p className="text-xs text-zinc-500 max-w-[280px] mx-auto mt-1.5 leading-normal">
                      Input your parameters and click "Run Semantic AI Matching" to start the high-dimensional matching process.
                    </p>
                  </div>
                </div>
              )}

              {/* STATE: ERROR REPORT */}
              {errorMsg && (
                <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-rose-400">
                    <AlertTriangle className="h-5 w-5" />
                    <span className="font-bold text-sm">Processing Pipeline Aborted</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-normal font-mono bg-zinc-950 p-3 rounded-lg border border-zinc-900">
                    {errorMsg}
                  </p>
                  <button 
                    onClick={runSemanticAlignment}
                    className="self-end px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs transition-all cursor-pointer"
                  >
                    Retry Analysis
                  </button>
                </div>
              )}

              {/* STATE: FULL MATCH RESULTS REPORT CARD */}
              {matchResult && (
                <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/60 transition-all flex flex-col gap-6 animate-border-glow">
                  
                  {/* Results Header */}
                  <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
                    <div>
                      <h4 className="font-extrabold text-white text-base tracking-tight">Alignment Scorecard</h4>
                      <p className="text-[10px] text-zinc-500 font-mono tracking-wide mt-0.5">
                        MATCH COMPUTED VIA {matchResult.mode === "live" ? "OPENAI EMBEDDINGS" : "NLP SEMANTIC FALLBACK"}
                      </p>
                    </div>

                    {matchResult.supabaseSaved && (
                      <span className="px-2.5 py-1 rounded-md text-[9px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 flex items-center gap-1 animate-pulse">
                        <Database className="h-3 w-3" />
                        STORED
                      </span>
                    )}
                  </div>

                  {/* Score Visualization Grid */}
                  <div className="grid grid-cols-12 gap-6 items-center">
                    
                    {/* Big Circular Progress Meter */}
                    <div className="col-span-12 sm:col-span-5 flex flex-col items-center justify-center gap-2">
                      <div className="relative h-28 w-28 flex items-center justify-center">
                        {/* Background SVG Circle */}
                        <svg className="absolute transform -rotate-90 w-full h-full">
                          <circle
                            cx="56"
                            cy="56"
                            r="48"
                            strokeWidth="8"
                            stroke="rgba(39, 39, 42, 0.4)"
                            fill="transparent"
                          />
                          <circle
                            cx="56"
                            cy="56"
                            r="48"
                            strokeWidth="8"
                            strokeDasharray={2 * Math.PI * 48}
                            strokeDashoffset={2 * Math.PI * 48 * (1 - matchResult.score / 100)}
                            className={`transition-all duration-1000 ease-out ${getScoreColorClass(matchResult.score)}`}
                            fill="transparent"
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="flex flex-col items-center justify-center text-center">
                          <span className="text-2xl font-black tracking-tighter text-white">{matchResult.score}%</span>
                          <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-semibold">Match</span>
                        </div>
                      </div>
                      
                      <div className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getScoreBgColorClass(matchResult.score)}`}>
                        {matchResult.score >= 80 ? "STRONG RELEVANCE" : matchResult.score >= 50 ? "MODERATE COMPATIBILITY" : "LOW RELEVANCE"}
                      </div>
                    </div>

                    {/* Quick Metadata Stats */}
                    <div className="col-span-12 sm:col-span-7 flex flex-col gap-3 font-mono text-[11px] text-zinc-400">
                      <div className="flex items-center justify-between border-b border-zinc-850 pb-1.5">
                        <span className="text-zinc-500">ACADEMICS</span>
                        <span className="text-white font-sans text-right font-medium max-w-[130px] truncate" title={matchResult.education}>
                          {matchResult.education}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between border-b border-zinc-850 pb-1.5">
                        <span className="text-zinc-500">SEMANTIC COSINE</span>
                        <span className="text-white text-right font-medium">
                          {matchResult.rawSimilarity.toFixed(4)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pb-1">
                        <span className="text-zinc-500">SKILLS ALIGNED</span>
                        <span className="text-emerald-400 text-right font-bold">
                          {matchResult.matchedSkills.length} Checked
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Skills tags view */}
                  <div className="flex flex-col gap-3 pt-2">
                    <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase">Technical Skill Analysis</span>
                    
                    <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto no-scrollbar">
                      {matchResult.matchedSkills.map((sk: string, idx: number) => (
                        <span key={idx} className="px-2.5 py-1 rounded-md text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 flex items-center gap-1">
                          <CheckCircle className="h-3 w-3 text-emerald-400" />
                          {sk}
                        </span>
                      ))}

                      {matchResult.missingSkills.map((sk: string, idx: number) => (
                        <span key={idx} className="px-2.5 py-1 rounded-md text-[10px] bg-zinc-950 text-zinc-500 border border-zinc-900 flex items-center gap-1">
                          <Info className="h-3 w-3 text-zinc-600" />
                          {sk}
                        </span>
                      ))}

                      {matchResult.matchedSkills.length === 0 && matchResult.missingSkills.length === 0 && (
                        <span className="text-xs text-zinc-500 italic">No explicit technical skills could be extracted for categorizing.</span>
                      )}
                    </div>
                  </div>

                  {/* Tabs Selector for detailed advice */}
                  <div className="flex flex-col gap-3 pt-2">
                    <div className="flex border-b border-zinc-800 text-[11px] font-bold">
                      <button
                        onClick={() => setActiveResultTab("strengths")}
                        className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                          activeResultTab === "strengths" 
                            ? "border-emerald-500 text-white" 
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <Award className="h-3.5 w-3.5" />
                        Strengths
                      </button>
                      
                      <button
                        onClick={() => setActiveResultTab("gaps")}
                        className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                          activeResultTab === "gaps" 
                            ? "border-amber-500 text-white" 
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Skill Gaps
                      </button>

                      <button
                        onClick={() => setActiveResultTab("tips")}
                        className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                          activeResultTab === "tips" 
                            ? "border-purple-500 text-white" 
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <Lightbulb className="h-3.5 w-3.5" />
                        Tips
                      </button>

                      <button
                        onClick={() => setActiveResultTab("resume-text")}
                        className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                          activeResultTab === "resume-text" 
                            ? "border-zinc-500 text-white" 
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <Terminal className="h-3.5 w-3.5" />
                        Extracted text
                      </button>
                    </div>

                    {/* Tab panels details */}
                    <div className="min-h-[140px] pt-1">
                      
                      {activeResultTab === "strengths" && (
                        <ul className="flex flex-col gap-2.5">
                          {matchResult.analysis.strengths.map((str: string, idx: number) => (
                            <li key={idx} className="flex gap-2.5 items-start text-xs text-zinc-300 leading-normal">
                              <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                              {str}
                            </li>
                          ))}
                        </ul>
                      )}

                      {activeResultTab === "gaps" && (
                        <ul className="flex flex-col gap-2.5">
                          {matchResult.analysis.weaknesses.map((wk: string, idx: number) => (
                            <li key={idx} className="flex gap-2.5 items-start text-xs text-zinc-300 leading-normal">
                              <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                              {wk}
                            </li>
                          ))}
                        </ul>
                      )}

                      {activeResultTab === "tips" && (
                        <ul className="flex flex-col gap-2.5">
                          {matchResult.analysis.tips.map((tp: string, idx: number) => (
                            <li key={idx} className="flex gap-2.5 items-start text-xs text-zinc-300 leading-normal">
                              <Lightbulb className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
                              {tp}
                            </li>
                          ))}
                        </ul>
                      )}

                      {activeResultTab === "resume-text" && (
                        <div className="h-[140px] w-full bg-zinc-950 rounded-lg border border-zinc-850 p-3 font-mono text-[10px] text-zinc-400 overflow-y-auto no-scrollbar whitespace-pre-line leading-relaxed">
                          {matchResult.extractedText}
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              )}

            </div>

          </div>
        </section>

        {/* ==========================================
            TECHNICAL IMPLEMENTATION ARCHITECTURE DETAILS
            ========================================== */}
        <section className="flex flex-col gap-6 border-t border-zinc-900 pt-12">
          <div>
            <h3 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
              <Code className="h-5 w-5 text-blue-400" />
              Technical Implementation Hub
            </h3>
            <p className="text-sm text-zinc-400 mt-1">Explore the exact database schemas, dependency commands, API route code, and vector mathematics driving TalentVector.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Nav List */}
            <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar">
              <button
                onClick={() => setActiveCodeTab("install")}
                className={`flex-1 lg:flex-none p-4 text-left rounded-xl border transition-all flex items-center gap-3 shrink-0 lg:shrink cursor-pointer ${
                  activeCodeTab === "install" 
                    ? "bg-zinc-900 border-zinc-800 text-white font-bold" 
                    : "bg-transparent border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Terminal className="h-4 w-4 text-zinc-400" />
                <div className="hidden sm:block">
                  <h5 className="text-xs leading-none">1. DEPENDENCIES</h5>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase">npm CLI Command Setup</p>
                </div>
                <span className="sm:hidden text-xs">1. CLI Setup</span>
              </button>

              <button
                onClick={() => setActiveCodeTab("schema")}
                className={`flex-1 lg:flex-none p-4 text-left rounded-xl border transition-all flex items-center gap-3 shrink-0 lg:shrink cursor-pointer ${
                  activeCodeTab === "schema" 
                    ? "bg-zinc-900 border-zinc-800 text-white font-bold" 
                    : "bg-transparent border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Database className="h-4 w-4 text-purple-400" />
                <div className="hidden sm:block">
                  <h5 className="text-xs leading-none">2. DATABASE SCHEMA</h5>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase">Supabase SQL pgvector</p>
                </div>
                <span className="sm:hidden text-xs">2. SQL Schema</span>
              </button>

              <button
                onClick={() => setActiveCodeTab("api")}
                className={`flex-1 lg:flex-none p-4 text-left rounded-xl border transition-all flex items-center gap-3 shrink-0 lg:shrink cursor-pointer ${
                  activeCodeTab === "api" 
                    ? "bg-zinc-900 border-zinc-800 text-white font-bold" 
                    : "bg-transparent border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <FileCode className="h-4 w-4 text-blue-400" />
                <div className="hidden sm:block">
                  <h5 className="text-xs leading-none">3. PARSING & EMBEDDING API</h5>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase">Next.js Server POST Route</p>
                </div>
                <span className="sm:hidden text-xs">3. Server API</span>
              </button>

              <button
                onClick={() => setActiveCodeTab("math")}
                className={`flex-1 lg:flex-none p-4 text-left rounded-xl border transition-all flex items-center gap-3 shrink-0 lg:shrink cursor-pointer ${
                  activeCodeTab === "math" 
                    ? "bg-zinc-900 border-zinc-800 text-white font-bold" 
                    : "bg-transparent border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Sliders className="h-4 w-4 text-emerald-400" />
                <div className="hidden sm:block">
                  <h5 className="text-xs leading-none">4. VECTOR MATHEMATICS</h5>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase">Cosine Similarity in JS</p>
                </div>
                <span className="sm:hidden text-xs">4. Math Logic</span>
              </button>
            </div>

            {/* Right Display Panel */}
            <div className="lg:col-span-8 p-5 rounded-2xl bg-zinc-900/30 border border-zinc-900 flex flex-col gap-4">
              
              {/* Box Metadata */}
              <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-500 animate-ping" />
                  <span className="font-mono text-[10px] font-bold text-zinc-400 tracking-wide">
                    {activeCodeTab === "install" && "SHELL TERMINAL CLI"}
                    {activeCodeTab === "schema" && "POSTGRESQL CONFIG SCHEMA"}
                    {activeCodeTab === "api" && "NEXT.JS SERVER ROUTE.TS"}
                    {activeCodeTab === "math" && "SEMANTIC COSINE HELPER"}
                  </span>
                </div>

                <button
                  onClick={() => {
                    const textToCopy = 
                      activeCodeTab === "install" ? CODE_WALKTHROUGH.installation :
                      activeCodeTab === "schema" ? CODE_WALKTHROUGH.schema :
                      activeCodeTab === "api" ? CODE_WALKTHROUGH.apiRoute :
                      CODE_WALKTHROUGH.math;
                    copyCodeToClipboard(textToCopy, activeCodeTab);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  {copiedStates[activeCodeTab] ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      COPIED!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      COPY CODE
                    </>
                  )}
                </button>
              </div>

              {/* Code Snippet Box */}
              <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-4 overflow-x-auto font-mono text-xs leading-relaxed max-h-[360px] overflow-y-auto no-scrollbar relative select-text">
                <pre className="text-zinc-300">
                  {activeCodeTab === "install" && CODE_WALKTHROUGH.installation}
                  {activeCodeTab === "schema" && CODE_WALKTHROUGH.schema}
                  {activeCodeTab === "api" && CODE_WALKTHROUGH.apiRoute}
                  {activeCodeTab === "math" && CODE_WALKTHROUGH.math}
                </pre>
              </div>

              {/* Info Tips under box */}
              <div className="flex gap-2.5 p-3 rounded-lg bg-zinc-900/60 border border-zinc-850/80 text-[11px] text-zinc-400 leading-normal font-sans">
                <Info className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <p>
                  {activeCodeTab === "install" && "These packages install the vector mathematical framework and parsing SDKs. Execute these inside your local workspace console."}
                  {activeCodeTab === "schema" && "Utilizes Supabase's spatial indexing (HNSW) to calculate Approximate Nearest Neighbors. The 1536 size matches the exact vector output of OpenAI's embeddings."}
                  {activeCodeTab === "api" && "This Next.js handler utilizes dynamic imports of the parsing engine inside Vercel Serverless structures to preserve execution memory ceilings."}
                  {activeCodeTab === "math" && "Computes the inner dot-product between A and B divided by their magnitude scales. This captures the exact angle between candidate skills and role directives."}
                </p>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* ==========================================
          SETTINGS DRAWER (MODAL CONFIGURATION)
          ========================================== */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-end select-none">
          <div 
            className="w-full max-w-md h-full bg-zinc-900 border-l border-zinc-800 p-6 flex flex-col justify-between relative shadow-2xl animate-in slide-in-from-right duration-300"
          >
            
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-blue-400" />
                  <h3 className="font-extrabold text-white text-base">API Configuration</h3>
                </div>
                <button 
                  onClick={() => setIsSettingsOpen(false)}
                  className="p-1 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Explainer Alert */}
              <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-zinc-400 leading-normal flex gap-2.5 mb-6">
                <Info className="h-5 w-5 text-blue-400 shrink-0" />
                <p>
                  Connect your live <strong>OpenAI APIs</strong> and <strong>Supabase</strong> workspace keys. This enables actual text embeddings, pgvector table inserts, and dynamic GPT-4o assessment reports.
                </p>
              </div>

              {/* Form Input fields */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">OpenAI API Key</label>
                  <input
                    type="password"
                    value={openaiKey}
                    onChange={(e) => setOpenaiKey(e.target.value)}
                    placeholder="sk-proj-..."
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 p-3 text-xs text-zinc-300 font-mono focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">Supabase URL (Optional)</label>
                  <input
                    type="text"
                    value={supabaseUrl}
                    onChange={(e) => setSupabaseUrl(e.target.value)}
                    placeholder="https://your-project.supabase.co"
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 p-3 text-xs text-zinc-300 font-mono focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">Supabase Service Role Key (Optional)</label>
                  <input
                    type="password"
                    value={supabaseKey}
                    onChange={(e) => setSupabaseKey(e.target.value)}
                    placeholder="eyJhbGciOi..."
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 p-3 text-xs text-zinc-300 font-mono focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* Instructions on how to get keys */}
              <div className="mt-6 p-4 rounded-xl bg-zinc-950 border border-zinc-850 text-[10px] font-mono text-zinc-500 leading-relaxed">
                <span className="font-bold text-zinc-400">HOW TO INITIALIZE LIVE INTEGRATIONS:</span>
                <ol className="list-decimal list-inside flex flex-col gap-1.5 mt-2">
                  <li>Generate an API key at <a href="https://platform.openai.com" target="_blank" className="text-blue-400 underline">platform.openai.com</a>.</li>
                  <li>Enable pgvector and run the SQL schema in your Supabase SQL editor.</li>
                  <li>Grab connection details from your project settings dashboard.</li>
                </ol>
              </div>

            </div>

            {/* Save Button */}
            <div className="border-t border-zinc-800 pt-4 flex flex-col gap-2 mt-6">
              <button 
                onClick={() => {
                  setIsSettingsOpen(false);
                  if (openaiKey.trim()) {
                    setPipelineStep(0);
                    setMatchResult(null);
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wider transition-all cursor-pointer"
              >
                SAVE CREDENTIALS & CONFIGURE
              </button>
              <p className="text-[9px] text-zinc-500 text-center font-mono uppercase tracking-widest mt-1">
                Keys are cached only in memory. Never persisted off-platform.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-zinc-900 px-6 py-6 text-center text-xs text-zinc-600 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
        <p>&copy; 2026 TalentVector Inc. Engineered for Next.js, OpenAI Embeddings, and Supabase pgvector.</p>
        <p className="font-mono text-[10px]">VER: 1.0.4 • STACK: APP DIR • SYSTEM: WINDOWS ENVIRONMENT</p>
      </footer>

    </div>
  );
}
