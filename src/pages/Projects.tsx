
import { motion } from "framer-motion";
import { useState } from "react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Github, ArrowRight } from "lucide-react";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and MongoDB",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#"
    },
    {
      title: "AI Dashboard",
      description: "Interactive dashboard for AI model monitoring and analytics",
      tech: ["React", "Python", "TensorFlow", "D3.js"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#"
    },
    {
      title: "Mobile App",
      description: "Cross-platform mobile app with React Native and Firebase",
      tech: ["React Native", "Firebase", "Redux", "TypeScript"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#"
    },
    {
      title: "3D Portfolio",
      description: "Interactive 3D portfolio website using Three.js and React",
      tech: ["Three.js", "React", "Blender", "GSAP"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#"
    },
    {
      title: "Blockchain DApp",
      description: "Decentralized application built on Ethereum with Web3",
      tech: ["Solidity", "Web3.js", "React", "Ethereum"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#"
    },
    {
      title: "Video Streaming",
      description: "Netflix-like streaming platform with advanced features",
      tech: ["Next.js", "FFmpeg", "AWS", "PostgreSQL"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#"
    }
  ];

  return (
    <PageTransition>
      <div className="min-h-screen pt-32 px-6 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5 animate-gradient-shift bg-400%" />
        
        <div className="relative z-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
              <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                My Projects
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A showcase of my recent work, featuring cutting-edge technologies 
              and innovative solutions across various domains.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  className="glass-effect rounded-2xl overflow-hidden h-full"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                  </div>
                  
                  <div className="p-6">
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
                    
                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-dark-bg transition-all duration-300 flex-1"
                      >
                        <Github size={16} className="mr-2" />
                        Code
                      </Button>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-neon-purple to-neon-pink hover:from-neon-pink hover:to-neon-blue transition-all duration-300 flex-1"
                      >
                        Demo
                        <ArrowRight size={16} className="ml-2" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;
