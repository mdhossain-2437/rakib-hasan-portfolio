import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  BookOpen, 
  Coffee, 
  Code, 
  Trophy, 
  Users, 
  Clock, 
  Target, 
  Zap,
  Heart,
  Globe,
  Mic,
  Star
} from "lucide-react";

const dataPoints = [
  {
    id: 1,
    icon: BookOpen,
    label: "Books Read This Year",
    value: 42,
    unit: "",
    color: "text-blue-400",
    bgColor: "from-blue-500/10 to-cyan-500/10",
    description: "From classics to modern tech"
  },
  {
    id: 2,
    icon: Coffee,
    label: "Cups of Tea While Studying",
    value: 250,
    unit: "+",
    color: "text-amber-400",
    bgColor: "from-amber-500/10 to-orange-500/10",
    description: "Fuel for late-night sessions"
  },
  {
    id: 3,
    icon: Code,
    label: "Coding Hours Logged",
    value: 600,
    unit: "+",
    color: "text-green-400",
    bgColor: "from-green-500/10 to-emerald-500/10",
    description: "Building the future, one line at a time"
  },
  {
    id: 4,
    icon: Trophy,
    label: "Competitions Won",
    value: 18,
    unit: "",
    color: "text-yellow-400",
    bgColor: "from-yellow-500/10 to-amber-500/10",
    description: "From debates to science fairs"
  },
  {
    id: 5,
    icon: Users,
    label: "Students Mentored",
    value: 85,
    unit: "+",
    color: "text-purple-400",
    bgColor: "from-purple-500/10 to-pink-500/10",
    description: "Sharing knowledge, building community"
  },
  {
    id: 6,
    icon: Clock,
    label: "Study Hours Per Week",
    value: 45,
    unit: "",
    color: "text-red-400",
    bgColor: "from-red-500/10 to-rose-500/10",
    description: "Consistency is key to success"
  },
  {
    id: 7,
    icon: Target,
    label: "Goals Achieved This Year",
    value: 12,
    unit: "/15",
    color: "text-indigo-400",
    bgColor: "from-indigo-500/10 to-purple-500/10",
    description: "80% success rate in personal goals"
  },
  {
    id: 8,
    icon: Zap,
    label: "Ideas Generated",
    value: 127,
    unit: "",
    color: "text-cyan-400",
    bgColor: "from-cyan-500/10 to-teal-500/10",
    description: "Innovation never stops"
  },
  {
    id: 9,
    icon: Heart,
    label: "Community Service Hours",
    value: 156,
    unit: "",
    color: "text-pink-400",
    bgColor: "from-pink-500/10 to-rose-500/10",
    description: "Giving back to society"
  },
  {
    id: 10,
    icon: Globe,
    label: "Countries I Want to Visit",
    value: 23,
    unit: "",
    color: "text-emerald-400",
    bgColor: "from-emerald-500/10 to-teal-500/10",
    description: "World explorer at heart"
  },
  {
    id: 11,
    icon: Mic,
    label: "Public Speeches Delivered",
    value: 34,
    unit: "",
    color: "text-orange-400",
    bgColor: "from-orange-500/10 to-red-500/10",
    description: "Voice for positive change"
  },
  {
    id: 12,
    icon: Star,
    label: "Perfect Scores Achieved",
    value: 28,
    unit: "",
    color: "text-violet-400",
    bgColor: "from-violet-500/10 to-purple-500/10",
    description: "Excellence in every endeavor"
  }
];

export default function DataWall() {
  const [animatedValues, setAnimatedValues] = useState<Record<number, number>>({});

  useEffect(() => {
    const animateCounters = () => {
      dataPoints.forEach((point) => {
        let current = 0;
        const increment = point.value / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= point.value) {
            current = point.value;
            clearInterval(timer);
          }
          setAnimatedValues(prev => ({ ...prev, [point.id]: Math.floor(current) }));
        }, 30);
      });
    };

    // Start animation after component mounts
    const timeout = setTimeout(animateCounters, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="data-wall-title"
        >
          Data Wall
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Fun visualized facts about my journey in numbers
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {dataPoints.map((point, index) => (
            <motion.div
              key={point.id}
              className={`glass-effect rounded-xl p-6 neon-border text-center group cursor-pointer bg-gradient-to-br ${point.bgColor}`}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                y: -5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
              data-testid={`data-card-${point.id}`}
            >
              {/* Animated icon */}
              <motion.div
                animate={{ 
                  y: [0, -5, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3, 
                  delay: index * 0.2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="mb-4"
              >
                <point.icon className={`text-4xl ${point.color} mx-auto`} />
              </motion.div>

              {/* Animated counter */}
              <motion.div 
                className="text-3xl md:text-4xl font-bold gradient-text mb-2"
                animate={{ 
                  scale: [1, 1.05, 1],
                  textShadow: [
                    "0 0 10px rgba(0,0,0,0)",
                    "0 0 20px hsl(var(--primary) / 0.5)",
                    "0 0 10px rgba(0,0,0,0)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                data-testid={`counter-${point.id}`}
              >
                {animatedValues[point.id] || 0}{point.unit}
              </motion.div>

              <h3 className="font-semibold text-sm mb-2 text-foreground/90">
                {point.label}
              </h3>
              
              <motion.p 
                className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ y: 10 }}
                whileInView={{ y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                viewport={{ once: true }}
              >
                {point.description}
              </motion.p>

              {/* Sparkle effect on hover */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-gradient-neon rounded-full"
                    style={{
                      left: `${20 + i * 20}%`,
                      top: `${20 + i * 15}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1,
                      delay: i * 0.2,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Live update indicator */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 glass-effect px-4 py-2 rounded-full neon-border">
            <motion.div 
              className="w-2 h-2 bg-green-500 rounded-full"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-xs text-muted-foreground">Live updates • Last updated: Just now</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}