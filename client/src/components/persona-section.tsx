import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { GraduationCap, Code, Mic, BookOpen, Trophy, Users, Lightbulb, Target, Coffee, Calculator } from "lucide-react";

const personas = [
  {
    id: "student",
    title: "The Student",
    titleBn: "ছাত্র",
    emoji: "🎓",
    icon: GraduationCap,
    color: "from-blue-500 to-purple-600",
    shortDesc: "Academic Excellence Seeker",
    story: "Every morning, I wake up with a burning curiosity to learn something new. From solving complex mathematical equations to understanding the mysteries of physics, I believe knowledge is the key to unlocking infinite possibilities.",
    facts: [
      { icon: Trophy, text: "Golden GPA 5.00 in both SSC & HSC" },
      { icon: BookOpen, text: "Read 50+ books this year" },
      { icon: Calculator, text: "Solved 1000+ math problems" },
      { icon: Target, text: "Perfect attendance for 3 years" }
    ],
    funFact: "I can solve a Rubik's cube while reciting the periodic table!"
  },
  {
    id: "tech",
    title: "The Tech Explorer",
    titleBn: "প্রযুক্তি অনুসন্ধানকারী",
    emoji: "🧑‍💻",
    icon: Code,
    color: "from-green-500 to-teal-600",
    shortDesc: "Digital Innovation Enthusiast",
    story: "Technology isn't just a tool for me—it's a language of the future. From building my first 'Hello World' program to creating full-stack applications, I'm constantly exploring how code can solve real-world problems.",
    facts: [
      { icon: Code, text: "Built 15+ coding projects" },
      { icon: Lightbulb, text: "Contributed to 5 open-source projects" },
      { icon: Coffee, text: "600+ hours of coding logged" },
      { icon: Target, text: "Mastered 8 programming languages" }
    ],
    funFact: "My first program was a simple calculator that I built to help with homework!"
  },
  {
    id: "leader",
    title: "The Speaker & Leader",
    titleBn: "বক্তা ও নেতা",
    emoji: "🗣",
    icon: Mic,
    color: "from-pink-500 to-red-600",
    shortDesc: "Inspiring Voice & Mentor",
    story: "Words have power, and I've learned to wield them responsibly. From winning debate championships to leading student initiatives, I believe in using my voice to inspire positive change in my community.",
    facts: [
      { icon: Mic, text: "Won 12+ debate competitions" },
      { icon: Users, text: "Led 8 student organizations" },
      { icon: Trophy, text: "Inter-college speaking champion" },
      { icon: Lightbulb, text: "Mentored 50+ junior students" }
    ],
    funFact: "I once gave a speech that made my physics teacher cry happy tears!"
  }
];

export default function PersonaSection() {
  const [expandedPersona, setExpandedPersona] = useState<string | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-4 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="persona-title"
        >
          Who Am I Really?
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Click each persona to discover the different facets of my personality
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {personas.map((persona, index) => (
            <motion.div
              key={persona.id}
              className={`relative cursor-pointer transition-all duration-500 ${
                expandedPersona === persona.id ? 'md:col-span-3' : ''
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              layout
            >
              <motion.div
                className="glass-effect rounded-xl neon-border overflow-hidden group"
                whileHover={{ scale: expandedPersona ? 1 : 1.05, y: expandedPersona ? 0 : -10 }}
                onClick={() => setExpandedPersona(expandedPersona === persona.id ? null : persona.id)}
                layout
                data-testid={`persona-card-${persona.id}`}
              >
                {/* Animated background gradient */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${persona.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  animate={{ 
                    background: [
                      `linear-gradient(135deg, ${persona.color.split(' ')[1]} 0%, ${persona.color.split(' ')[3]} 100%)`,
                      `linear-gradient(225deg, ${persona.color.split(' ')[3]} 0%, ${persona.color.split(' ')[1]} 100%)`,
                      `linear-gradient(135deg, ${persona.color.split(' ')[1]} 0%, ${persona.color.split(' ')[3]} 100%)`
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                <div className="relative z-10 p-8">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <motion.div 
                      className="text-6xl mb-4"
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {persona.emoji}
                    </motion.div>
                    
                    <motion.div
                      animate={{ rotateY: [0, 360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="mb-4"
                    >
                      <persona.icon className={`text-4xl bg-gradient-to-r ${persona.color} bg-clip-text text-transparent mx-auto`} />
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold gradient-text mb-2">{persona.title}</h3>
                    <p className="text-sm text-accent bengali-text">{persona.titleBn}</p>
                    <p className="text-muted-foreground mt-2">{persona.shortDesc}</p>
                  </div>

                  {/* Expandable Content */}
                  <AnimatePresence>
                    {expandedPersona === persona.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5 }}
                        className="border-t border-border/50 pt-6"
                      >
                        <div className={`grid ${expandedPersona === persona.id ? 'md:grid-cols-2' : ''} gap-6`}>
                          <div>
                            <h4 className="text-lg font-semibold mb-3 text-accent">My Story</h4>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                              {persona.story}
                            </p>
                            
                            <div className="glass-effect p-4 rounded-lg neon-border">
                              <h5 className="font-semibold mb-2 text-primary">Fun Fact:</h5>
                              <p className="text-sm text-muted-foreground italic">
                                {persona.funFact}
                              </p>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="text-lg font-semibold mb-4 text-accent">Key Achievements</h4>
                            <div className="space-y-3">
                              {persona.facts.map((fact, factIndex) => (
                                <motion.div
                                  key={factIndex}
                                  className="flex items-center space-x-3 p-3 glass-effect rounded-lg hover:neon-glow transition-all"
                                  initial={{ opacity: 0, x: 20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: factIndex * 0.1 }}
                                  whileHover={{ x: 5 }}
                                  data-testid={`persona-fact-${persona.id}-${factIndex}`}
                                >
                                  <fact.icon className="text-accent" size={20} />
                                  <span className="text-sm">{fact.text}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Floating emoji particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['🎓', '💻', '🎤', '📚', '🏆', '💡'].map((emoji, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 6 + i,
                delay: i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {emoji}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}