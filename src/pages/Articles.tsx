
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Articles = () => {
  const articles = [
    {
      title: "Building Scalable React Applications",
      excerpt: "Learn the best practices for creating maintainable and scalable React applications with modern tools and patterns.",
      date: "March 15, 2024",
      readTime: "8 min read",
      category: "React",
      image: "/placeholder.svg"
    },
    {
      title: "The Future of Web Development",
      excerpt: "Exploring emerging trends in web development including AI integration, edge computing, and new JavaScript frameworks.",
      date: "March 10, 2024",
      readTime: "12 min read",
      category: "Web Dev",
      image: "/placeholder.svg"
    },
    {
      title: "Mastering Three.js for Web",
      excerpt: "A comprehensive guide to creating stunning 3D experiences on the web using Three.js and WebGL technologies.",
      date: "March 5, 2024",
      readTime: "15 min read",
      category: "3D Graphics",
      image: "/placeholder.svg"
    },
    {
      title: "TypeScript Best Practices",
      excerpt: "Advanced TypeScript techniques and patterns that will make your code more robust and maintainable.",
      date: "February 28, 2024",
      readTime: "10 min read",
      category: "TypeScript",
      image: "/placeholder.svg"
    },
    {
      title: "Modern CSS Animations",
      excerpt: "Creating smooth, performant animations with CSS and JavaScript that enhance user experience.",
      date: "February 20, 2024",
      readTime: "7 min read",
      category: "CSS",
      image: "/placeholder.svg"
    },
    {
      title: "Node.js Performance Optimization",
      excerpt: "Techniques and strategies for optimizing Node.js applications for better performance and scalability.",
      date: "February 15, 2024",
      readTime: "11 min read",
      category: "Node.js",
      image: "/placeholder.svg"
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      "React": "neon-blue",
      "Web Dev": "neon-purple",
      "3D Graphics": "neon-pink",
      "TypeScript": "neon-blue",
      "CSS": "neon-purple",
      "Node.js": "neon-pink"
    };
    return colors[category as keyof typeof colors] || "neon-blue";
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-32 px-6 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-pink/5 animate-gradient-shift bg-400%" />
        
        <div className="relative z-20 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
              <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                Featured Articles
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Insights, tutorials, and thoughts on web development, design, 
              and the latest technologies shaping our digital world.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="glass-effect rounded-2xl overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-${getCategoryColor(article.category)}/20 text-${getCategoryColor(article.category)} border border-${getCategoryColor(article.category)}/30`}>
                      {article.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-400 mb-3">
                    <span>{article.date}</span>
                    <span className="mx-2">•</span>
                    <span>{article.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors duration-300">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                  
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center text-neon-blue font-semibold text-sm"
                  >
                    Read More
                    <ArrowRight size={16} className="ml-2" />
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center mt-16"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink transition-all duration-500 text-white px-8 py-3 rounded-full"
            >
              View All Articles
              <ArrowRight size={20} className="ml-2" />
            </Button>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Articles;
