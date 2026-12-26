import { motion } from "framer-motion";
import {
  Download,
  User,
  GraduationCap,
  Code,
  Briefcase,
  FolderGit2,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Github,
  BookOpen,
  Sparkles,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const profileSummary = [
  "Motivated B.E. Computer Science & Engineering Graduate with a strong foundation in Full Stack Web Development.",
  "Hands-on experience in Front-End and Back-End Development through real-time project implementation.",
  "Proficient in building responsive, user-friendly interfaces using modern UI frameworks.",
  "Experienced in developing scalable and secure backend systems with efficient API integration.",
  "Committed to continuous learning, adapting to new technologies, and professional growth as a Software Developer.",
  "Hands-on experience in building personal projects and a Vulnerability Tracker Tool.",
];

const technologyCategories = [
  {
    title: "Programming & Query Languages",
    color: "text-neon-blue border-neon-blue/30 bg-neon-blue/10",
    items: ["Python", "JavaScript (ES6+)", "SQL"],
  },
  {
    title: "Web Technologies",
    color: "text-neon-purple border-neon-purple/30 bg-neon-purple/10",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Material UI (MUI)"],
  },
  {
    title: "Back-End & Databases",
    color: "text-neon-pink border-neon-pink/30 bg-neon-pink/10",
    items: ["Django", "FastAPI", "RESTful APIs", "PostgreSQL", "Oracle SQL", "Data Management"],
  },
  {
    title: "Developer Tools",
    color: "text-neon-blue border-neon-blue/30 bg-neon-blue/10",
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
    color: "text-neon-purple border-neon-purple/30 bg-neon-purple/10",
    items: [
      "AI-augmented pair programming",
      "Prompt engineering",
      "Chain-of-Thought (CoT)",
      "System role design",
      "Prompt evaluation",
    ],
  },
];

const projectHighlights = [
  {
    title: "Employee Management System",
    description:
      "Developed a full-stack Employee Management System using React, Vite, Python, FastAPI, and PostgreSQL, featuring JWT authentication, role-based access control, employee and department CRUD operations, with REST API integration between the frontend and backend.",
    borderColor: "border-neon-blue",
    titleColor: "text-neon-blue",
  },
  {
    title: "ThreatX – AI-Powered Web Threat Intelligence System",
    description:
      "Developed a full-stack cybersecurity platform to detect phishing URLs, malware, and vulnerabilities with AI-based risk scoring and security recommendations.",
    borderColor: "border-neon-purple",
    titleColor: "text-neon-purple",
  },
  {
    title: "AxiBot – AI-Powered Streaming Partner",
    description:
      "Developed an AI-powered chatbot to monitor and respond to YouTube Live chat messages in real time.",
    borderColor: "border-neon-pink",
    titleColor: "text-neon-pink",
  },
];

const workExperience = [
  {
    role: "Software Engineer Intern",
    organization: "TrueByte Innovation, Bangalore",
    period: "JAN - APR 2026",
    type: "experience" as const,
    borderColor: "border-neon-blue",
    badgeColor: "text-neon-blue border-neon-blue/30 bg-neon-blue/10",
    points: [
      "Worked on a full-stack CVE (Common Vulnerabilities and Exposures) Tracking Tool using Python (FastAPI), React.js, and PostgreSQL to monitor, categorize, and analyze security vulnerabilities across software dependencies.",
      "Developed and integrated RESTful APIs with full CRUD operations and optimized SQL queries, improving data retrieval efficiency and backend reliability.",
      "Executed end-to-end API testing, debugging, and containerized deployment workflows using Postman, Docker, and Git/GitHub in an Agile environment.",
    ],
  },
  {
    role: "Python Full Stack Development Course",
    organization: "QSpiders, Chennai",
    period: "JUN - NOV 2026",
    type: "training" as const,
    borderColor: "border-neon-purple",
    badgeColor: "text-neon-purple border-neon-purple/30 bg-neon-purple/10",
    points: [
      "Successfully completed Python Full Stack Development training, enhancing technical knowledge, practical development experience, problem-solving abilities, and confidence in building real-time applications. Gained valuable hands-on experience through practical exercises and industry-oriented training.",
    ],
  },
];

const Resume = () => {
  const handleDownload = () => {
    window.print();
  };

  return (
    <PageTransition>
      <div className="min-h-[100dvh] pt-24 sm:pt-28 px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/10 via-transparent to-neon-blue/10 animate-gradient-shift bg-400% pointer-events-none print:hidden" />

        <div className="relative z-20 max-w-5xl mx-auto space-y-5 sm:space-y-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-6 sm:mb-10"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="flex justify-center mb-4 sm:mb-6"
            >
              <div className="p-1 rounded-full bg-gradient-to-tr from-neon-pink via-neon-blue to-neon-purple shadow-[0_0_25px_rgba(191,0,255,0.35)]">
                <img
                  src="/profile.jpg"
                  alt="Gokul Balaji A"
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover object-top border-2 border-dark-bg"
                />
              </div>
            </motion.div>

            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-3 text-glow"
            >
              <span className="bg-gradient-to-r from-neon-pink via-neon-blue to-neon-purple bg-clip-text text-transparent">
                Gokul Balaji A
              </span>
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="text-base sm:text-xl text-gray-300 mb-5 sm:mb-6"
            >
              Full Stack Developer | B.E. Computer Science &amp; Engineering
            </motion.p>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="print:hidden inline-block"
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(255, 0, 128, 0.6)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={handleDownload}
                  size="lg"
                  className="bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue transition-all duration-500 text-white px-8 py-3 rounded-full animate-glow"
                >
                  <Download className="mr-2" size={20} />
                  Print / Save PDF
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Contact & Profile Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Card className="glass-effect border-0 h-full">
                <CardHeader>
                  <CardTitle className="flex items-center text-neon-blue">
                    <User className="mr-2" size={20} />
                    Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-neon-pink shrink-0 mt-0.5" size={16} />
                    <span>Chennai, Tamil Nadu, India</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="text-neon-blue shrink-0 mt-0.5" size={16} />
                    <a
                      href="tel:+919080057277"
                      className="hover:text-neon-blue transition-colors"
                    >
                      9080057277
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="text-neon-purple shrink-0 mt-0.5" size={16} />
                    <a
                      href="mailto:gokulb858@gmail.com"
                      className="hover:text-neon-purple transition-colors break-all"
                    >
                      gokulb858@gmail.com
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Linkedin className="text-neon-blue shrink-0 mt-0.5" size={16} />
                    <a
                      href="https://www.linkedin.com/in/gokulbalaji"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-neon-blue transition-colors break-all"
                    >
                      linkedin.com/in/gokulbalaji
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Github className="text-neon-pink shrink-0 mt-0.5" size={16} />
                    <a
                      href="https://github.com/Gokulbalajia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-neon-pink transition-colors break-all"
                    >
                      github.com/Gokulbalajia
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="lg:col-span-2"
            >
              <Card className="glass-effect border-0 h-full">
                <CardHeader>
                  <CardTitle className="flex items-center text-neon-purple">
                    <Sparkles className="mr-2" size={20} />
                    Profile Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300">
                  <ul className="space-y-2.5 text-sm leading-relaxed">
                    {profileSummary.map((point, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="text-neon-purple mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Work Experience & Training */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8 }}
          >
            <Card className="glass-effect border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-neon-blue">
                  <Briefcase className="mr-2" size={20} />
                  Work Experience &amp; Training
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {workExperience.map((item, index) => (
                  <div
                    key={index}
                    className={`border-l-2 ${item.borderColor} pl-3.5 sm:pl-5 py-1 space-y-3`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-white flex items-start sm:items-center gap-2">
                          {item.type === "training" ? (
                            <BookOpen className="text-neon-purple shrink-0 mt-1 sm:mt-0" size={16} />
                          ) : (
                            <Briefcase className="text-neon-blue shrink-0 mt-1 sm:mt-0" size={16} />
                          )}
                          <span>
                            {item.organization} – {item.role}
                          </span>
                        </h3>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap self-start sm:self-auto ${item.badgeColor}`}
                      >
                        {item.period}
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-300 leading-relaxed">
                      {item.points.map((point, pointIdx) => (
                        <li key={pointIdx} className="flex items-start gap-2.5">
                          <span className="text-neon-blue mt-1">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Technology */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
          >
            <Card className="glass-effect border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-neon-pink">
                  <Code className="mr-2" size={20} />
                  Technology
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {technologyCategories.map((category) => (
                  <div key={category.title}>
                    <h4 className="font-semibold text-white mb-3 text-sm">
                      {category.title}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <span
                          key={item}
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${category.color}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Project Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8 }}
          >
            <Card className="glass-effect border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-neon-purple">
                  <FolderGit2 className="mr-2" size={20} />
                  Project Highlights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {projectHighlights.map((project) => (
                  <div
                    key={project.title}
                    className={`border-l-2 ${project.borderColor} pl-5 py-1`}
                  >
                    <h3 className={`font-semibold text-base mb-1.5 ${project.titleColor}`}>
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            <Card className="glass-effect border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-neon-blue">
                  <GraduationCap className="mr-2" size={20} />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <div className="border-l-2 border-neon-purple pl-5 py-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-white text-base">
                      Bachelor of Engineering in Computer Science and Engineering (BE.CSE)
                    </h3>
                    <p className="text-neon-purple font-medium text-sm mt-1">
                      JKKN College of Engineering and Technology, Tamil Nadu, India
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold border border-neon-purple/30 bg-neon-purple/10 text-neon-purple whitespace-nowrap self-start sm:self-auto">
                    2022 - 2026
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Resume;
