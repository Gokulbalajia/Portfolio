import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { Github, Linkedin, Instagram, Youtube, Twitter } from "lucide-react";

const Profiles = () => {
  const profiles = [
    {
      name: "GitHub",
      description: "Open source projects and code repositories",
      icon: Github,
      url: "https://github.com/Gokulbalajia",
      color: "neon-blue",
      stats: "150+ repositories"
    },
    {
      name: "LinkedIn",
      description: "Professional network and career updates",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/gokulbalajia-profile1/",
      color: "neon-purple",
      stats: "2k+ connections"
    },
    {
      name: "Instagram",
      description: "Behind the scenes and creative content",
      icon: Instagram,
      url: "https://instagram.com/gokul_balaji_offl",
      color: "neon-pink",
      stats: "5k+ followers"
    },
    {
      name: "YouTube",
      description: "Tech tutorials and coding walkthroughs",
      icon: Youtube,
      url: "https://www.youtube.com/channel/UC3lg1tVOzbsgKEpopGEviJw",
      color: "neon-blue",
      stats: "10k+ subscribers"
    },
    {
      name: "X (Twitter)",
      description: "Tech insights and industry discussions",
      icon: Twitter,
      url: "https://twitter.com/gokulbalajioffl",
      color: "neon-purple",
      stats: "3k+ followers"
    }
  ];

  const codingProfiles = [
    {
      name: "LeetCode",
      description: "Algorithmic problem solving",
      solved: "500+ problems",
      rank: "Top 10%",
      color: "neon-blue"
    },
    {
      name: "SkillRack",
      description: "Competitive programming",
      solved: "300+ challenges",
      rank: "Expert Level",
      color: "neon-purple"
    },
    {
      name: "HackerRank",
      description: "Coding assessments",
      solved: "200+ challenges",
      rank: "5 Star",
      color: "neon-pink"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'neon-blue': return { bg: 'from-neon-blue/20 to-cyan-500/20', text: 'text-neon-blue', border: 'border-neon-blue/30' };
      case 'neon-purple': return { bg: 'from-neon-purple/20 to-purple-500/20', text: 'text-neon-purple', border: 'border-neon-purple/30' };
      case 'neon-pink': return { bg: 'from-neon-pink/20 to-pink-500/20', text: 'text-neon-pink', border: 'border-neon-pink/30' };
      default: return { bg: 'from-neon-blue/20 to-cyan-500/20', text: 'text-neon-blue', border: 'border-neon-blue/30' };
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-32 px-6 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-blue/5 animate-gradient-shift bg-400%" />
        
        <div className="relative z-20 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
              <span className="bg-gradient-to-r from-neon-purple via-neon-blue to-neon-pink bg-clip-text text-transparent">
                Coding Profiles
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Connect with me across various platforms and explore my coding journey 
              through different competitive programming and social platforms.
            </p>
          </motion.div>

          {/* Social Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Social Profiles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profiles.map((profile, index) => {
                const Icon = profile.icon;
                const colors = getColorClasses(profile.color);
                
                return (
                  <motion.div
                    key={profile.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.8 }}
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: `0 20px 40px rgba(0, 245, 255, 0.2)`
                    }}
                    className={`glass-effect p-6 rounded-2xl cursor-pointer group border ${colors.border}`}
                    onClick={() => window.open(profile.url, '_blank')}
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`${colors.text} group-hover:animate-pulse`} size={32} />
                    </div>
                    
                    <h3 className={`text-xl font-bold ${colors.text} mb-2`}>{profile.name}</h3>
                    <p className="text-gray-300 text-sm mb-3">{profile.description}</p>
                    <p className={`text-xs ${colors.text} font-semibold`}>{profile.stats}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Competitive Programming */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Competitive Programming</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {codingProfiles.map((platform, index) => {
                const colors = getColorClasses(platform.color);
                
                return (
                  <motion.div
                    key={platform.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                    whileHover={{ y: -10 }}
                    className={`glass-effect p-8 rounded-2xl text-center border ${colors.border}`}
                  >
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${colors.bg} flex items-center justify-center mx-auto mb-6`}
                    >
                      <span className={`text-2xl font-bold ${colors.text}`}>
                        {platform.name.slice(0, 2)}
                      </span>
                    </motion.div>
                    
                    <h3 className={`text-xl font-bold ${colors.text} mb-3`}>{platform.name}</h3>
                    <p className="text-gray-300 text-sm mb-4">{platform.description}</p>
                    
                    <div className="space-y-2">
                      <div className={`text-sm ${colors.text} font-semibold`}>
                        {platform.solved}
                      </div>
                      <div className="text-xs text-gray-400">
                        Rank: {platform.rank}
                      </div>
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

export default Profiles;
