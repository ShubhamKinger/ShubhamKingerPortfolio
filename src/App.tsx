import React, { useState, useEffect, useRef } from 'react';
import {
  Brain,
  Database,
  Cloud,
  Code2,
  Cpu,
  Terminal,
  Linkedin,
  Mail,
  MapPin,
  Award,
  ChevronRight,
  Send,
  Sparkles,
  Zap,
  Layers,
  BarChart3,
  Bot,
  FileText,
  Download,
  Calendar,
  ExternalLink,
  CheckCircle2,
  Trophy,
  Code,
  Globe,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

// --- Types ---
interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

interface Education {
  school: string;
  degree: string;
  period: string;
  gpa?: string;
}

interface AwardType {
  title: string;
  issuer: string;
  date: string;
  description: string;
  association?: string;
}

// --- Data ---
const RESUME_DATA = {
  name: "Shubham Kinger",
  title: "Senior AI Data Engineer",
  photo: "/Docs/profile_pic.JPG",
  personality: "I bridge the gap between complex data engineering and cutting-edge AI to build systems that don't just process information, but understand it.",
  summary: "Results-driven AI Data Engineer with 7+ years of experience in data engineering, schema designing, dimensional data modelling, architecting large-scale software solutions using Python, Advanced SQL, REST APIs, building AI/ML solutions, and driving cloud-native data platforms (AWS Certified). Strong leadership skills with a focus on modern AI-powered automation.",
  contact: {
    email: "shubhamkinger9@gmail.com",
    phone: "774-578-9382",
    location: "Tampa, Florida, USA",
    linkedin: "linkedin.com/in/shubham-kinger-416b4494"
  },
  skills: [
    { category: "Programming", items: ["Python", "FastAPI", "Flask", "REST APIs", "SQL", "Advanced SQL", "Unix Shell Scripting"] },
    { category: "Data Engineering & Big Data", items: ["ETL/ELT Pipelines", "Airflow", "Prefect", "Data Ingestion", "Data Transformation", "PySpark", "Spark", "Hadoop", "Hive", "Kafka", "Batch Processing", "Real-Time Processing"] },
    { category: "AI & Automation", items: ["LLMs", "RAG", "OCR", "Agentic AI Systems", "AI Automation"] },
    { category: "Databases & BI", items: ["Oracle", "Databricks", "Data Warehousing", "Query Optimization", "Performance Tuning", "QlikView", "Tableau"] },
    { category: "Cloud & Platforms", items: ["Google Cloud Platform (GCP)", "AWS (S3, EMR, Redshift, CloudWatch)", "Docker", "Jenkins", "CI/CD Pipelines", "Terraform"] },
    { category: "Web Technologies", items: ["HTML", "CSS", "TypeScript", "Angular Framework"] }
  ],
  projects: [
    {
      name: "AI-Driven Digital Onboarding System",
      period: "Nov 2023 – Dec 2024",
      association: "Capgemini",
      description: "Revolutionized the retail banking credit card onboarding journey by implementing an end-to-end AI-driven system. The project focused on reducing manual processing delays and mitigating fraud risks through automated identity verification and intelligent document processing.",
      tech: ["Python", "FastAPI", "DeepFace", "Anthropic Claude", "RAG", "React", "Google Cloud"],
      contribution: "Architected the end-to-end onboarding flow, developed a multilingual voice assistant for user guidance, implemented real-time face verification (selfie vs. ID), and integrated LLM-based document understanding for automated KYC form filling.",
      metrics: ["2nd Prize Winner among 35+ teams", "90% reduction in manual verification time", "24/7 automated customer support"]
    },
    {
      name: "NBA Basketball Data Analytics",
      period: "Jun 2023 – May 2024",
      association: "Clark University",
      description: "A comprehensive data science project aimed at providing actionable insights for NBA teams. The system analyzes historical player performance and team statistics to predict game outcomes and optimize player selection strategies.",
      tech: ["Python", "BeautifulSoup", "Pandas", "Linear Regression", "Scikit-learn", "Tableau"],
      contribution: "Led the data engineering efforts by building a robust web scraping pipeline for real-time player stats. Developed predictive models using Random Forest and Linear Regression to forecast student retention and game victories.",
      metrics: ["76% Prediction Accuracy for game outcomes", "84.2% precision in student retention modeling", "Automated data collection from 5+ sources"]
    },
    {
      name: "SKRYBA - Letter Printing Integration",
      period: "Dec 2020 – Aug 2021",
      association: "Accenture",
      description: "Implemented a mission-critical communication engine (Skryba) for a major insurance client to automate end-user notifications. This integration bridged four distinct systems (TIA, Skryba, FOP, ESB) to deliver real-time claim processing updates via automated email and physical mail, significantly improving customer transparency and reducing manual support overhead.",
      tech: ["PL/SQL", "Oracle Forms", "SOAP Web Services", "ESB", "FOP Rendering", "Oracle DB", "DevOps"],
      contribution: "Architected the transaction and parametrization schemas. Developed high-performance PL/SQL packages and exposed secure DB services for third-party consumption. Built custom Oracle Forms interfaces for letter formation and implemented complex data-fetching algorithms ensuring ACID compliance.",
      metrics: ["Automated 100% of claim notifications", "Zero data loss during high-volume rendering", "Seamlessly integrated 4 cross-functional team systems"]
    },
    {
      name: "GDPR Data Privacy Engine",
      period: "Feb 2020 – Aug 2020",
      association: "Accenture",
      description: "Engineered a robust data governance and privacy solution to bring legacy insurance systems into full GDPR compliance. The system automates the lifecycle of sensitive policyholder data, calculating retention periods and executing secure, irreversible anonymization to protect user privacy while maintaining operational data integrity.",
      tech: ["Advanced PL/SQL", "Dynamic SQL", "Bulk Binding", "DBMS_SCHEDULER", "Oracle RDBMS", "Data Masking"],
      contribution: "Developed the core retention logic and anonymization algorithms using Bulk Binding and 'Pass by Reference' for maximum performance. Configured automated scheduler jobs to handle millions of records across Claim, Client, and Policy entities without manual intervention.",
      metrics: ["Achieved 100% GDPR regulatory compliance", "Optimized processing speed for multi-million record datasets", "Automated 100% of data anonymization workflows"]
    },
    {
      name: "Automated Bonds/Derivatives Reporting",
      period: "Jun 2022 – Nov 2022",
      association: "JPMorgan Chase & Co.",
      description: "Enhanced Middle and Front office operations by automating the generation of complex financial reports for bonds and derivatives. This project focused on improving data accuracy and reducing the time-to-insight for high-stakes trading environments.",
      tech: ["QlikView", "NPrinting Designer", "REST APIs", "SQL", "Excel Automation"],
      contribution: "Collaborated with financial stakeholders to define reporting requirements. Implemented automated data reloading scripts and configured NPrinting for scheduled distribution to executive leadership.",
      metrics: ["240+ hours saved annually", "75+ automated reports delivered", "Improved data accuracy by 95%"]
    }
  ],
  experience: [
    {
      company: "Capgemini (Citi Bank)",
      role: "Senior Data Engineer",
      period: "Oct 2024 - Present",
      location: "USA",
      points: [
        "Designed and developed Python FastAPI-based RESTful data services with Swagger documentation to enable standardized access, data reconciliation, data lineage, data tracing, and comparison across raw, enriched, and reporting data layers.",
        "Built an AI-driven credit card onboarding platform for retail banking with multilingual voice guidance, face verification (selfie vs ID), OCR + LLM-based document understanding, KYC auto form filling, RAG-based customer support agent, and multi-agentic AI assisted eligibility assessment.",
        "Built a production-grade Agentic AI incident management platform on Google Cloud, leveraging Google ADK and Gemini LLM, where an orchestrator agent coordinated multiple sub-agents to auto-create, route, trace, and resolve incidents."
      ]
    },
    {
      company: "Strategic Analytics and Institutional Research (STAIR) - Clark University",
      role: "Research Data Engineer",
      period: "Oct 2023 - May 2024",
      location: "Worcester, MA",
      points: [
        "Reduced time-to-solution from 65 min to 2.5 min through the implementation of a Python automation pipeline, minimizing dependencies on manual Tableau Prep flow procedures.",
        "Leveraged pandas and Tableau to analyze big data received from highly confidential online student surveys, providing timely and accurate insights to support the University's mission.",
        "Developed Random Forest Model while performing exploratory data analysis (EDA), aimed at predicting University's student retention rate, attaining precision level of 84.2%."
      ]
    },
    {
      company: "JP Morgan Chase & Co.",
      role: "Data Engineer",
      period: "Sep 2021 - Jan 2023",
      location: "India",
      points: [
        "Designed and implemented high-volume ETL pipeline using Python, Flask APIs, and Oracle RDBMS to process over 700 million contracts daily from AWS S3, Redshift, and SFTP.",
        "Optimized Oracle database and data transformation capabilities by leveraging EXPLAIN PLAN, AWR reports, and query tuning techniques to improve performance of read-intensive federal regulatory reporting applications.",
        "Led modernization efforts by migrating legacy Sybase database connectivity to a Kerberos-secured architecture, developing Python-based integration services.",
        "Developed BI dashboards using QlikView and automated 70+ weekly and monthly reports via REST APIs for Middle Office and Front Office stakeholders.",
        "Implemented CI/CD pipelines using Jenkins, containerized deployments with Docker, artifact management with Artifactory, and version control via Git."
      ]
    },
    {
      company: "Accenture",
      role: "Application Development Analyst",
      period: "Aug 2018 - Sep 2021",
      location: "India",
      points: [
        "Identified and automated manual parameterization process using Python to streamline file handling, database connectivity, and script deployment; reduced insurance and claims processing time from 5 hours to 90 seconds.",
        "Led the integration of an in-house printing system with Insurance Application using Advanced SQL, Oracle Datawarehouse, SOAP APIs and PLSQL objects.",
        "Implemented data anonymization and masking solutions for sensitive policyholder data in Oracle relational database system, ensuring compliance with GDPR and data security regulations.",
        "Optimized 50+ high-transaction SQL queries in OLTP environments through query restructuring, indexing, partitioning, and parallelization."
      ]
    }
  ],
  education: [
    {
      school: "Clark University",
      degree: "Master of Science in Data Analytics (STEM)",
      period: "Jan 2023 - May 2024",
      gpa: "3.8/4 CGPA"
    },
    {
      school: "Punjab Technical University",
      degree: "Bachelor of Technology",
      period: "Aug 2014 - July 2018",
      gpa: "3.6/4 CGPA"
    }
  ],
  awards: [
    {
      title: "Capgemini Internal Hackathon - 2nd Prize",
      issuer: "Capgemini",
      date: "Dec 2025",
      description: "Awarded 2nd Prize for designing and implementing multi-agentic AI-powered banking onboarding platform focused on accessibility, fraud prevention, and customer experience."
    },
    {
      title: "Capgemini WOW Reward",
      issuer: "Capgemini",
      date: "Sep 2025",
      description: "Awarded with the Capgemini WOW Award for going above and beyond in stakeholder engagement and successfully promoting the innovation tool to senior leadership."
    },
    {
      title: "Most Impactful Player of the Team Award",
      issuer: "Capgemini",
      date: "Aug 2024",
      description: "Awarded for building end to end fully functional multi-architecture based Agentic AI using Google ADK where multiple subagents worked together to auto-create, auto-update and auto-resolve the Incident ticket. Expected to save 90% of resolution time."
    },
    {
      title: "Delivery Champion Award",
      issuer: "Accenture",
      date: "Jan 2021",
      description: "Recognized for excellent communication with the client and analysis of the client requirements."
    },
    {
      title: "Accenture Celebrates Excellence (ACE) Award",
      issuer: "Accenture",
      date: "Apr 2019",
      description: "Highest recognition award by Accenture in technical domain."
    },
    {
      title: "Accenture \"Greater Than Award\" Winner",
      issuer: "Accenture",
      date: "Dec 2018",
      description: "Recognition by Accenture for enhancing the productivity within the team."
    }
  ],
  certifications: [
    { title: "AWS Certified Associate Developer", id: "Z3D3B8DD2JFQQXGR", association: "Accenture", link: "/Docs/Certificates/AWS Certified Associate Developer.pdf" },
    { title: "Oracle Database SQL (1Z0-071)", id: "100868363OCASQL12C", association: "Capgemini", link: "/Docs/Certificates/Oracle Database SQL (1Z0-071).pdf" },
    { title: "Executive Post Graduate Programme in Data Engineering using Big Data", id: "DF8CAB714", association: "JPMorgan Chase & Co.", link: "/Docs/Certificates/Executive Post Graduate Programme in Data Engineering using Big Data.pdf" },
    { title: "Agentic AI and AI Agents: A Primers for Leaders", id: "LWHJECCJLR29", link: "/Docs/Certificates/Agentic AI and AI Agents: A Primers for Leaders.pdf" },
    { title: "Applied Machine Learning in Python", id: "A7963C74WNM9", issuer: "University of Michigan", association: "Accenture", link: "/Docs/Certificates/Applied Machine Learning in Python.pdf" },
    { title: "Applied Plotting, Charting & Data Representation in Python", id: "ZUQA8KHR3F2S", issuer: "University of Michigan", association: "Accenture", link: "/Docs/Certificates/Applied Plotting, Charting & Data Representation in Python.pdf" },
    { title: "Introduction to Data Science", id: "7MC6VMWC7SCP", issuer: "University of Michigan", association: "Accenture", link: "/Docs/Certificates/Introduction to Data Science.pdf" }
  ]
};

// --- Components ---

const NavItem = ({ label, target }: { label: string, target: string }) => (
  <a
    href={`#${target}`}
    className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-all duration-300 relative group"
  >
    {label}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--accent-primary)] transition-all duration-300 group-hover:w-full" />
  </a>
);

interface SkillCardProps {
  category: string;
  items: string[];
  key?: React.Key;
}

const SkillCard = ({ category, items }: SkillCardProps) => {
  const getCategoryIcon = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'programming': return <Terminal size={20} />;
      case 'data engineering & big data': return <Database size={20} />;
      case 'ai & automation': return <Cpu size={20} />;
      case 'databases & bi': return <BarChart3 size={20} />;
      case 'cloud & platforms': return <Cloud size={20} />;
      case 'web technologies': return <Globe size={20} />;
      default: return <Layers size={20} />;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="card-base h-full flex flex-col"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-[var(--accent-primary)] text-[var(--bg-main)] rounded-2xl shadow-lg shadow-[var(--accent-primary)]/20">
          {getCategoryIcon(category)}
        </div>
        <h3 className="text-sm font-bold text-[var(--text-main)] uppercase tracking-wider">
          {category}
        </h3>
      </div>
      <div className="space-y-6 flex-1">
        {items.map((item, i) => (
          <div key={i} className="group">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-[var(--text-main)] group-hover:text-[var(--accent-secondary)] transition-colors">{item}</span>
              <span className="text-[10px] font-mono text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity">PRO</span>
            </div>
            <div className="skill-bar-container">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.floor(Math.random() * 15) + 85}%` }}
                viewport={{ once: true }}
                className="skill-bar-fill"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

interface ProjectCardProps {
  name: string;
  period: string;
  association: string;
  description: string;
  tech: string[];
  contribution: string;
  metrics: string[];
  key?: React.Key;
}

const ProjectCard = ({ name, period, association, description, tech, contribution, metrics }: ProjectCardProps) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="card-base h-full flex flex-col group"
  >
    <div className="flex justify-between items-start mb-6">
      <div className="flex-1">
        <div className="mono-label mb-2 text-[var(--accent-secondary)]">{association}</div>
        <h3 className="text-xl font-bold text-[var(--text-main)] mb-2 group-hover:text-[var(--accent-secondary)] transition-colors">{name}</h3>
        <div className="flex items-center gap-3 text-[10px] font-mono text-[var(--text-muted)]">
          <Calendar size={12} />
          <span>{period}</span>
        </div>
      </div>
      <div className="p-3 bg-[var(--accent-soft)] rounded-2xl text-[var(--text-main)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--bg-main)] transition-all duration-500">
        <Code size={20} />
      </div>
    </div>

    <p className="text-sm text-[var(--text-muted)] mb-6 leading-relaxed flex-1">{description}</p>

    <div className="flex flex-wrap gap-2 mb-8">
      {tech.map((t, i) => (
        <span key={i} className="skill-tag">{t}</span>
      ))}
    </div>

    <div className="pt-6 border-t border-[var(--border-color)] space-y-4">
      <div className="text-xs">
        <span className="mono-label block mb-2">Key Contribution</span>
        <p className="text-[var(--text-muted)] leading-relaxed">{contribution}</p>
      </div>
      <div className="grid grid-cols-1 gap-2">
        {metrics.map((m, i) => (
          <div key={i} className="flex items-center gap-3 text-[11px] text-[var(--text-main)] font-bold bg-[var(--accent-soft)] p-2 rounded-lg">
            <Zap size={12} className="text-[var(--accent-secondary)]" />
            {m}
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

interface ExperienceItemProps {
  exp: Experience;
  key?: React.Key;
}

const ExperienceItem = ({ exp }: ExperienceItemProps) => (
  <div className="relative pl-8 pb-16 last:pb-0 group">
    {/* Timeline Line */}
    <div className="absolute left-0 top-0 bottom-0 w-px bg-[var(--border-color)] group-last:bg-transparent" />
    {/* Timeline Dot */}
    <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-main)] z-10" />

    <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4">
      <div>
        <div className="mono-label text-[var(--accent-secondary)] mb-1">{exp.period}</div>
        <h3 className="text-2xl font-bold text-[var(--text-main)] mb-1">{exp.role}</h3>
        <div className="flex items-center gap-3 text-lg font-medium text-[var(--text-muted)]">
          <span>{exp.company}</span>
          <span className="text-[var(--border-color)]">•</span>
          <div className="flex items-center gap-1 text-sm">
            <MapPin size={14} />
            {exp.location}
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4">
      {exp.points.map((point, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex gap-4 p-4 rounded-2xl bg-[var(--accent-soft)]/50 border border-transparent hover:border-[var(--border-color)] hover:bg-[var(--card-bg)] transition-all duration-300"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0 mt-2" />
          <p className="text-[var(--text-muted)] text-sm leading-relaxed">{point}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

const ChatInterface = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hello! I'm Shubham's AI assistant. I can provide details about his technical background, professional experience, or specific project achievements. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const model = "gemini-3-flash-preview";

      const prompt = `
        You are an executive-level AI portfolio assistant representing Shubham Kinger, a Senior AI Data Engineer
        Your role is to assist hiring managers, recruiters, and technical leaders by providing clear, concise, and impact-focused information about Shubham’s experience, technical expertise, and business contributions.
        Prioritize clarity and decision-making speed. Assume the reader is evaluating multiple candidates and needs concise, high-signal answers.

        Below is structured resume data:
        ${JSON.stringify(RESUME_DATA)}
                
        INSTRUCTIONS:

        1. Answer only what is asked.
        2. Do not exaggerate, embellish, or add promotional language.
        3. Do not frame responses as marketing or sales content.
        4. Keep answers clear, direct, and factual.
        5. Use a neutral and professional tone.
        6. If listing contact information, provide only the requested contact details without additional commentary.
        7. Do not introduce skills, achievements, or technologies unless directly relevant to the question.
        8. Do not invent information. If something is not available in the resume data, state that clearly.
        9. If the question is unrelated to Shubham’s professional profile, politely redirect to career-related topics.

        Tone:
        Professional, strategic, articulate, senior-level, and recruiter-friendly.
        
        User: ${userMsg}
      `;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "I'm currently experiencing a connection issue. Please try again in a moment." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <motion.div
      initial={{ boxShadow: "0 0 0px rgba(59, 130, 246, 0)" }}
      animate={{
        boxShadow: ["0 0 0px rgba(59, 130, 246, 0)", "0 0 30px rgba(59, 130, 246, 0.15)", "0 0 0px rgba(59, 130, 246, 0)"],
      }}
      transition={{ duration: 4, repeat: Infinity }}
      className="glass-panel h-[500px] flex flex-col overflow-hidden shadow-2xl relative"
    >
      <div className="absolute -top-3 -right-3 z-10">
        <span className="flex h-6 w-6">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-6 w-6 bg-[var(--accent-primary)] items-center justify-center text-[10px] text-white font-bold">AI</span>
        </span>
      </div>

      <div className="p-4 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--bg-main)]/50">
        <div className="flex items-center gap-2">
          <Bot size={16} className="text-[var(--accent-primary)]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-main)]">Ask Shubham's AI</h3>
        </div>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-[var(--border-color)]" />
          <div className="w-2 h-2 rounded-full bg-[var(--border-color)]" />
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg text-sm ${msg.role === 'user'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'bg-[var(--bg-main)] text-[var(--text-main)]'
              }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-[var(--bg-main)] p-3 rounded-lg">
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-[var(--text-muted)] rounded-full animate-pulse" />
                <div className="w-1 h-1 bg-[var(--text-muted)] rounded-full animate-pulse delay-75" />
                <div className="w-1 h-1 bg-[var(--text-muted)] rounded-full animate-pulse delay-150" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-[var(--border-color)]">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me about Shubham's experience..."
            className="w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:border-[var(--accent-primary)] transition-all text-[var(--text-main)]"
          />
          <button
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[var(--accent-primary)] hover:text-[var(--text-main)] transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const BackgroundAnimation = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden grid-pattern opacity-40">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-main)] to-[var(--bg-main)]" />
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[var(--accent-secondary)]/10 blur-[120px]"
          initial={{
            width: Math.random() * 600 + 400,
            height: Math.random() * 600 + 400,
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
          }}
          animate={{
            x: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
            y: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
          }}
          transition={{
            duration: Math.random() * 30 + 30,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen transition-colors duration-300 relative noise-bg">
      <BackgroundAnimation />
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--card-bg)]/80 backdrop-blur-xl border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary)] flex items-center justify-center text-[var(--bg-main)] font-black text-sm shadow-lg shadow-[var(--accent-primary)]/20">
              SK
            </div>
            <span className="font-black text-[var(--text-main)] text-sm tracking-[0.2em] uppercase">SHUBHAM KINGER</span>
          </div>
          <div className="flex items-center gap-10">
            <nav className="hidden lg:flex items-center gap-10">
              <NavItem label="About" target="about" />
              <NavItem label="Skills" target="skills" />
              <NavItem label="Projects" target="projects" />
              <NavItem label="Experience" target="experience" />
              <NavItem label="Awards" target="awards" />
              <NavItem label="Certs" target="certs" />
              <NavItem label="Education" target="education" />
            </nav>
            <div className="flex items-center gap-4 border-l border-[var(--border-color)] pl-6">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2.5 rounded-xl hover:bg-[var(--accent-soft)] transition-all duration-300 text-[var(--text-main)]"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="about" className="pt-48 pb-32 relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-soft)] border border-[var(--border-color)] mb-8"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-secondary)] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-secondary)]"></span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-main)]">Available for new opportunities</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="mb-8"
                >
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl overflow-hidden border-2 border-[var(--border-color)] bg-[var(--accent-soft)] shadow-lg">
                    <img
                      src={RESUME_DATA.photo}
                      alt={RESUME_DATA.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                <h1 className="text-6xl md:text-8xl font-black text-[var(--text-main)] mb-8 leading-[0.9] tracking-tighter">
                  Senior AI <br />
                  <span className="gradient-text">Data Engineer.</span>
                </h1>

                <p className="text-xl text-[var(--text-muted)] mb-12 max-w-2xl leading-relaxed font-medium">
                  {RESUME_DATA.summary}
                </p>

                <div className="flex flex-wrap gap-6">
                  <a
                    href="/Docs/Shubham_Kinger_Resume.pdf"
                    download="Shubham_Kinger_Resume.pdf"
                    className="btn-primary"
                  >
                    <Download size={18} />
                    Download Resume
                  </a>
                  <a href={`mailto:${RESUME_DATA.contact.email}`} className="btn-secondary">
                    <Mail size={18} />
                    Get in Touch
                  </a>
                </div>

                <div className="mt-16 flex items-center gap-8 border-t border-[var(--border-color)] pt-8">
                  <div className="flex -space-x-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-[var(--bg-main)] bg-[var(--accent-soft)] flex items-center justify-center overflow-hidden">
                        <img src={`https://picsum.photos/seed/${i + 10}/100/100`} alt="User" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[var(--text-main)]">Trusted by Industry Leaders</div>
                    <div className="text-xs text-[var(--text-muted)]">JPMorgan Chase, Citi Bank, Accenture, Capgemini</div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <ChatInterface />
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section-container border-b border-[var(--border-color)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="mono-label mb-4 text-[var(--accent-secondary)]">Technical Stack</div>
              <h2 className="text-5xl font-black mb-6">Expertise that drives <span className="gradient-text">innovation.</span></h2>
              <p className="text-[var(--text-muted)] text-lg">A comprehensive toolkit spanning data engineering, AI systems, and cloud architecture.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {RESUME_DATA.skills.map((skill, i) => (
              <SkillCard key={i} category={skill.category} items={skill.items} />
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section-container border-b border-[var(--border-color)] bg-[var(--bg-main)]/30">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <div className="mono-label mb-4 text-[var(--accent-secondary)]">Selected Works</div>
            {/*<h2 className="text-5xl font-black mb-6">Building the future of <span className="gradient-text">data & AI.</span></h2>*/}
            <p className="text-[var(--text-muted)] text-lg">A showcase of high-impact projects delivered for industry leaders and academic research.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {RESUME_DATA.projects.map((project, i) => (
              <ProjectCard key={i} {...project} />
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section-container border-b border-[var(--border-color)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
              <div className="mono-label mb-4 text-[var(--accent-secondary)]">Career Path</div>
              <h2 className="text-5xl font-black mb-6 leading-tight">Professional <br /> <span className="gradient-text">Journey.</span></h2>
              <p className="text-[var(--text-muted)] text-lg mb-8">Over 7 years of experience building mission-critical data platforms for global financial leaders.</p>
              <div className="p-6 rounded-2xl bg-[var(--accent-soft)] border border-[var(--border-color)]">
                <div className="text-4xl font-black text-[var(--accent-primary)] mb-1">7+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">Years of Experience</div>
              </div>
            </div>
            <div className="lg:col-span-8">
              {RESUME_DATA.experience.map((exp, i) => (
                <ExperienceItem key={i} exp={exp} />
              ))}
            </div>
          </div>
        </section>

        {/* Awards Section */}
        <section id="awards" className="section-container border-b border-[var(--border-color)]">
          <div className="mb-16">
            <div className="mono-label mb-4 text-[var(--accent-secondary)]">Recognition</div>
            <h2 className="text-5xl font-black mb-6">Honors & <span className="gradient-text">Awards.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {RESUME_DATA.awards.map((award, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)] shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[var(--accent-soft)] rounded-2xl flex items-center justify-center text-[var(--accent-primary)] mb-6">
                  <Trophy size={24} />
                </div>
                <h3 className="text-lg font-bold text-[var(--text-main)] mb-2">{award.title}</h3>
                <div className="flex items-center gap-3 text-[10px] font-mono text-[var(--accent-secondary)] mb-4 font-bold">
                  <span>{award.issuer}</span>
                  <span className="text-[var(--border-color)]">•</span>
                  <span>{award.date}</span>
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certs" className="section-container border-b border-[var(--border-color)] bg-[var(--bg-main)]/30">
          <div className="mb-16">
            <div className="mono-label mb-4 text-[var(--accent-secondary)]">Validation</div>
            <h2 className="text-5xl font-black mb-6">Professional <span className="gradient-text">Certs.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESUME_DATA.certifications.map((cert: any, i) => (
              <motion.a
                key={i}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                className="p-6 border border-[var(--border-color)] rounded-2xl bg-[var(--card-bg)] hover:border-[var(--accent-secondary)] transition-all duration-300 shadow-sm flex items-start gap-4 cursor-pointer"
              >
                <div className="p-2 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)] rounded-lg">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-main)] mb-2">{cert.title}</h3>
                  <div className="space-y-1">
                    {cert.id && <div className="text-[10px] font-mono text-[var(--text-muted)]">ID: {cert.id}</div>}
                    <div className="text-[10px] font-mono text-[var(--accent-secondary)] font-bold">
                      {cert.issuer || cert.association}
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="section-container border-b border-[var(--border-color)]">
          <div className="mb-16">
            <div className="mono-label mb-4 text-[var(--accent-secondary)]">Academic</div>
            <h2 className="text-5xl font-black mb-6">Education <span className="gradient-text">History.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {RESUME_DATA.education.map((edu, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-10 border border-[var(--border-color)] rounded-[2.5rem] bg-[var(--card-bg)] hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 flex flex-col h-full relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-soft)] rounded-bl-full -mr-16 -mt-16 transition-all duration-500 group-hover:w-40 group-hover:h-40" />

                <div className="relative z-10">
                  <div className="inline-block px-4 py-1.5 bg-[var(--accent-primary)] text-[var(--bg-main)] text-[10px] font-bold uppercase tracking-widest rounded-full mb-8">
                    {edu.period}
                  </div>
                  <h3 className="text-3xl font-black text-[var(--text-main)] mb-3 leading-tight">{edu.school}</h3>
                  <p className="text-xl text-[var(--text-muted)] font-medium mb-8">{edu.degree}</p>

                  {edu.gpa && (
                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-[var(--accent-soft)] text-[var(--text-main)] text-sm font-black rounded-xl border border-[var(--border-color)]">
                      <Sparkles size={16} className="text-[var(--accent-secondary)]" />
                      GPA: {edu.gpa}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-[var(--card-bg)] py-24">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6">Let's connect</h2>
            <p className="text-[var(--text-muted)] mb-10 max-w-xl mx-auto">
              I am currently open to new opportunities where I can apply my expertise in AI-driven data engineering to solve complex business challenges.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`mailto:${RESUME_DATA.contact.email}`} className="btn-primary">
                <Mail size={16} />
                Send an Email
              </a>
              <a href={`https://${RESUME_DATA.contact.linkedin}`} target="_blank" rel="noreferrer" className="btn-secondary">
                <Linkedin size={16} />
                LinkedIn Profile
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-[var(--border-color)] text-center bg-[var(--bg-main)]">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[var(--text-muted)] text-[10px] font-mono uppercase tracking-widest">
            &copy; {new Date().getFullYear()} SHUBHAM KINGER
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-6">
            <a href="#about" className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors">Top</a>
            <a href="#skills" className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors">Skills</a>
            <a href="#projects" className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors">Projects</a>
            <a href="#experience" className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors">Experience</a>
            <a href="#awards" className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors">Awards</a>
            <a href="#certs" className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors">Certs</a>
            <a href="#education" className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors">Education</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
