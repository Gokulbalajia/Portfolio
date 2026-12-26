
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";

const CallToAction = () => {
  return (
    <PageTransition>
      <div className="min-h-[100dvh] flex items-center justify-center pt-24 sm:pt-28 pb-10 px-4 sm:px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 via-transparent to-neon-blue/20 animate-gradient-shift bg-400% pointer-events-none" />
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center max-w-3xl mx-auto w-full"
        >
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold mb-5 sm:mb-8 text-glow leading-tight"
          >
            <span className="bg-gradient-to-r from-neon-purple via-neon-blue to-neon-pink bg-clip-text text-transparent">
              Ready to Collaborate?
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base sm:text-xl text-gray-300 mb-8 sm:mb-12 leading-relaxed"
          >
            Let's turn your vision into reality. I'm available for freelance projects, 
            full-time opportunities, and exciting collaborations that push the boundaries 
            of what's possible.
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center max-w-xs sm:max-w-none mx-auto"
          >
            <Link to="/contact" className="w-full sm:w-auto">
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
                  className="w-full sm:w-auto bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink transition-all duration-500 text-white px-8 sm:px-12 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-semibold animate-glow"
                >
                  Hire Me Now
                </Button>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-full blur-xl animate-pulse pointer-events-none" />
              </motion.div>
            </Link>
            
            <Link to="/resume" className="w-full sm:w-auto">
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
                  className="w-full sm:w-auto border-2 border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-dark-bg transition-all duration-500 px-8 sm:px-12 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-semibold"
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
            className="mt-10 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8"
          >
            <Link to="/contact" className="block group">
              <motion.div
                whileHover={{ y: -6, boxShadow: "0 0 30px rgba(0, 245, 255, 0.25)" }}
                whileTap={{ scale: 0.98 }}
                className="glass-effect p-6 sm:p-8 rounded-2xl border border-neon-blue/30 hover:border-neon-blue/70 transition-colors duration-300 flex flex-col justify-between h-full cursor-pointer text-left"
              >
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-neon-blue mb-3">Freelance Websites</h3>
                  <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-neon-blue/15 border border-neon-blue/40">
                    <span className="text-xs sm:text-sm text-gray-300 mr-1.5">Starting from</span>
                    <span className="text-lg sm:text-xl font-bold text-neon-blue">₹2,999</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-300 mb-5">
                    Custom, responsive websites and web applications built for businesses,
                    portfolios, and startups — from concept to deployment using modern
                    technologies.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-neon-blue group-hover:translate-x-1 transition-transform duration-300">
                  <span>Contact for more details</span>
                  <ArrowRight size={16} />
                </div>
              </motion.div>
            </Link>
            <div className="glass-effect p-6 sm:p-8 rounded-2xl border border-neon-purple/30 flex flex-col justify-between text-left">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-neon-purple mb-3 sm:mb-4">Full-Time Roles</h3>
                <p className="text-sm sm:text-base text-gray-300">
                  Looking for a dedicated team member who's passionate about innovation 
                  and delivering exceptional results.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default CallToAction;
