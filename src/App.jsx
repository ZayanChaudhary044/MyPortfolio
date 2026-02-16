import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, ChevronDown, Code, Briefcase, GraduationCap, Award } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-zinc-950/90 backdrop-blur-xl border-b border-amber-500/10 shadow-2xl' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
            YC
          </div>
          <div className="hidden md:flex gap-8">
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-all hover:text-amber-400 ${
                  activeSection === item.toLowerCase() ? 'text-amber-400' : 'text-zinc-400'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-orange-500/5" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(251, 191, 36, 0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        
        <div className="relative z-10 text-center px-6 animate-fade-in">
          <div className="mb-6 inline-block">
            <div className="text-sm font-mono text-amber-400 mb-2 tracking-wider">HELLO WORLD, I'M</div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              Yusuf Chaudhary
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Software Engineer & AI Enthusiast crafting intelligent systems and cloud-native solutions
          </p>
          <div className="flex gap-6 justify-center mb-12">
            <a href="https://github.com/ZayanChaudhary044" target="_blank" rel="noopener noreferrer" 
               className="p-3 rounded-full bg-zinc-900 border border-amber-500/20 hover:border-amber-500/60 hover:bg-amber-500/10 transition-all duration-300 hover:scale-110">
              <Github className="w-6 h-6 text-amber-400" />
            </a>
            <a href="https://linkedin.com/in/YusufChaudhary" target="_blank" rel="noopener noreferrer"
               className="p-3 rounded-full bg-zinc-900 border border-amber-500/20 hover:border-amber-500/60 hover:bg-amber-500/10 transition-all duration-300 hover:scale-110">
              <Linkedin className="w-6 h-6 text-amber-400" />
            </a>
            <a href="mailto:zayanchaudhary04@gmail.com"
               className="p-3 rounded-full bg-zinc-900 border border-amber-500/20 hover:border-amber-500/60 hover:bg-amber-500/10 transition-all duration-300 hover:scale-110">
              <Mail className="w-6 h-6 text-amber-400" />
            </a>
          </div>
          <button onClick={() => scrollToSection('about')} className="animate-bounce">
            <ChevronDown className="w-8 h-8 text-amber-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <GraduationCap className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              About Me
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <p className="text-zinc-300 leading-relaxed">
                I'm a Computer Science student at Queen Mary University of London, pursuing a First Class Honours degree. 
                My passion lies in building scalable systems, leveraging AI technologies, and exploring the intersection of 
                cloud computing and intelligent applications.
              </p>
              <p className="text-zinc-300 leading-relaxed">
                With hands-on experience in software engineering, AI training, and cybersecurity, I bring a multifaceted 
                approach to problem-solving. I thrive on transforming complex challenges into elegant, efficient solutions.
              </p>
            </div>
            <div className="bg-zinc-900/50 border border-amber-500/10 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-amber-400 mb-4">Education</h3>
              <div className="space-y-4">
                <div>
                  <div className="font-semibold text-zinc-100">BSc (Hons) Computer Science</div>
                  <div className="text-sm text-zinc-400">Queen Mary University of London</div>
                  <div className="text-sm text-amber-400">2023 - Present | Predicted First Class</div>
                </div>
                <div className="text-sm text-zinc-400 pt-4 border-t border-zinc-800">
                  Key Modules: Software Engineering, Algorithms & Data Structures, OOP, Web Technology
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-gradient-to-b from-zinc-950 to-zinc-900">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <Briefcase className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Experience
            </h2>
          </div>
          <div className="space-y-8">
            {[
              {
                title: "AI Content Engineer",
                company: "HalalSpark",
                period: "Aug 2024 - Present",
                achievements: [
                  "Leveraged AI tools to increase production efficiency by 70%",
                  "Reduced manual editing time by 65% through optimized workflows",
                  "Enhanced project output by 30% via AI content analytics"
                ]
              },
              {
                title: "Software Engineer (AI Training)",
                company: "Outlier AI",
                period: "Jun - Oct 2025",
                achievements: [
                  "Authored 200+ technical prompts to train AI models",
                  "Reviewed AI-generated code in Python, JavaScript, and TypeScript",
                  "Provided feedback on Git workflows and development standards"
                ]
              },
              {
                title: "Cybersecurity Analyst Intern",
                company: "Cyber Academy",
                period: "Jun - Oct 2025",
                achievements: [
                  "Monitored SIEM tools for real-time threat response",
                  "Analyzed network traffic to detect anomalies",
                  "Generated threat intelligence reports"
                ]
              }
            ].map((job, idx) => (
              <div key={idx} className="group relative bg-zinc-900/50 border border-amber-500/10 rounded-2xl p-8 hover:border-amber-500/30 transition-all duration-500 hover:bg-zinc-900/80">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amber-400 to-orange-500 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-amber-400 mb-1">{job.title}</h3>
                    <div className="text-lg text-zinc-300">{job.company}</div>
                  </div>
                  <div className="text-sm text-zinc-500 mt-2 md:mt-0">{job.period}</div>
                </div>
                <ul className="space-y-2">
                  {job.achievements.map((achievement, i) => (
                    <li key={i} className="text-zinc-400 flex items-start gap-3">
                      <span className="text-amber-400 mt-1.5">◆</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <Code className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "StreamForge",
                subtitle: "Cloud Video Streaming Platform",
                tech: "Golang • PostgreSQL • AWS S3 • FFmpeg • Docker",
                description: "Full-stack cloud-native video streaming platform with asynchronous workers, video transcoding, and secure media delivery via presigned URLs.",
                highlights: ["Scalable media pipeline", "RESTful Go API", "Real-time status updates"]
              },
              {
                title: "Holistic AI Hackathon",
                subtitle: "Agentic Project Supervision",
                tech: "Python • FastAPI • LangChain • AWS Bedrock",
                description: "AI-powered platform automating project brief analysis using 8-agent LLM workflow with semantic search and structured outputs.",
                highlights: ["50+ automated briefs", "30% consistency improvement", "40% time reduction"]
              },
              {
                title: "Google Gemma 2 Hackathon",
                subtitle: "Meeting Intelligence System",
                tech: "Gemma 2 • Python • LangChain • Streamlit",
                description: "End-to-end NLP pipeline processing 10k+ token transcripts, generating summaries and action items with 3s latency.",
                highlights: ["Concurrent uploads", "Jira/Notion integration", "70% documentation reduction"]
              }
            ].map((project, idx) => (
              <div key={idx} className="group relative bg-zinc-900/30 border border-amber-500/10 rounded-2xl p-6 hover:border-amber-500/30 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 via-orange-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:via-orange-500/5 group-hover:to-amber-500/5 transition-all duration-500" />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-amber-400 mb-1">{project.title}</h3>
                  <div className="text-sm text-zinc-500 mb-3">{project.subtitle}</div>
                  <div className="text-xs font-mono text-orange-400 mb-4">{project.tech}</div>
                  <p className="text-zinc-400 text-sm mb-4 leading-relaxed">{project.description}</p>
                  <div className="space-y-1">
                    {project.highlights.map((highlight, i) => (
                      <div key={i} className="text-xs text-zinc-500 flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-amber-400" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-gradient-to-b from-zinc-950 to-zinc-900">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <Award className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Technical Skills
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                category: "Languages",
                skills: ["Golang", "TypeScript", "JavaScript", "Python", "Java", "SQL", "C#"]
              },
              {
                category: "Frameworks",
                skills: ["React", "Next.js", "Node.js", "FastAPI", "Tailwind CSS"]
              },
              {
                category: "Cloud & DevOps",
                skills: ["AWS S3", "Docker", "PostgreSQL", "MySQL", "Firebase"]
              },
              {
                category: "AI & ML",
                skills: ["LangChain", "LangGraph", "Pydantic", "FFmpeg"]
              },
              {
                category: "Tools",
                skills: ["Git", "REST APIs", "Streamlit", "Jira"]
              },
              {
                category: "Certifications",
                skills: ["JP Morgan SWE", "Lyft Backend Eng"]
              }
            ].map((skillSet, idx) => (
              <div key={idx} className="bg-zinc-900/50 border border-amber-500/10 rounded-2xl p-6 hover:border-amber-500/20 transition-all duration-300">
                <h3 className="text-lg font-bold text-amber-400 mb-4">{skillSet.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillSet.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-zinc-800/50 border border-amber-500/20 rounded-full text-xs text-zinc-300 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all duration-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-zinc-400 mb-12">
            I'm always open to new opportunities, collaborations, and interesting conversations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:zayanchaudhary04@gmail.com" 
               className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-bold rounded-xl hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              Get In Touch
            </a>
            <a href="https://github.com/ZayanChaudhary044" target="_blank" rel="noopener noreferrer"
               className="px-8 py-4 bg-zinc-900 border-2 border-amber-500/20 text-amber-400 font-bold rounded-xl hover:border-amber-500/60 hover:bg-zinc-800 transition-all duration-300 flex items-center justify-center gap-2">
              <Github className="w-5 h-5" />
              View GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-amber-500/10 bg-zinc-950">
        <div className="max-w-6xl mx-auto text-center text-zinc-500 text-sm">
          <p>© 2026 Yusuf Chaudhary. Crafted with React & Tailwind CSS.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}
