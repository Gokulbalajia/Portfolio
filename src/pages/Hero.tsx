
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
      <div className="relative min-h-screen flex items-center justify-center pt-20">
        <FloatingIcons />
        
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-transparent to-neon-purple/10 animate-gradient-shift bg-400%" />
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-20 text-center max-w-4xl mx-auto px-6"
        >
          <motion.h1
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold mb-6 text-glow"
          >
            <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
              John Doe
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-4"
          >
            Full Stack Developer & Creative Technologist
          </motion.p>

          <motion.p
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Crafting exceptional digital experiences with cutting-edge technologies. 
            Passionate about creating innovative solutions that bridge the gap between 
            design and functionality.
          </motion.p>

          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Link to="/projects">
              <Button
                size="lg"
                className="bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink transition-all duration-500 text-white px-8 py-3 rounded-full animate-glow"
              >
                View My Work
              </Button>
            </Link>
            
            <Link to="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-dark-bg transition-all duration-500 px-8 py-3 rounded-full"
              >
                Get In Touch
              </Button>
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center"
          >
            <div className="glass-effect p-6 rounded-2xl">
              <h3 className="text-3xl font-bold text-neon-blue mb-2">50+</h3>
              <p className="text-gray-400">Projects Completed</p>
            </div>
            <div className="glass-effect p-6 rounded-2xl">
              <h3 className="text-3xl font-bold text-neon-purple mb-2">5+</h3>
              <p className="text-gray-400">Years Experience</p>
            </div>
            <div className="glass-effect p-6 rounded-2xl">
              <h3 className="text-3xl font-bold text-neon-pink mb-2">100%</h3>
              <p className="text-gray-400">Client Satisfaction</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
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
