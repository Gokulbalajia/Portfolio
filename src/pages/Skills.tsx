
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import PageTransition from "@/components/PageTransition";

const Skills = () => {
  const [animatedCounts, setAnimatedCounts] = useState<{ [key: string]: number }>({});

  const skills = [
    { name: "JavaScript", level: 70, color: "neon-blue" },
    { name: "HTML5", level: 80, color: "neon-purple" },
    { name: "CSS", level: 70, color: "neon-pink" },
    { name: "Python", level: 80, color: "neon-blue" }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      skills.forEach((skill) => {
        let count = 0;
        const increment = skill.level / 100;
        const timer = setInterval(() => {
          count += increment;
          if (count >= skill.level) {
            count = skill.level;
            clearInterval(timer);
          }
          setAnimatedCounts(prev => ({ ...prev, [skill.name]: Math.floor(count) }));
        }, 20);
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const getColorClass = (color: string) => {
    switch (color) {
      case 'neon-blue': return 'from-neon-blue to-cyan-400';
      case 'neon-purple': return 'from-neon-purple to-purple-400';
      case 'neon-pink': return 'from-neon-pink to-pink-400';
      default: return 'from-neon-blue to-cyan-400';
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-32 px-6 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-pink/5 animate-gradient-shift bg-400%" />
        
        <div className="relative z-20 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
              <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue bg-clip-text text-transparent">
                My Skills
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive overview of my technical expertise and proficiency 
              across various technologies and frameworks.
            </p>
          </motion.div>

          {/* Languages Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Languages
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                  className="glass-effect p-6 rounded-2xl"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 + 0.5 }}
                      className={`text-lg font-bold bg-gradient-to-r ${getColorClass(skill.color)} bg-clip-text text-transparent`}
                    >
                      {animatedCounts[skill.name] || 0}%
                    </motion.span>
                  </div>
                  
                  <div className="relative w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ delay: 0.5 + index * 0.1 + 0.5, duration: 1, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${getColorClass(skill.color)} rounded-full relative`}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Categories Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="glass-effect p-6 rounded-2xl text-center">
              <motion.h3
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="text-2xl font-bold text-neon-blue mb-4"
              >
                Languages
              </motion.h3>
              <div className="space-y-2 text-gray-300">
                <p className="text-sm">• JavaScript (70%)</p>
                <p className="text-sm">• HTML5 (80%)</p>
                <p className="text-sm">• CSS (70%)</p>
                <p className="text-sm">• Python (80%)</p>
              </div>
            </div>
            
            <div className="glass-effect p-6 rounded-2xl text-center">
              <motion.h3
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="text-2xl font-bold text-neon-purple mb-4"
              >
                Frameworks & Libraries
              </motion.h3>
              <div className="space-y-2 text-gray-300">
                <p className="text-sm">• React.js</p>
                <p className="text-sm">• Gradle</p>
              </div>
            </div>
            
            <div className="glass-effect p-6 rounded-2xl text-center">
              <motion.h3
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.6, duration: 0.5 }}
                className="text-2xl font-bold text-neon-pink mb-4"
              >
                Tools & Workflow
              </motion.h3>
              <div className="space-y-2 text-gray-300">
                <p className="text-sm">• Linux</p>
                <p className="text-sm">• Visual Studio</p>
                <p className="text-sm">• Figma</p>
                <p className="text-sm">• Git</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Skills;
