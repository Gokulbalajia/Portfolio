
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      // Using Formspree service to send emails to your Gmail
      const response = await fetch('https://formspree.io/f/your-form-id', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _replyto: data.email,
          _subject: `New message from ${data.name} via Portfolio`,
          _to: 'gokulbalajia.profile@gmail.com'
        }),
      });

      if (response.ok) {
        toast({
          title: "Message Sent Successfully!",
          description: "Thank you for reaching out. I'll get back to you soon at gokulbalajia.profile@gmail.com.",
        });
        reset();
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error Sending Message",
        description: "Please try again or contact me directly at gokulbalajia.profile@gmail.com",
        variant: "destructive",
      });
    }
    
    setIsSubmitting(false);
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-32 px-6 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/5 via-transparent to-neon-purple/5 animate-gradient-shift bg-400%" />
        
        <div className="relative z-20 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
              <span className="bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Have a project in mind or want to collaborate? I'd love to hear from you. 
              Messages will be sent directly to gokulbalajia.profile@gmail.com
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div className="glass-effect p-8 rounded-3xl">
                <h2 className="text-2xl font-bold text-white mb-6">Send me a message</h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <Input
                      {...register("name", { required: "Name is required" })}
                      placeholder="Your Name"
                      className="bg-dark-card border-gray-700 text-white placeholder:text-gray-400 focus:border-neon-blue transition-colors duration-300"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Input
                      {...register("email", { 
                        required: "Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Invalid email address"
                        }
                      })}
                      type="email"
                      placeholder="Your Email"
                      className="bg-dark-card border-gray-700 text-white placeholder:text-gray-400 focus:border-neon-blue transition-colors duration-300"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Textarea
                      {...register("message", { required: "Message is required" })}
                      placeholder="Your Message"
                      rows={5}
                      className="bg-dark-card border-gray-700 text-white placeholder:text-gray-400 focus:border-neon-blue transition-colors duration-300 resize-none"
                    />
                    {errors.message && (
                      <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue transition-all duration-500 text-white py-3 rounded-xl animate-glow"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </motion.div>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-8"
            >
              <div className="glass-effect p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-neon-blue mb-4">Direct Contact</h3>
                <p className="text-gray-300 mb-2">
                  Email: gokulbalajia.profile@gmail.com
                </p>
                <p className="text-gray-300">
                  I typically respond to all inquiries within 24 hours.
                </p>
              </div>
              
              <div className="glass-effect p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-neon-purple mb-4">Learning & Growth</h3>
                <p className="text-gray-300">
                  Currently expanding my skills in DevOps and cloud technologies. 
                  Open to learning opportunities and collaborative projects.
                </p>
              </div>
              
              <div className="glass-effect p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-neon-pink mb-4">Availability</h3>
                <p className="text-gray-300">
                  Available for projects and eager to apply my growing skills 
                  in real-world scenarios.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
