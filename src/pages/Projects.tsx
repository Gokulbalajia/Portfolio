
import { motion } from "framer-motion";
import { useState } from "react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Github, ArrowRight, Globe } from "lucide-react";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      title: "Portfolio Website with CI/CD",
      description: "Developed a basic portfolio website and automated the deployment process using GitHub Actions. Set up a CI/CD pipeline that triggers on every commit to the main branch, ensuring continuous delivery.",
      tech: ["HTML", "GitHub Actions", "Linux", "CI/CD"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#",
      status: "Completed"
    },
    {
      title: "Frontend Web Development",
      description: "Developed small frontend websites using HTML, along with CSS for styling and JavaScript for basic interactivity. Focused on creating responsive and user-friendly interfaces.",
      tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#",
      status: "Completed"
    },
    {
      title: "DevOps & Cloud Learning Journey",
      description: "Currently learning and preparing to start hands-on projects to apply DevOps and cloud skills. Exploring containerization, orchestration, and cloud platform technologies.",
      tech: ["Docker", "Kubernetes", "AWS", "DevOps"],
      image: "/placeholder.svg",
      github: "#",
      demo: "#",
      status: "In Progress"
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
              A showcase of my development journey, featuring frontend development, 
              DevOps automation, and continuous learning in cloud technologies.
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
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'Completed' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                      }`}>
                        {project.status}
                      </span>
                    </div>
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
                        disabled={project.status === 'In Progress'}
                      >
                        <Github size={16} className="mr-2" />
                        Code
                      </Button>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-neon-purple to-neon-pink hover:from-neon-pink hover:to-neon-blue transition-all duration-300 flex-1"
                        disabled={project.status === 'In Progress'}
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
            className="text-center mt-16"
          >
            <div className="glass-effect p-8 rounded-3xl max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-white mb-4">What's Next?</h2>
              <p className="text-gray-300 mb-6">
                I'm actively learning DevOps and cloud technologies, preparing to build more complex 
                projects involving containerization, orchestration, and cloud deployment. 
                Stay tuned for upcoming projects!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <span className="px-4 py-2 bg-neon-purple/20 text-neon-purple rounded-full border border-neon-purple/30">
                  Docker & Kubernetes
                </span>
                <span className="px-4 py-2 bg-neon-blue/20 text-neon-blue rounded-full border border-neon-blue/30">
                  AWS Cloud Services
                </span>
                <span className="px-4 py-2 bg-neon-pink/20 text-neon-pink rounded-full border border-neon-pink/30">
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
