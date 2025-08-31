import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Shuffle, Star, Coffee, Code, Music, BookOpen, Heart, Zap, Trophy, Users, Lightbulb, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const facts = [
  {
    id: 1,
    text: "I can solve a Rubik's Cube in under 2 minutes while reciting the periodic table",
    icon: Trophy,
    category: "Skills",
    color: "text-yellow-400",
    emoji: "🧩"
  },
  {
    id: 2,
    text: "My favorite Bangladeshi street food is fuchka - I can eat 20 in one sitting!",
    icon: Heart,
    category: "Food",
    color: "text-red-400",
    emoji: "🥟"
  },
  {
    id: 3,
    text: "I write poetry in Bengali secretly and have filled 3 notebooks",
    icon: BookOpen,
    category: "Hobbies",
    color: "text-purple-400",
    emoji: "📝"
  },
  {
    id: 4,
    text: "My first computer program was a simple calculator to help with my homework",
    icon: Code,
    category: "Tech",
    color: "text-green-400",
    emoji: "💻"
  },
  {
    id: 5,
    text: "I can identify 50+ different types of tea just by smell",
    icon: Coffee,
    category: "Skills",
    color: "text-amber-400",
    emoji: "🍵"
  },
  {
    id: 6,
    text: "I once gave a speech that made my physics teacher cry happy tears",
    icon: Users,
    category: "Achievement",
    color: "text-blue-400",
    emoji: "🎤"
  },
  {
    id: 7,
    text: "My dream is to build the first AI university in Bangladesh",
    icon: Lightbulb,
    category: "Dreams",
    color: "text-cyan-400",
    emoji: "🎓"
  },
  {
    id: 8,
    text: "I have memorized 127 digits of Pi (and counting!)",
    icon: Star,
    category: "Memory",
    color: "text-pink-400",
    emoji: "🔢"
  },
  {
    id: 9,
    text: "I collect vintage mathematical instruments and have 23 different calculators",
    icon: Trophy,
    category: "Collection",
    color: "text-indigo-400",
    emoji: "🧮"
  },
  {
    id: 10,
    text: "I can play 4 different traditional Bengali instruments",
    icon: Music,
    category: "Music",
    color: "text-orange-400",
    emoji: "🎵"
  },
  {
    id: 11,
    text: "My coding sessions always start with a cup of chai and my lucky pen",
    icon: Zap,
    category: "Ritual",
    color: "text-teal-400",
    emoji: "☕"
  },
  {
    id: 12,
    text: "I've traveled to all 8 divisions of Bangladesh for competitions",
    icon: Globe,
    category: "Travel",
    color: "text-emerald-400",
    emoji: "🗺️"
  }
];

export default function RandomFactGenerator() {
  const [currentFact, setCurrentFact] = useState<typeof facts[0] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateFact = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const randomFact = facts[Math.floor(Math.random() * facts.length)];
      setCurrentFact(randomFact);
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="fact-generator-title"
        >
          Discover Rakib
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Click to discover fun and surprising facts about me!
        </motion.p>

        <div className="max-w-2xl mx-auto text-center">
          {/* Generator Button */}
          <motion.div 
            className="mb-12"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <Button
              onClick={generateFact}
              disabled={isGenerating}
              className="px-12 py-6 text-xl bg-gradient-neon rounded-full hover:scale-105 transition-all duration-300 animate-glow relative overflow-hidden group"
              data-testid="discover-rakib-button"
            >
              <motion.div
                animate={isGenerating ? { rotate: 360 } : {}}
                transition={{ duration: 1, repeat: isGenerating ? Infinity : 0, ease: "linear" }}
                className="mr-3"
              >
                <Shuffle size={24} />
              </motion.div>
              {isGenerating ? "Generating..." : "Discover Rakib"}
              
              {/* Sparkle effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full"
                    style={{
                      left: `${20 + i * 12}%`,
                      top: `${30 + (i % 2) * 40}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
                  />
                ))}
              </motion.div>
            </Button>
          </motion.div>

          {/* Fact Display */}
          <AnimatePresence mode="wait">
            {currentFact && (
              <motion.div
                key={currentFact.id}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -50 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                className="glass-effect rounded-2xl neon-border p-8 relative overflow-hidden"
                data-testid={`fact-card-${currentFact.id}`}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-neon opacity-5"
                  animate={{ 
                    background: [
                      "linear-gradient(135deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))",
                      "linear-gradient(225deg, hsl(var(--accent) / 0.05), hsl(var(--primary) / 0.05))",
                      "linear-gradient(135deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))"
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Category and icon */}
                  <div className="flex items-center justify-center mb-6">
                    <motion.div 
                      className="flex items-center space-x-3"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="text-4xl">{currentFact.emoji}</div>
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        <currentFact.icon className={`text-3xl ${currentFact.color}`} />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Fact text */}
                  <motion.p 
                    className="text-xl md:text-2xl font-medium text-foreground/90 mb-6 leading-relaxed"
                    animate={{ 
                      textShadow: [
                        "0 0 0px transparent",
                        "0 0 10px hsl(var(--primary) / 0.3)",
                        "0 0 0px transparent"
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {currentFact.text}
                  </motion.p>

                  {/* Category badge */}
                  <motion.span 
                    className={`inline-block px-4 py-2 rounded-full text-sm font-semibold bg-gradient-neon`}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {currentFact.category}
                  </motion.span>
                </div>

                {/* Floating particles around fact */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-gradient-neon rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 0.8, 0],
                        y: [0, -20, -40],
                      }}
                      transition={{
                        duration: 2,
                        delay: i * 0.3,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Fact categories preview */}
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold gradient-text mb-8">Fact Categories</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {Array.from(new Set(facts.map(f => f.category))).map((category, index) => (
                <motion.span
                  key={category}
                  className="px-4 py-2 glass-effect rounded-full text-sm neon-border hover:neon-glow transition-all cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`category-${category.toLowerCase()}`}
                >
                  {category}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}