
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";

const CallToAction = () => {
  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 via-transparent to-neon-blue/20 animate-gradient-shift bg-400%" />
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center max-w-3xl mx-auto"
        >
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-8 text-glow"
          >
            <span className="bg-gradient-to-r from-neon-purple via-neon-blue to-neon-pink bg-clip-text text-transparent">
              Ready to Collaborate?
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-gray-300 mb-12 leading-relaxed"
          >
            Let's turn your vision into reality. I'm available for freelance projects, 
            full-time opportunities, and exciting collaborations that push the boundaries 
            of what's possible.
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link to="/contact">
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(0, 245, 255, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink transition-all duration-500 text-white px-12 py-4 rounded-full text-lg font-semibold animate-glow"
                >
                  Hire Me Now
                </Button>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-full blur-xl animate-pulse" />
              </motion.div>
            </Link>
            
            <Link to="/resume">
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(191, 0, 255, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-dark-bg transition-all duration-500 px-12 py-4 rounded-full text-lg font-semibold"
                >
                  View Resume
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="glass-effect p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-neon-blue mb-4">Freelance Projects</h3>
              <p className="text-gray-300">
                From concept to deployment, I'll help bring your ideas to life with 
                modern technologies and best practices.
              </p>
            </div>
            <div className="glass-effect p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-neon-purple mb-4">Full-Time Roles</h3>
              <p className="text-gray-300">
                Looking for a dedicated team member who's passionate about innovation 
                and delivering exceptional results.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default CallToAction;
