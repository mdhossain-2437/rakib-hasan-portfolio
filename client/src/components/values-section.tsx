import { motion } from "framer-motion";
import { Shield, Eye, Users, Zap, Heart, Target, Lightbulb, Globe } from "lucide-react";

const values = [
  {
    id: 1,
    title: "Honesty",
    titleBn: "সততা",
    icon: Shield,
    color: "from-blue-500 to-cyan-500",
    description: "Truth and transparency in all my actions",
    quote: "Integrity is the foundation of trust",
    pillarHeight: "h-32"
  },
  {
    id: 2,
    title: "Curiosity", 
    titleBn: "কৌতূহল",
    icon: Eye,
    color: "from-purple-500 to-pink-500",
    description: "Never stop asking questions and seeking knowledge",
    quote: "Questions are more important than answers",
    pillarHeight: "h-36"
  },
  {
    id: 3,
    title: "Teamwork",
    titleBn: "দলগত কাজ", 
    icon: Users,
    color: "from-green-500 to-teal-500",
    description: "Together we achieve more than alone",
    quote: "Collaboration over competition",
    pillarHeight: "h-40"
  },
  {
    id: 4,
    title: "Excellence",
    titleBn: "উৎকর্ষতা",
    icon: Zap,
    color: "from-orange-500 to-red-500", 
    description: "Pursuing the highest standards in everything",
    quote: "Excellence is a habit, not an act",
    pillarHeight: "h-28"
  },
  {
    id: 5,
    title: "Compassion",
    titleBn: "করুণা",
    icon: Heart,
    color: "from-pink-500 to-rose-500",
    description: "Leading with empathy and kindness",
    quote: "Success means lifting others up",
    pillarHeight: "h-34"
  },
  {
    id: 6,
    title: "Innovation",
    titleBn: "উদ্ভাবন",
    icon: Lightbulb,
    color: "from-yellow-500 to-amber-500",
    description: "Creating solutions for tomorrow's challenges",
    quote: "Innovation distinguishes leaders from followers",
    pillarHeight: "h-38"
  }
];

export default function ValuesSection() {
  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="values-title"
        >
          What I Stand For
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16 bengali-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          মূল্যবোধ যা আমাকে এগিয়ে নিয়ে যায় • Values that drive me forward
        </motion.p>

        {/* Temple-like pillars */}
        <div className="relative">
          {/* Base platform */}
          <motion.div 
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-8 bg-gradient-to-r from-transparent via-border to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            viewport={{ once: true }}
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 justify-center">
            {values.map((value, index) => (
              <motion.div
                key={value.id}
                className="relative flex flex-col items-center group cursor-pointer"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                data-testid={`value-pillar-${value.id}`}
              >
                {/* Pillar */}
                <motion.div 
                  className={`w-16 ${value.pillarHeight} bg-gradient-to-t ${value.color} rounded-t-lg relative group-hover:shadow-2xl transition-all duration-500 overflow-hidden`}
                  whileHover={{ 
                    scaleY: 1.1,
                    boxShadow: "0 0 40px hsl(var(--primary) / 0.6)"
                  }}
                >
                  {/* Pillar glow effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-white/10 to-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{ 
                      background: [
                        "linear-gradient(to top, rgba(255,255,255,0.1), rgba(255,255,255,0.3))",
                        "linear-gradient(to top, rgba(255,255,255,0.3), rgba(255,255,255,0.1))",
                        "linear-gradient(to top, rgba(255,255,255,0.1), rgba(255,255,255,0.3))"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  
                  {/* Aura effect */}
                  <motion.div
                    className="absolute -inset-2 bg-gradient-neon opacity-0 group-hover:opacity-30 blur-lg rounded-lg"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      opacity: [0, 0.3, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  />
                </motion.div>

                {/* Pillar top with icon */}
                <motion.div 
                  className={`w-20 h-20 bg-gradient-to-br ${value.color} rounded-full flex items-center justify-center -mt-4 z-10 glass-effect neon-border group-hover:scale-110 transition-all duration-300`}
                  animate={{ 
                    y: [0, -5, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    delay: index * 0.5,
                    ease: "easeInOut"
                  }}
                >
                  <value.icon className="text-white text-2xl" />
                </motion.div>

                {/* Value label */}
                <motion.div 
                  className="text-center mt-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-bold gradient-text text-lg mb-1">{value.title}</h3>
                  <p className="text-sm text-accent bengali-text">{value.titleBn}</p>
                </motion.div>

                {/* Expanded description on hover */}
                <motion.div
                  className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 w-64 glass-effect p-4 rounded-xl neon-border opacity-0 group-hover:opacity-100 transition-all duration-300 z-20"
                  initial={{ y: 20, scale: 0.9 }}
                  whileInView={{ y: 0, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className="text-sm text-muted-foreground mb-2">{value.description}</p>
                  <blockquote className="text-xs italic text-accent border-l-2 border-accent pl-2">
                    "{value.quote}"
                  </blockquote>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sacred geometry background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
          <motion.svg 
            viewBox="0 0 400 400" 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <motion.circle
              cx="200"
              cy="200"
              r="150"
              stroke="hsl(var(--primary))"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 3, delay: 1 }}
              viewport={{ once: true }}
            />
            <motion.polygon
              points="200,80 320,200 200,320 80,200"
              stroke="hsl(var(--accent))"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 3, delay: 1.5 }}
              viewport={{ once: true }}
            />
          </motion.svg>
        </div>

        {/* Values statistics */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect p-6 rounded-xl neon-border inline-block">
            <h3 className="text-lg font-bold gradient-text mb-4">Values in Action</h3>
            <div className="grid grid-cols-3 gap-6 text-sm">
              <div>
                <motion.div 
                  className="text-xl font-bold text-primary"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  100%
                </motion.div>
                <p className="text-muted-foreground">Integrity</p>
              </div>
              <div>
                <motion.div 
                  className="text-xl font-bold text-accent"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  24/7
                </motion.div>
                <p className="text-muted-foreground">Learning</p>
              </div>
              <div>
                <motion.div 
                  className="text-xl font-bold text-primary"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  ∞
                </motion.div>
                <p className="text-muted-foreground">Impact</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}