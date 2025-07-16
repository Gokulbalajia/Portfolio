
import { motion } from "framer-motion";
import { Download, User, GraduationCap, Code, Award, Languages } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Resume = () => {
  const handleDownload = () => {
    console.log("Downloading resume...");
    const link = document.createElement('a');
    link.href = '/lovable-uploads/5bf4768e-b309-447e-ba67-1263682d62f7.png';
    link.download = 'Gokul_Balaji_A_Resume.png';
    link.click();
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-20 px-6 pb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/10 via-transparent to-neon-blue/10 animate-gradient-shift bg-400%" />
        
        <div className="relative z-20 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold mb-6 text-glow"
            >
              <span className="bg-gradient-to-r from-neon-pink via-neon-blue to-neon-purple bg-clip-text text-transparent">
                Gokul Balaji A
              </span>
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-gray-300 mb-2"
            >
              Aspiring DevOps Engineer | Frontend Developer
            </motion.p>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mb-8"
            >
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
                  <Download className="mr-2" size={20} />
                  Download Resume
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact & Objective */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="space-y-6"
            >
              <Card className="glass-effect border-0">
                <CardHeader>
                  <CardTitle className="flex items-center text-neon-blue">
                    <User className="mr-2" size={20} />
                    Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300 space-y-2">
                  <p>📱 +91 9080057277</p>
                  <p>✉️ gokulabalaja.profile@gmail.com</p>
                  <p>📍 Erode, Tamil Nadu</p>
                  <p>🔗 LinkedIn: gokulabalaja-profile</p>
                </CardContent>
              </Card>

              <Card className="glass-effect border-0">
                <CardHeader>
                  <CardTitle className="text-neon-purple">Objective</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300">
                  <p className="leading-relaxed">
                    A passionate and self-motivated Computer Science Engineering student 
                    aspiring to become a DevOps Engineer. Currently enhancing my skills in 
                    DevOps tools and practices while leveraging my foundation in Frontend 
                    Development and Python programming. Seeking an opportunity where I can 
                    apply my existing knowledge and grow as a DevOps professional by 
                    contributing to real-world projects and learning from industry experts.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
            >
              <Card className="glass-effect border-0">
                <CardHeader>
                  <CardTitle className="flex items-center text-neon-blue">
                    <GraduationCap className="mr-2" size={20} />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300">
                  <div className="border-l-2 border-neon-purple pl-4">
                    <h3 className="font-semibold text-white">2022-2026</h3>
                    <p className="text-neon-purple font-medium">
                      J.K.K NATARAJA COLLEGE OF ENGINEERING AND TECHNOLOGY
                    </p>
                    <p className="text-sm">Bachelor of Computer Science And Engineering</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-8"
          >
            <Card className="glass-effect border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-neon-pink">
                  <Code className="mr-2" size={20} />
                  Skills
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-3">Languages:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• JavaScript</li>
                      <li>• HTML5</li>
                      <li>• CSS</li>
                      <li>• Python</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-3">Frameworks & Libraries:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• React.js</li>
                      <li>• Gradle</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-3">Tools & Workflow:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Linux</li>
                      <li>• Visual Studio</li>
                      <li>• Figma</li>
                      <li>• Git</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Languages & Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              <Card className="glass-effect border-0">
                <CardHeader>
                  <CardTitle className="flex items-center text-neon-blue">
                    <Languages className="mr-2" size={20} />
                    Languages
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300">
                  <ul className="space-y-2">
                    <li>• English (Fluent)</li>
                    <li>• Tamil (Native)</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6, duration: 0.8 }}
            >
              <Card className="glass-effect border-0">
                <CardHeader>
                  <CardTitle className="flex items-center text-neon-purple">
                    <Award className="mr-2" size={20} />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300 space-y-3">
                  <div className="border-l-2 border-neon-pink pl-3">
                    <p className="text-sm">
                      Secured First Prize for Presentation at the Learners' Lot Conference 
                      during a college-level technical event.
                    </p>
                  </div>
                  <div className="border-l-2 border-neon-blue pl-3">
                    <p className="text-sm">
                      Earned the Oracle Cloud Infrastructure (OCI) Foundations Associate 
                      certification, demonstrating foundational knowledge in cloud 
                      computing and AI-related services. (Currently preparing for the AWS 
                      Certified Cloud Practitioner certification.)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Resume;
