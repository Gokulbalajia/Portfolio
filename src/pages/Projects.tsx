
import { motion } from "framer-motion";
import { useState } from "react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Github, ArrowRight, Globe } from "lucide-react";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      title: "ThreatX – AI Threat Intelligence",
      description: "Full-stack cybersecurity platform for phishing URL detection, domain intelligence, malware/file scanning, code & image analysis, and AI-based risk scoring with real-time security recommendations.",
      tech: ["React", "FastAPI", "AI Security", "Vercel"],
      image: "/projects/threatx.png",
      github: "https://github.com/Gokulbalajia",
      demo: "https://threat-guardian-ai.vercel.app/",
      status: "Live"
    },
    {
      title: "AxiBot – AI Streaming Partner",
      description: "AI-powered chatbot that connects to YouTube Live streams to monitor chat messages, manage customizable auto-reply templates, and respond to viewers automatically in real time.",
      tech: ["React", "Python", "YouTube API", "Vercel"],
      image: "/projects/axibot.png",
      github: "https://github.com/Gokulbalajia",
      demo: "https://axibot.vercel.app/",
      status: "Live"
    },
    {
      title: "Employee Management System",
      description: "Full-stack EMS featuring JWT authentication, role-based access control, employee and department CRUD operations, dashboard analytics, and REST API integration.",
      tech: ["React", "Vite", "FastAPI", "PostgreSQL"],
      image: "/projects/ems.png",
      github: "https://github.com/Gokulbalajia",
      demo: "https://employee-managemnt-system.vercel.app/",
      status: "Live"
    },
    {
      title: "Tripadvisor Web Clone",
      description: "Responsive travel discovery web app featuring destination search, curated packages and collections, promotional banners, and clean modern navigation deployed on Vercel.",
      tech: ["HTML5", "CSS3", "Responsive Design", "Vercel"],
      image: "/projects/tripadvisor.png",
      github: "https://github.com/Gokulbalajia",
      demo: "https://tripadvisorproject.vercel.app/",
      status: "Live"
    },
    {
      title: "EventzR – Event Planner",
      description: "Modern event planning website with an immersive hero slider, services showcase, photo gallery, about section, and contact flow for crafting premium event experiences.",
      tech: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      image: "/projects/eventzr.jpg",
      github: "https://github.com/Gokulbalajia",
      demo: "https://new-eventzr.vercel.app/",
      status: "Live"
    },
    {
      title: "Udemy Web Clone",
      description: "Responsive online learning platform UI featuring course search, category navigation pills, promotional flash sale banner, recommended course cards, and quick WhatsApp integration.",
      tech: ["HTML5", "CSS3", "Responsive Design", "Vercel"],
      image: "/projects/udemy.jpg",
      github: "https://github.com/Gokulbalajia",
      demo: "https://udemy-two-psi.vercel.app/",
      status: "Live"
    },
    {
      title: "DJ Men's PG – Chennai",
      description: "Responsive business website for a men's PG residence in Chennai featuring room & pricing showcase, multiple locations with map links, Google reviews, call & WhatsApp booking integration.",
      tech: ["HTML5", "CSS3", "Responsive Design", "Vercel"],
      image: "/projects/dj-mens-pg.jpg",
      github: "https://github.com/Gokulbalajia",
      demo: "https://dj-mens-pg.vercel.app/",
      status: "Live"
    }
  ];

  return (
    <PageTransition>
      <div className="min-h-[100dvh] pt-24 sm:pt-32 px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5 animate-gradient-shift bg-400% pointer-events-none" />
        
        <div className="relative z-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 text-glow">
              <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                My Projects
              </span>
            </h1>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto">
              A showcase of my development journey, featuring frontend development, 
              DevOps automation, and continuous learning in cloud technologies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                onHoverStart={() => setHoveredProject(index)}
                onHoverEnd={() => setHoveredProject(null)}
                className="relative group"
              >
                <motion.div
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 20px 40px rgba(0, 245, 255, 0.2)"
                  }}
                  className="glass-effect rounded-2xl overflow-hidden h-full flex flex-col"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'Live'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                          : project.status === 'Completed' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                    <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-neon-blue/20 text-neon-blue text-xs rounded-full border border-neon-blue/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-3 mt-auto">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-dark-bg transition-all duration-300 flex-1"
                        disabled={project.github === '#'}
                        onClick={() => project.github !== '#' && window.open(project.github, '_blank', 'noopener,noreferrer')}
                      >
                        <Github size={16} className="mr-2" />
                        Code
                      </Button>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-neon-purple to-neon-pink hover:from-neon-pink hover:to-neon-blue transition-all duration-300 flex-1"
                        disabled={project.demo === '#'}
                        onClick={() => project.demo !== '#' && window.open(project.demo, '_blank', 'noopener,noreferrer')}
                      >
                        <Globe size={16} className="mr-2" />
                        View
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-center mt-10 sm:mt-16"
          >
            <div className="glass-effect p-5 sm:p-8 rounded-2xl sm:rounded-3xl max-w-4xl mx-auto">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">What's Next?</h2>
              <p className="text-sm sm:text-base text-gray-300 mb-5 sm:mb-6">
                I'm actively learning DevOps and cloud technologies, preparing to build more complex 
                projects involving containerization, orchestration, and cloud deployment. 
                Stay tuned for upcoming projects!
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-neon-purple/20 text-neon-purple rounded-full border border-neon-purple/30">
                  Docker & Kubernetes
                </span>
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-neon-blue/20 text-neon-blue rounded-full border border-neon-blue/30">
                  AWS Cloud Services
                </span>
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-neon-pink/20 text-neon-pink rounded-full border border-neon-pink/30">
                  Infrastructure as Code
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;
