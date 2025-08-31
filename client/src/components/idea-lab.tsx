import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Lightbulb, Zap, Rocket, Code, Globe, Users, BookOpen, Heart, Star, Target, Cpu, Smartphone } from "lucide-react";

const ideas = [
  {
    id: 1,
    title: "AI Study Buddy",
    description: "An AI-powered study companion for Bangladeshi students that adapts to local curriculum",
    icon: Cpu,
    status: "brainstorming",
    complexity: "High",
    impact: "Education",
    color: "from-blue-500 to-cyan-500",
    tags: ["AI", "Education", "Bangladesh"]
  },
  {
    id: 2,
    title: "Rural Internet Bridge",
    description: "Low-cost satellite internet solution for remote villages in Bangladesh",
    icon: Globe,
    status: "researching",
    complexity: "Very High",
    impact: "Social",
    color: "from-green-500 to-emerald-500",
    tags: ["Internet", "Rural", "Innovation"]
  },
  {
    id: 3,
    title: "Debate Training App",
    description: "Mobile app that helps students practice debate skills with AI-powered feedback",
    icon: Smartphone,
    status: "prototyping",
    complexity: "Medium",
    impact: "Education",
    color: "from-purple-500 to-pink-500",
    tags: ["Mobile", "Debate", "AI"]
  },
  {
    id: 4,
    title: "EcoTrack Bangladesh",
    description: "Platform to track and gamify environmental conservation efforts across Bangladesh",
    icon: Heart,
    status: "planning",
    complexity: "Medium",
    impact: "Environment",
    color: "from-emerald-500 to-teal-500",
    tags: ["Environment", "Gamification", "Community"]
  },
  {
    id: 5,
    title: "MicroFinance Blockchain",
    description: "Blockchain-based microfinance system inspired by Professor Yunus's work",
    icon: Target,
    status: "researching",
    complexity: "Very High",
    impact: "Finance",
    color: "from-yellow-500 to-orange-500",
    tags: ["Blockchain", "Finance", "Social Impact"]
  },
  {
    id: 6,
    title: "Student Mentorship Network",
    description: "Platform connecting senior students with juniors across Bangladeshi universities",
    icon: Users,
    status: "developing",
    complexity: "Low",
    impact: "Education",
    color: "from-pink-500 to-rose-500",
    tags: ["Mentorship", "Network", "Students"]
  },
  {
    id: 7,
    title: "Code for Good",
    description: "Organizing hackathons where students solve real problems facing Bangladesh",
    icon: Code,
    status: "active",
    complexity: "Medium",
    impact: "Community",
    color: "from-indigo-500 to-purple-500",
    tags: ["Hackathon", "Social Good", "Programming"]
  },
  {
    id: 8,
    title: "Digital Heritage Archive",
    description: "Preserving Bangladesh's cultural heritage through digital storytelling",
    icon: BookOpen,
    status: "brainstorming",
    complexity: "High",
    impact: "Culture",
    color: "from-red-500 to-pink-500",
    tags: ["Heritage", "Digital", "Culture"]
  }
];

export default function IdeaLab() {
  const [selectedIdea, setSelectedIdea] = useState<number | null>(null);
  const [litBulbs, setLitBulbs] = useState<Set<number>>(new Set());

  const lightUpBulb = (ideaId: number) => {
    setLitBulbs(prev => new Set([...Array.from(prev), ideaId]));
    setSelectedIdea(selectedIdea === ideaId ? null : ideaId);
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
          data-testid="idea-lab-title"
        >
          Idea Lab
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          💡 Click the lightbulbs to illuminate my innovative ideas
        </motion.p>

        {/* Laboratory Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {ideas.map((idea, index) => (
            <motion.div
              key={idea.id}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-testid={`idea-bulb-${idea.id}`}
            >
              {/* Light bulb */}
              <motion.div
                className={`
                  w-24 h-32 mx-auto rounded-full relative flex items-center justify-center cursor-pointer
                  ${litBulbs.has(idea.id) 
                    ? `bg-gradient-to-br ${idea.color} shadow-2xl` 
                    : 'bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700'
                  }
                `}
                whileHover={{ 
                  scale: 1.1,
                  y: -5,
                  boxShadow: litBulbs.has(idea.id) 
                    ? "0 0 50px hsl(var(--primary) / 0.8)" 
                    : "0 0 30px hsl(var(--primary) / 0.3)"
                }}
                onClick={() => lightUpBulb(idea.id)}
                animate={litBulbs.has(idea.id) ? {
                  boxShadow: [
                    "0 0 20px hsl(var(--primary) / 0.5)",
                    "0 0 40px hsl(var(--accent) / 0.8)",
                    "0 0 20px hsl(var(--primary) / 0.5)"
                  ]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {/* Bulb filament */}
                <motion.div
                  animate={litBulbs.has(idea.id) ? {
                    opacity: [0.8, 1, 0.8],
                    scale: [1, 1.1, 1]
                  } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <idea.icon 
                    className={`text-3xl ${
                      litBulbs.has(idea.id) ? 'text-white' : 'text-gray-400'
                    }`} 
                  />
                </motion.div>

                {/* Electric sparks when lit */}
                {litBulbs.has(idea.id) && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-300 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 0.5,
                          delay: i * 0.1,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}
                      />
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Base */}
              <motion.div 
                className="w-16 h-8 mx-auto bg-gradient-to-b from-gray-600 to-gray-800 rounded-b-lg mt-2"
                animate={litBulbs.has(idea.id) ? {
                  boxShadow: [
                    "0 5px 15px rgba(0,0,0,0.3)",
                    "0 5px 25px hsl(var(--primary) / 0.4)",
                    "0 5px 15px rgba(0,0,0,0.3)"
                  ]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Idea title */}
              <motion.h3 
                className={`text-center mt-4 font-semibold ${
                  litBulbs.has(idea.id) ? 'gradient-text' : 'text-muted-foreground'
                }`}
                animate={litBulbs.has(idea.id) ? {
                  textShadow: [
                    "0 0 0px transparent",
                    "0 0 10px hsl(var(--accent) / 0.5)",
                    "0 0 0px transparent"
                  ]
                } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {idea.title}
              </motion.h3>

              {/* Status indicator */}
              <div className="text-center mt-2">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  idea.status === 'active' ? 'bg-green-500/20 text-green-400' :
                  idea.status === 'developing' ? 'bg-blue-500/20 text-blue-400' :
                  idea.status === 'prototyping' ? 'bg-purple-500/20 text-purple-400' :
                  idea.status === 'researching' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {idea.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed idea view */}
        <AnimatePresence mode="wait">
          {selectedIdea && (
            <motion.div
              key={selectedIdea}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -30 }}
              transition={{ duration: 0.5 }}
              className="glass-effect rounded-2xl neon-border p-8"
              data-testid={`idea-detail-${selectedIdea}`}
            >
              {(() => {
                const idea = ideas.find(i => i.id === selectedIdea);
                if (!idea) return null;

                return (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <motion.h3 
                        className={`text-3xl font-bold mb-4 bg-gradient-to-r ${idea.color} bg-clip-text text-transparent`}
                        animate={{ 
                          textShadow: [
                            "0 0 20px rgba(0,0,0,0)",
                            "0 0 30px hsl(var(--primary) / 0.5)",
                            "0 0 20px rgba(0,0,0,0)"
                          ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        {idea.title}
                      </motion.h3>
                      
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {idea.description}
                      </p>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-accent">Status:</span>
                          <span className="text-sm font-medium capitalize">{idea.status}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-accent">Complexity:</span>
                          <span className="text-sm font-medium">{idea.complexity}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-accent">Impact Area:</span>
                          <span className="text-sm font-medium">{idea.impact}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-accent mb-4">Tags & Technologies</h4>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {idea.tags.map((tag) => (
                          <motion.span 
                            key={tag}
                            className="px-3 py-1 glass-effect rounded-full text-xs neon-border"
                            whileHover={{ scale: 1.05 }}
                          >
                            #{tag}
                          </motion.span>
                        ))}
                      </div>

                      {/* Innovation meter */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-accent">Innovation Score</h4>
                        {[
                          { label: "Originality", value: 85 },
                          { label: "Feasibility", value: 70 },
                          { label: "Impact", value: 95 },
                          { label: "Technical Challenge", value: 80 }
                        ].map((metric, metricIndex) => (
                          <div key={metric.label} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>{metric.label}</span>
                              <span className="text-accent">{metric.value}%</span>
                            </div>
                            <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden">
                              <motion.div 
                                className="h-full bg-gradient-neon"
                                initial={{ width: 0 }}
                                animate={{ width: `${metric.value}%` }}
                                transition={{ duration: 1, delay: metricIndex * 0.2 }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lab statistics */}
        <motion.div 
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          {[
            { label: "Ideas Generated", value: ideas.length, icon: Lightbulb },
            { label: "Active Projects", value: ideas.filter(i => i.status === 'active').length, icon: Rocket },
            { label: "Research Phase", value: ideas.filter(i => i.status === 'researching').length, icon: BookOpen },
            { label: "High Impact", value: ideas.filter(i => i.impact === 'Social').length, icon: Star }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center glass-effect p-4 rounded-lg neon-border"
              whileHover={{ scale: 1.05, y: -5 }}
              data-testid={`lab-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              >
                <stat.icon className="mx-auto text-2xl text-accent mb-2" />
              </motion.div>
              <motion.div 
                className="text-2xl font-bold gradient-text"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {stat.value}
              </motion.div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating idea particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['💡', '⚡', '🚀', '🧠', '✨', '🔬'].map((emoji, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 6 + i,
                delay: i * 0.8,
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