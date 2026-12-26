
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Mail, MessageCircle, Github } from "lucide-react";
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

const WHATSAPP_NUMBER = "919080057277";
const WHATSAPP_DISPLAY = "+91 9080057277";
const GITHUB_URL = "https://github.com/Gokulbalajia";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { register, handleSubmit, reset, getValues, formState: { errors } } = useForm<FormData>();

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || "gokulb858@gmail.com";
  const formEndpoint =
    import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ||
    `https://formsubmit.co/ajax/${encodeURIComponent(contactEmail)}`;

  const handleWhatsAppSend = () => {
    const { name, email, message } = getValues();
    const lines = [
      "Hi Gokul Balaji,",
      name ? `Name: ${name}` : "",
      email ? `Email: ${email}` : "",
      message ? `\n${message}` : "\nI would like to discuss a project with you.",
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _replyto: data.email,
          _subject: `New message from ${data.name} via Portfolio`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || "Failed to send message");
      }

      if (result && (result.success === false || result.success === "false")) {
        const msg = typeof result.message === "string" ? result.message : "Form activation required.";
        toast({
          title: msg.toLowerCase().includes("activat")
            ? "One-Time Email Activation Needed"
            : "Could Not Send Message",
          description: msg.toLowerCase().includes("activat")
            ? `Check ${contactEmail} (including Spam) and click the FormSubmit activation link once. After that, all messages arrive directly.`
            : msg,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Message Sent Successfully!",
        description: `Thank you for reaching out. Your message has been sent directly to ${contactEmail}.`,
      });
      reset();
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error Sending Message",
        description: `Please try again or contact me directly at ${contactEmail} or WhatsApp ${WHATSAPP_DISPLAY}.`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-[100dvh] pt-24 sm:pt-32 px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/5 via-transparent to-neon-purple/5 animate-gradient-shift bg-400% pointer-events-none" />
        
        <div className="relative z-20 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 text-glow">
              <span className="bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h1>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto break-words">
              Have a project in mind or want to collaborate? I'd love to hear from you. 
              Messages will be sent directly to {contactEmail}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div className="glass-effect p-5 sm:p-8 rounded-2xl sm:rounded-3xl">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 sm:mb-6">Send me a message</h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                  <div>
                    <Input
                      {...register("name", { required: "Name is required" })}
                      placeholder="Your Name"
                      className="text-base bg-dark-card border-gray-700 text-white placeholder:text-gray-400 focus:border-neon-blue transition-colors duration-300"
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
                      className="text-base bg-dark-card border-gray-700 text-white placeholder:text-gray-400 focus:border-neon-blue transition-colors duration-300"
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
                      className="text-base bg-dark-card border-gray-700 text-white placeholder:text-gray-400 focus:border-neon-blue transition-colors duration-300 resize-none"
                    />
                    {errors.message && (
                      <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-3">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue transition-all duration-500 text-white py-3 rounded-xl animate-glow"
                      >
                        <Mail className="mr-2" size={18} />
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleWhatsAppSend}
                        className="w-full border-green-500/60 text-green-400 hover:bg-green-500/20 hover:text-green-300 transition-all duration-300 py-3 rounded-xl"
                      >
                        <MessageCircle className="mr-2" size={18} />
                        Send via WhatsApp
                      </Button>
                    </motion.div>
                  </div>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-5 sm:space-y-8"
            >
              <div className="glass-effect p-5 sm:p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-neon-blue mb-4">Direct Contact</h3>
                <div className="space-y-3 text-gray-300 mb-3">
                  <a
                    href={`mailto:${contactEmail}`}
                    className="flex items-center gap-2 hover:text-neon-blue transition-colors break-all"
                  >
                    <Mail size={16} className="text-neon-blue shrink-0" />
                    <span>{contactEmail}</span>
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-green-400 transition-colors"
                  >
                    <MessageCircle size={16} className="text-green-400 shrink-0" />
                    <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                  </a>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-neon-pink transition-colors break-all"
                  >
                    <Github size={16} className="text-neon-pink shrink-0" />
                    <span>github.com/Gokulbalajia</span>
                  </a>
                </div>
                <p className="text-gray-400 text-sm">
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
