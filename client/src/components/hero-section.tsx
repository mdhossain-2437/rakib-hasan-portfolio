import { motion } from "framer-motion";
import { Download, Play, Star, Mic, Laptop, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTypingAnimation } from "@/hooks/use-typing-animation";

const badges = [
  {
    icon: GraduationCap,
    text: "Scholar",
    textBn: "পণ্ডিত",
    color: "text-primary",
  },
  { icon: Mic, text: "Debater", textBn: "বিতার্কিক", color: "text-accent" },
  {
    icon: Laptop,
    text: "Tech Enthusiast",
    textBn: "প্রযুক্তিপ্রেমী",
    color: "text-primary",
  },
  {
    icon: Star,
    text: "Dreamer",
    textBn: "স্বপ্নদ্রষ্টা",
    color: "text-accent",
  },
];

export default function HeroSection() {
  const typingText = useTypingAnimation([
    "Student • Dreamer • Innovator from Bangladesh",
    "Scholar • Debater • Tech Enthusiast",
    "Future AI Engineer • Problem Solver",
  ]);

  return (
    <section
      id="home"
      className="min-h-screen pt-24 mt-12 pb-6 flex items-center justify-center relative overflow-hidden"
    >
      {/* Aurora background gradient */}
      <div className="absolute inset-0 bg-gradient-aurora opacity-60" />

      <div className="container mx-auto px-4 text-center z-10">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Photo Gallery */}
          <div className="relative max-w-4xl mx-auto">
            {/* Main Profile Image */}
            <div className="relative w-64 h-64 mx-auto mb-8">
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-neon"
                animate={{
                  boxShadow: [
                    "0 0 20px hsl(var(--primary) / 0.5), 0 0 40px hsl(var(--accent) / 0.3)",
                    "0 0 40px hsl(var(--accent) / 0.5), 0 0 80px hsl(var(--primary) / 0.3)",
                    "0 0 20px hsl(var(--primary) / 0.5), 0 0 40px hsl(var(--accent) / 0.3)",
                  ],
                  rotate: 360,
                }}
                transition={{
                  boxShadow: { duration: 3, repeat: Infinity },
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                }}
              />
              <div className="absolute inset-3 rounded-full overflow-hidden glass-effect">
                <img
                  src="https://i.ibb.co.com/bMFFXgLT/IMG-20250901-WA0023-2.jpg"
                  alt="Rakib Hasan"
                  className="w-full h-full object-cover filter brightness-105 contrast-105"
                  data-testid="profile-image"
                />
              </div>
            </div>

            {/* Floating Secondary Images */}
            <div className="hidden md:block">
              {[
                {
                  src: "https://i.ibb.co.com/bMFFXgLT/IMG-20250901-WA0023-2.jpg",
                  position: "-left-16 -top-8",
                  delay: 0.2,
                },
                {
                  src: "https://i.ibb.co.com/bMFFXgLT/IMG-20250901-WA0023-2.jpg",
                  position: "left-1/4 -top-16",
                  delay: 0.4,
                },
                {
                  src: "https://i.ibb.co.com/bMFFXgLT/IMG-20250901-WA0023-2.jpg",
                  position: "right-1/4 -top-16",
                  delay: 0.6,
                },
                {
                  src: "https://i.ibb.co.com/bMFFXgLT/IMG-20250901-WA0023-2.jpg",
                  position: "-right-16 -top-8",
                  delay: 0.8,
                },
              ].map((img, index) => (
                <motion.div
                  key={index}
                  className={`absolute ${img.position} w-24 h-24 rounded-lg overflow-hidden glass-effect`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: img.delay }}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                >
                  <img
                    src={img.src}
                    alt={`Rakib Hasan ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6"
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.8,
            type: "spring",
            stiffness: 100,
          }}
        >
          <motion.span
            className="gradient-text neon-text-glow"
            animate={{
              textShadow: [
                "0 0 10px hsl(var(--primary) / 0.8), 0 0 20px hsl(var(--accent) / 0.6)",
                "0 0 20px hsl(var(--accent) / 0.8), 0 0 40px hsl(var(--primary) / 0.6)",
                "0 0 10px hsl(var(--primary) / 0.8), 0 0 20px hsl(var(--accent) / 0.6)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            data-testid="hero-name"
          >
            Rakib Hasan
          </motion.span>
        </motion.h1>

        <motion.div
          className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto min-h-[2rem]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          data-testid="hero-tagline"
        >
          <span className="typing-animation">{typingText}</span>
        </motion.div>

        <motion.div className="space-y-4 mb-8 max-w-3xl mx-auto">
          <motion.p
            className="text-lg md:text-xl text-muted-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            data-testid="hero-description"
          >
            "From Dhaka, building my future one step at a time."
          </motion.p>
          <motion.p
            className="text-base md:text-lg text-accent/80 bengali-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.8 }}
            data-testid="hero-description-bengali"
          >
            "ঢাকা থেকে বিশ্বে, প্রতিটি পদক্ষেপে নিজেকে গড়ে তুলছি।"
          </motion.p>
        </motion.div>

        {/* Quick badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          {badges.map((badge, index) => (
            <motion.span
              key={badge.text}
              className="px-4 py-2 glass-effect rounded-full text-sm neon-border cursor-pointer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 + index * 0.2 }}
              data-testid={`badge-${badge.text
                .toLowerCase()
                .replace(" ", "-")}`}
            >
              <badge.icon className={`mr-2 inline ${badge.color}`} size={16} />
              {badge.text}
            </motion.span>
          ))}
        </motion.div>

        {/* Action buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
        >
          <Button
            className="px-8 py-4 bg-gradient-neon rounded-lg font-semibold hover:scale-105 transition-all duration-300 animate-glow"
            data-testid="button-download-resume"
          >
            <Download className="mr-2" size={20} />
            Download Resume
          </Button>
          <Button
            variant="outline"
            className="px-8 py-4 glass-effect rounded-lg font-semibold hover:scale-105 transition-all duration-300 neon-border"
            data-testid="button-watch-intro"
          >
            <Play className="mr-2" size={20} />
            Watch Intro
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
