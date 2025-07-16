
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";

const Resume = () => {
  const handleDownload = () => {
    // This would typically download an actual PDF file
    console.log("Downloading resume...");
    // You can replace this with actual file download logic
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // Add your actual resume PDF to the public folder
    link.download = 'John_Doe_Resume.pdf';
    link.click();
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/10 via-transparent to-neon-blue/10 animate-gradient-shift bg-400%" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center max-w-2xl mx-auto"
        >
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-8 text-glow"
          >
            <span className="bg-gradient-to-r from-neon-pink via-neon-blue to-neon-purple bg-clip-text text-transparent">
              My Resume
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg text-gray-300 mb-12"
          >
            Download my comprehensive resume to learn more about my experience, 
            skills, and achievements in detail.
          </motion.p>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="glass-effect p-8 rounded-3xl mb-8"
          >
            <div className="flex items-center justify-center mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 bg-gradient-to-r from-neon-pink to-neon-blue rounded-2xl flex items-center justify-center"
              >
                <ArrowDown className="text-white" size={32} />
              </motion.div>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4">Professional Resume</h3>
            <p className="text-gray-300 mb-6">
              5+ years of experience • 50+ projects • Full-stack expertise
            </p>
            
            <motion.div
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 40px rgba(255, 0, 128, 0.6)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={handleDownload}
                size="lg"
                className="bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue transition-all duration-500 text-white px-8 py-3 rounded-full animate-glow"
              >
                <ArrowDown className="mr-2" size={20} />
                Download PDF Resume
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400"
          >
            <div>• React & Next.js Expert</div>
            <div>• Full-Stack Development</div>
            <div>• UI/UX Design</div>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Resume;
