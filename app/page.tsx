"use client";

import React, { useState, useEffect } from "react";
import type { Metadata } from "next";
import {
  Terminal,
  Cpu,
  Code2,
  Database,
  Brain,
  ExternalLink,
  Github,
  Mail,
  Linkedin,
  ChevronDown,
  Download,
} from "lucide-react";

const DATA = {
  name: "SOEL-BOU",
  title: "Full‑Stack Developer & AI Student",
  about:
    "I am a 1337 student with a background in software engineering, AI, and system design.\
Passionate about building modern web apps, solving problems, and creating clean code.",
  education: [
    {
      degree: "Common Core level : 11,43",
      school: "1337 Coding School Khouribga",
      year: "2025",
      details:
        "Focus on low-level programming, Unix, algorithms, full-stack web dev, and DevOps",
    },
    {
      degree: "Excellence Bachelor's Degree",
      school: "University Multidisciplinary Faculty of Khouribga",
      year: "2025",
      details: "Info Systems and Artificial Intelligence",
    },
    {
      degree: "University Diploma of Technology",
      school: "Higher School of Technology of Laâyoune",
      year: "2023",
      details: "Computer Engineering",
    },
    {
      degree: "Master and RNCP7 ...",
      school: "University Multidisciplinary Faculty of Khouribga & 1337",
      year: "on going...",
      details:
        "Advanced AI, machine learning, deep learning, big data, and industry-level project management (RNCP7)",
    },
  ],
  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "OUM EL QOURA",
      duration: "2023 - 2023",
      description:
        "Built a showcase website for a private school (Soroban program) with student management system.",
    },
    {
      role: "Web Development & E-commerce Manager",
      company: "CAWNI",
      duration: "2023 - 2025",
      description:
        "Developed and maintained a commercial website, managed digital marketing strategies, and improved online visibility.",
    },
  ],
  projects: [
    {
      title: "ChatOCP",
      tech: ["Fastify", "Tailwind", "Next.js", "LLM", "RAG", "python"],
      desc: "AI-powered chatbot developed for OCP Group, specialized in enterprise knowledge management.",
      link: "#",
    },
    {
      title: "PongGame",
      tech: ["Fastify", "Tailwind", "Next.js", "SQLlite", "Auth", "AI"],
      desc: "Online Ping-Pong Game featuring login, authentication, dashboard, AI opponent, user management, and live chat.",
      link: "#",
    },
    {
      title: "School Management App",
      tech: ["Java", "JavaFX", "XML", "SQL"],
      desc: "Full school management desktop application.",
      link: "#https://github.com/soufianbouazzaoui03/EST-LAAYOUNE-School-Management-App",
    },
    {
      title: "Vaccine Tweets Sentiment Analysis",
      tech: ["spaCy", "Python", "NLP"],
      desc: "Analyzed public opinions on COVID-19 vaccines using NLP techniques.",
      link: "#",
    },
    {
      title: "Image Recognition CNN",
      tech: ["TensorFlow", "CNN"],
      desc: "Built a CNN for image classification tasks.",
      link: "#",
    },
    {
      title: "Dockerized System Architecture",
      tech: ["Docker", "Nginx", "WordPress", "MariaDB"],
      desc: "Multi-container architecture using Docker Compose.",
      link: "https://github.com/soufianbouazzaoui03/Dockerized-System-Architecture-inception42",
    },
    {
      title: "IRC-server",
      tech: ["C++", "sockets", "poll", "UNIX"],
      desc: "Implemented an IRC server with user authentication and channel management and commands.",
      link: "https://github.com/soufianbouazzaoui03/IRC-SERV",
    },
    {
      title: "Mini UNIX Shell",
      tech: ["C", "UNIX"],
      desc: "Shell supporting pipes, redirections, and signals.",
      link: "https://github.com/soufianbouazzaoui03/Mini-UNIX-Shell-minishell-",
    },
    {
      title: "Global Temperature & Precipitation Trends",
      tech: ["Hadoop", "HDFS", "MapReduce", "java", "flask", "shell"],
      desc: "Processed climate datasets using big data tools.",
      link: "https://github.com/soufianbouazzaoui03/HADOOP-Global-Temperature-Precipitation-Trends",
    },
    {
      title: "Dining Philosophers",
      tech: ["C", "Threads", "Mutexes"],
      desc: "Simulation using multithreading and synchronization.",
      link: "https://github.com/soufianbouazzaoui03/Dining-Philosophers-in-c",
    },
    {
      title: "42 Common Core Projects",
      tech: ["C", "C++", "Algorithms", "UNIX"],
      desc: "All projects completed from the 42 curriculum.",
      link: "https://github.com/soufianbouazzaoui03",
    },
  ],
};

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");

  // smooth scroll handler
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 selection:bg-yellow-400 selection:text-slate-950 bg-grid">
      {/* Navigation - Glassmorphism */}
      <nav className="fixed top-0 w-full z-50 border-b border-yellow-500/20 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tighter text-yellow-400 flex items-center gap-2">
            <Terminal size={20} />
            <span>SOEL/BOU</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            {["Home", "Education", "Experience", "Projects"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="hover:text-yellow-400 transition-colors uppercase tracking-widest"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 px-6 min-h-screen flex flex-col justify-center"
      >
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 border border-green-500/50 rounded-full text-green-400 text-xs font-mono bg-yellow-500/10">
              OPEN_FOR_WORK
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              Hello, I'm <br />
              <span className="text-yellow-400">{DATA.name}</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-slate-400 font-light flex items-center gap-3">
              <span className="text-yellow-400">./</span>
              {DATA.title}
              <span className="w-3 h-8 bg-yellow-400 animate-cursor ml-1"></span>
            </h2>
            <p className="text-lg text-slate-400 max-w-lg leading-relaxed border-l-2 border-yellow-500/30 pl-4">
              {DATA.about}
            </p>

            <div className="flex gap-4 pt-4">
              <SocialBtn
                icon={<Github />}
                href="https://github.com/soufianbouazzaoui03"
              />
              <SocialBtn
                icon={<Linkedin />}
                href="https://www.linkedin.com/in/soufiane-el-bouazzaoui/"
              />
              <SocialBtn
                icon={<Mail />}
                href="mailto:soufianbouazzaoui96@gmail.com"
              />
              <a
                href="/Soufiane_elBouazzaoui_Resume.pdf"
                download
                className="p-3 border border-slate-800 rounded-full text-slate-400 hover:text-yellow-400 hover:border-yellow-400 transition-all hover:scale-110 bg-slate-950 flex items-center gap-2"
                title="Download CV"
              >
                <Download size={18} />
                <span className="hidden md:inline">CV</span>
              </a>
            </div>
          </div>

          {/* Abstract Visual / Decorative */}
          <div className="relative hidden md:block group">
            <div className="absolute inset-0 bg-yellow-500 blur-[100px] opacity-20 rounded-full"></div>
            <div className="relative border border-slate-800 bg-slate-900/50 backdrop-blur p-8 rounded-lg transform rotate-3 transition-transform group-hover:rotate-0 duration-500">
              <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-2">
                <span className="text-xs text-slate-500">run_protocol.py</span>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
              </div>
              <div className="space-y-3 font-mono text-sm">
                <div className="flex gap-2">
                  <span className="text-pink-500">import</span>
                  <span className="text-white">torch</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-pink-500">class</span>
                  <span className="text-yellow-400">NeuralNet</span>
                  <span className="text-slate-500">(nn.Module):</span>
                </div>
                <div className="pl-4 text-slate-400">def __init__(self):</div>
                <div className="pl-8 text-slate-500">
                  # Initializing innovation...
                </div>
                <div className="pl-8 text-green-400">
                  super(NeuralNet, self).__init__()
                </div>
                <div className="mt-4 text-yellow-400/50 animate-pulse">
                  _ cursor active
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-600">
          <ChevronDown />
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6 bg-slate-950/50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader title="01. Education_Init" />

          <div className="grid md:grid-cols-2 gap-6">
            {DATA.education.map((edu, idx) => (
              <div
                key={idx}
                className="border border-slate-800 p-6 rounded-lg bg-slate-900/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white">
                      {edu.degree}
                    </h3>
                    <span className="text-xs font-mono text-yellow-400 border border-yellow-400/30 px-2 py-1 rounded">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-slate-400">{edu.school}</p>
                </div>
                <p className="text-sm text-slate-500 mt-4 border-t border-slate-800 pt-4">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-slate-950/50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader title="02. Experience_Log" />

          <div className="space-y-12 border-l border-slate-800 ml-3 md:ml-0 pl-8 md:pl-0">
            {DATA.experience.map((exp, idx) => (
              <div
                key={idx}
                className="relative md:grid md:grid-cols-5 gap-8 group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-slate-700 group-hover:border-yellow-400 group-hover:bg-yellow-400 transition-colors md:hidden"></div>

                <div className="md:col-span-1 text-sm text-slate-500 font-mono pt-1 uppercase">
                  {exp.duration}
                </div>
                <div className="md:col-span-4 bg-slate-900/40 p-6 rounded-lg border border-slate-800 hover:border-yellow-500/50 transition-all hover:bg-slate-900/80">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    {exp.role}
                    <span className="text-yellow-400 text-base">
                      @ {exp.company}
                    </span>
                  </h3>
                  <p className="mt-3 text-slate-400 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader title="03. Project_Directory" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DATA.projects.map((project, idx) => (
              <div
                key={idx}
                className="group relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-2 w-full bg-gradient-to-r from-yellow-600 to-yellow-300 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-400">
                      <Code2 size={24} />
                    </div>
                    <div className="flex gap-3 text-slate-500">
                      {/* GitHub icon links to project.link if it's a valid GitHub URL */}
                      {project.link && project.link.startsWith("http") ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-white"
                          title="View on GitHub"
                        >
                          <Github size={20} />
                        </a>
                      ) : (
                        <Github
                          size={20}
                          className="opacity-50 cursor-not-allowed"
                        />
                      )}
                      {/* <ExternalLink
                        size={20}
                        className="hover:text-white cursor-pointer"
                      /> */}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono text-yellow-500 bg-yellow-500/5 px-2 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-900">
        <p>Built with Next.js, Tailwind & Caffeine</p>
        <p className="font-mono mt-2 text-xs">
          © {new Date().getFullYear()} {DATA.name}. full stack developer & AI student.
        </p>
      </footer>
    </div>
  );
}

// Reusable Components

function SectionHeader({ title }: { title: string }) {
  return (
    <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
      <span className="text-yellow-400">/</span> {title}
      <div className="h-px bg-slate-800 flex-grow ml-4"></div>
    </h2>
  );
}

function SocialBtn({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      className="p-3 border border-slate-800 rounded-full text-slate-400 hover:text-yellow-400 hover:border-yellow-400 transition-all hover:scale-110 bg-slate-950"
    >
      {icon}
    </a>
  );
}
