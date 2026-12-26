import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Code2, Globe, Database, Wrench, Sparkles } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const coreSkills = [
  { name: "HTML5", level: 100, color: "neon-purple" },
  { name: "CSS3", level: 100, color: "neon-pink" },
  { name: "Python", level: 90, color: "neon-blue" },
  { name: "JavaScript (ES6+)", level: 85, color: "neon-blue" },
  { name: "React.js", level: 85, color: "neon-blue" },
  { name: "SQL", level: 95, color: "neon-purple" },
];

const skillCategories = [
  {
    title: "Programming & Query Languages",
    icon: Code2,
    headingColor: "text-neon-blue",
    badgeColor: "text-neon-blue border-neon-blue/30 bg-neon-blue/10",
    borderColor: "border-neon-blue/20",
    items: ["Python", "JavaScript (ES6+)", "SQL"],
  },
  {
    title: "Web Technologies",
    icon: Globe,
    headingColor: "text-neon-purple",
    badgeColor: "text-neon-purple border-neon-purple/30 bg-neon-purple/10",
    borderColor: "border-neon-purple/20",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Material UI (MUI)"],
  },
  {
    title: "Back-End & Databases",
    icon: Database,
    headingColor: "text-neon-pink",
    badgeColor: "text-neon-pink border-neon-pink/30 bg-neon-pink/10",
    borderColor: "border-neon-pink/20",
    items: ["Django", "FastAPI", "RESTful APIs", "PostgreSQL", "Oracle SQL", "Data Management"],
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    headingColor: "text-neon-blue",
    badgeColor: "text-neon-blue border-neon-blue/30 bg-neon-blue/10",
    borderColor: "border-neon-blue/20",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Swagger",
      "DBeaver",
      "MySQL Workbench",
      "pgAdmin",
      "Linux",
      "VS Code",
      "Vercel",
      "Render",
      "Antigravity",
      "SQL Plus",
    ],
  },
  {
    title: "AI & Prompt Engineering",
    icon: Sparkles,
    headingColor: "text-neon-purple",
    badgeColor: "text-neon-purple border-neon-purple/30 bg-neon-purple/10",
    borderColor: "border-neon-purple/20",
    items: [
      "AI-augmented pair programming",
      "Prompt engineering",
      "Chain-of-Thought (CoT)",
      "System role design",
      "Prompt evaluation",
    ],
  },
];

const Skills = () => {
  const [animatedCounts, setAnimatedCounts] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const intervals: ReturnType<typeof setInterval>[] = [];
    const timeout = setTimeout(() => {
      coreSkills.forEach((skill) => {
        let count = 0;
        const increment = skill.level / 100;
        const interval = setInterval(() => {
          count += increment;
          if (count >= skill.level) {
            count = skill.level;
            clearInterval(interval);
          }
          setAnimatedCounts((prev) => ({ ...prev, [skill.name]: Math.floor(count) }));
        }, 20);
        intervals.push(interval);
      });
    }, 500);

    return () => {
      clearTimeout(timeout);
      intervals.forEach(clearInterval);
    };
  }, []);

  const getColorClass = (color: string) => {
    switch (color) {
      case "neon-blue":
        return "from-neon-blue to-cyan-400";
      case "neon-purple":
        return "from-neon-purple to-purple-400";
      case "neon-pink":
        return "from-neon-pink to-pink-400";
      default:
        return "from-neon-blue to-cyan-400";
    }
  };

  return (
    <PageTransition>
      <div className="min-h-[100dvh] pt-24 sm:pt-32 px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-pink/5 animate-gradient-shift bg-400% pointer-events-none" />

        <div className="relative z-20 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 text-glow">
              <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue bg-clip-text text-transparent">
                My Skills
              </span>
            </h1>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive overview of my technical expertise across full-stack
              development, databases, developer tools, and AI prompt engineering.
            </p>
          </motion.div>

          {/* Core Proficiency Bars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-10 sm:mb-14"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-5 sm:mb-8 text-center">
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Core Proficiency
              </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
              {coreSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.8 }}
                  className="glass-effect p-4 sm:p-6 rounded-2xl"
                >
                  <div className="flex justify-between items-center mb-3 sm:mb-4">
                    <h3 className="text-base sm:text-lg font-semibold text-white">{skill.name}</h3>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 + index * 0.1 + 0.4 }}
                      className={`text-base sm:text-lg font-bold bg-gradient-to-r ${getColorClass(skill.color)} bg-clip-text text-transparent`}
                    >
                      {animatedCounts[skill.name] || 0}%
                    </motion.span>
                  </div>

                  <div className="relative w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ delay: 0.4 + index * 0.1 + 0.4, duration: 1, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${getColorClass(skill.color)} rounded-full relative`}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* All Technical Skills from Resume */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-5 sm:mb-8 text-center">
              <span className="bg-gradient-to-r from-neon-pink to-neon-blue bg-clip-text text-transparent">
                Technical Stack
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {skillCategories.map((category, index) => {
                const Icon = category.icon;
                const isWide = category.title === "Developer Tools";

                return (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.7 }}
                    className={`glass-effect p-5 sm:p-6 rounded-2xl border ${category.borderColor} ${
                      isWide ? "md:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
                      <Icon className={`${category.headingColor} shrink-0`} size={20} />
                      <h3 className={`text-lg sm:text-xl font-bold ${category.headingColor}`}>
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <span
                          key={item}
                          className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium border ${category.badgeColor}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Skills;
