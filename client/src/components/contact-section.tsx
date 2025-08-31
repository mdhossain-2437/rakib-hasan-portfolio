import { motion } from "framer-motion";
import {
  Send,
  Facebook,
  Linkedin,
  Github,
  Instagram,
  Phone,
  Mail,
  MapPin,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const socialLinks = [
  {
    icon: Facebook,
    href: "#",
    color: "hover:bg-blue-600/20",
    label: "Facebook",
  },
  {
    icon: Linkedin,
    href: "#",
    color: "hover:bg-blue-500/20",
    label: "LinkedIn",
  },
  { icon: Github, href: "#", color: "hover:bg-gray-600/20", label: "GitHub" },
  {
    icon: Instagram,
    href: "#",
    color: "hover:bg-pink-500/20",
    label: "Instagram",
  },
];

const contactInfo = [
  { icon: Phone, text: "+880 176680028", color: "text-primary" },
  { icon: Mail, text: "rakibakr47@gmail.com", color: "text-accent" },
  { icon: MapPin, text: "Dhaka, Bangladesh", color: "text-neon-teal" },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Message sent successfully!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="contact-title"
        >
          Get In Touch
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-effect p-8 rounded-xl neon-border space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
              >
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Your name"
                  className="bg-muted/20 border-border focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                  data-testid="input-name"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                viewport={{ once: true }}
              >
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="your.email@example.com"
                  className="bg-muted/20 border-border focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                  data-testid="input-email"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                viewport={{ once: true }}
              >
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder="Your message..."
                  className="bg-muted/20 border-border focus:ring-2 focus:ring-primary focus:border-transparent transition-all min-h-[120px]"
                  required
                  data-testid="textarea-message"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                viewport={{ once: true }}
              >
                <Button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-neon rounded-lg font-semibold hover:scale-105 transition-all duration-300 animate-glow"
                  data-testid="button-send-message"
                >
                  <Send className="mr-2" size={20} />
                  Send Message
                </Button>
              </motion.div>
            </form>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {/* Contact Information */}
            <div className="glass-effect p-8 rounded-xl neon-border">
              <h3 className="text-2xl font-bold gradient-text mb-6">
                Let's Connect
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.text}
                    className="flex items-center space-x-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5 }}
                    data-testid={`contact-info-${index}`}
                  >
                    <div className="w-10 h-10 bg-gradient-neon rounded-full flex items-center justify-center">
                      <info.icon className="text-white" size={18} />
                    </div>
                    <span className={`${info.color} font-medium`}>
                      {info.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-effect p-8 rounded-xl neon-border">
              <h3 className="text-xl font-bold gradient-text mb-6">
                Follow My Journey
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className={`w-full h-16 bg-muted/10 rounded-lg flex items-center justify-center ${link.color} transition-all hover:scale-110 group`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    data-testid={`social-link-${link.label.toLowerCase()}`}
                  >
                    <link.icon className="text-2xl group-hover:animate-pulse" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Fun Interactive Element */}
            <motion.div
              className="glass-effect p-6 rounded-xl neon-border text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
              data-testid="fun-element"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <BookOpen className="mx-auto text-3xl text-accent mb-3" />
              </motion.div>
              <p className="text-sm text-muted-foreground">
                Always open to new opportunities and collaborations!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
