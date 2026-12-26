
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import FloatingIcons from "@/components/FloatingIcons";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <PageTransition>
      <div className="relative min-h-[100dvh] flex items-center justify-center pt-16 sm:pt-20 pb-16 sm:pb-0">
        <FloatingIcons />
        
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-transparent to-neon-purple/10 animate-gradient-shift bg-400% pointer-events-none" />
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-20 text-center max-w-4xl mx-auto px-5 sm:px-6"
        >
          <motion.h1
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 text-glow leading-tight"
          >
            <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
              Gokul Balaji A
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-3 sm:mb-4"
          >
            Full Stack Developer
          </motion.p>

          <motion.p
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            <span className="sm:hidden">
              Building creative, responsive websites and full-stack web applications for businesses through freelance projects.
            </span>
            <span className="hidden sm:inline">
              Passionate about building creative and responsive websites, developing innovative web applications, and delivering digital solutions for businesses through freelance projects. Eager to explore new technologies, contribute to exciting projects, and grow in the world of Full Stack Development.
            </span>
          </motion.p>

          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center mb-6 sm:mb-12 max-w-xs sm:max-w-none mx-auto"
          >
            <Link to="/projects" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink transition-all duration-500 text-white px-8 py-3 rounded-full animate-glow"
              >
                View My Work
              </Button>
            </Link>
            
            <Link to="/contact" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-dark-bg transition-all duration-500 px-8 py-3 rounded-full"
              >
                Get In Touch
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-24 md:bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="text-neon-blue animate-pulse-neon" size={32} />
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Hero;
