import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Mic,
  Users,
  Trophy,
  Target,
  Clock,
  Star,
  Volume2,
  Award,
  Crown,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const debates = [
  {
    id: 1,
    topic: "AI will replace human creativity",
    position: "Opposition",
    result: "Won",
    date: "March 2025",
    opponent: "Dhaka University Team",
    score: "85/100",
    highlights: [
      "Strong rebuttals",
      "Evidence-based arguments",
      "Emotional connection",
    ],
    audience: 250,
  },
  {
    id: 2,
    topic: "Social media does more harm than good",
    position: "Proposition",
    result: "Won",
    date: "January 2025",
    opponent: "BUET Debate Society",
    score: "92/100",
    highlights: [
      "Perfect opening statement",
      "Data-driven approach",
      "Crowd favorite",
    ],
    audience: 180,
  },
  {
    id: 3,
    topic: "Climate change is the greatest threat of our time",
    position: "Proposition",
    result: "Won",
    date: "November 2023",
    opponent: "International School Team",
    score: "88/100",
    highlights: [
      "Passionate delivery",
      "Scientific evidence",
      "Call to action",
    ],
    audience: 320,
  },
];

const skills = [
  { name: "Argumentation", level: 95, color: "text-blue-400" },
  { name: "Public Speaking", level: 92, color: "text-purple-400" },
  { name: "Research", level: 88, color: "text-green-400" },
  { name: "Quick Thinking", level: 90, color: "text-yellow-400" },
  { name: "Persuasion", level: 87, color: "text-pink-400" },
  { name: "Stage Presence", level: 94, color: "text-cyan-400" },
];

export default function DebateArena() {
  const [selectedDebate, setSelectedDebate] = useState<number | null>(null);
  const [isPresenting, setIsPresenting] = useState(false);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="debate-arena-title"
        >
          Debate Arena
        </motion.h2>

        <motion.p
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Where words become weapons and logic reigns supreme
        </motion.p>

        <div className="max-w-6xl mx-auto">
          {/* Virtual stage */}
          <motion.div
            className="relative glass-effect rounded-2xl neon-border p-8 mb-12 overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {/* Stage spotlight */}
            <motion.div
              className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-gradient-radial from-yellow-400/30 to-transparent rounded-full blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Stage */}
            <div className="relative z-10 text-center">
              <motion.div
                className="inline-block mb-8"
                animate={
                  isPresenting
                    ? {
                        scale: [1, 1.05, 1],
                        y: [0, -5, 0],
                      }
                    : {}
                }
                transition={{ duration: 1, repeat: Infinity }}
              >
                <div className="w-24 h-24 bg-gradient-neon rounded-full flex items-center justify-center mb-4 mx-auto">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Mic className="text-white text-3xl" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold gradient-text">
                  Rakib on Stage
                </h3>
              </motion.div>

              <Button
                onClick={() => setIsPresenting(!isPresenting)}
                className="bg-gradient-neon px-8 py-3 rounded-full hover:scale-105 transition-all"
                data-testid="start-presentation-button"
              >
                {isPresenting ? "End Presentation" : "Start Presentation"}
              </Button>

              {/* Audience */}
              <div className="mt-8 flex justify-center space-x-4">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center"
                    animate={
                      isPresenting
                        ? {
                            scale: [1, 1.1, 1],
                            y: [0, -2, 0],
                          }
                        : {}
                    }
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  >
                    <Users className="text-white text-xs" />
                  </motion.div>
                ))}
              </div>

              {isPresenting && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4"
                >
                  <motion.p
                    className="text-lg italic gradient-text"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    "The future belongs to those who believe in the beauty of
                    their dreams!"
                  </motion.p>

                  {/* Applause meter */}
                  <div className="mt-4 flex justify-center">
                    <div className="flex space-x-1">
                      {[...Array(10)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-8 bg-gradient-neon rounded-t-sm"
                          animate={{
                            height: [8, Math.random() * 32 + 16, 8],
                          }}
                          transition={{
                            duration: 0.5,
                            repeat: Infinity,
                            delay: i * 0.1,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Debate history */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold gradient-text mb-6">
                Championship History
              </h3>
              <div className="space-y-4">
                {debates.map((debate, index) => (
                  <motion.div
                    key={debate.id}
                    className="glass-effect rounded-lg neon-border p-4 cursor-pointer group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5, scale: 1.02 }}
                    onClick={() =>
                      setSelectedDebate(
                        selectedDebate === debate.id ? null : debate.id
                      )
                    }
                    data-testid={`debate-card-${debate.id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-2">{debate.topic}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{debate.position}</span>
                          <span>•</span>
                          <span>{debate.date}</span>
                          <span>•</span>
                          <span className="flex items-center">
                            <Users size={12} className="mr-1" />
                            {debate.audience}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <motion.div
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            debate.result === "Won"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                          animate={
                            debate.result === "Won"
                              ? {
                                  boxShadow: [
                                    "0 0 10px rgba(34, 197, 94, 0.3)",
                                    "0 0 20px rgba(34, 197, 94, 0.5)",
                                    "0 0 10px rgba(34, 197, 94, 0.3)",
                                  ],
                                }
                              : {}
                          }
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {debate.result}
                        </motion.div>
                        <p className="text-xs text-accent mt-1">
                          {debate.score}
                        </p>
                      </div>
                    </div>

                    {/* Expanded details */}
                    <AnimatePresence>
                      {selectedDebate === debate.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-border/50"
                        >
                          <p className="text-sm text-muted-foreground mb-3">
                            vs {debate.opponent}
                          </p>
                          <div>
                            <h5 className="font-semibold text-accent mb-2">
                              Performance Highlights:
                            </h5>
                            <ul className="space-y-1">
                              {debate.highlights.map((highlight, hIndex) => (
                                <motion.li
                                  key={hIndex}
                                  className="text-sm text-muted-foreground flex items-center"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: hIndex * 0.1 }}
                                >
                                  <Star
                                    size={12}
                                    className="mr-2 text-yellow-400"
                                  />
                                  {highlight}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Skills radar */}
            <div>
              <h3 className="text-2xl font-bold gradient-text mb-6">
                Debate Skills
              </h3>
              <motion.div
                className="glass-effect rounded-lg neon-border p-6"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      className="space-y-2"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                        <motion.span
                          className={`text-sm font-bold ${skill.color}`}
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.3,
                          }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-neon"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{
                            duration: 1.5,
                            delay: 1.2 + index * 0.1,
                          }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Championship trophies */}
              <motion.div
                className="mt-8 grid grid-cols-2 gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.5 }}
                viewport={{ once: true }}
              >
                {[
                  { icon: Crown, label: "Championships", value: "12" },
                  { icon: Award, label: "Best Speaker", value: "8" },
                  { icon: Target, label: "Win Rate", value: "89%" },
                  { icon: Zap, label: "Perfect Scores", value: "5" },
                ].map((achievement, index) => (
                  <motion.div
                    key={achievement.label}
                    className="text-center glass-effect p-4 rounded-lg neon-border"
                    whileHover={{ scale: 1.05, y: -5 }}
                    data-testid={`debate-achievement-${achievement.label
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    <motion.div
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                    >
                      <achievement.icon className="mx-auto text-xl text-accent mb-2" />
                    </motion.div>
                    <motion.div
                      className="text-lg font-bold gradient-text"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.3,
                      }}
                    >
                      {achievement.value}
                    </motion.div>
                    <p className="text-xs text-muted-foreground">
                      {achievement.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Floating debate-related icons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { icon: "🎤", x: 10, y: 20 },
            { icon: "🏆", x: 85, y: 15 },
            { icon: "⚡", x: 15, y: 70 },
            { icon: "🧠", x: 90, y: 80 },
            { icon: "💡", x: 50, y: 10 },
            { icon: "🎯", x: 80, y: 50 },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl opacity-20"
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 6 + i,
                delay: i * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {item.icon}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
