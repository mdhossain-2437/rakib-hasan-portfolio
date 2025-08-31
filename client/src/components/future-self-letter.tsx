import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Mail,
  Heart,
  Star,
  Target,
  Globe,
  Lightbulb,
  Trophy,
  Clock,
} from "lucide-react";

export default function FutureSelfLetter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const letterOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0, 1, 1, 0]
  );
  const letterY = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [100, 0, 0, -100]
  );
  const sealRotation = useTransform(scrollYProgress, [0, 1], [0, 720]);

  return (
    <section ref={containerRef} className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="future-letter-title"
        >
          Letter to Future Me
        </motion.h2>

        <motion.p
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          A message from today's Rakib to tomorrow's version
        </motion.p>

        <div className="max-w-4xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            style={{ opacity: letterOpacity, y: letterY }}
          >
            {/* Letter content */}
            <div className="glass-effect rounded-xl neon-border p-8 relative overflow-hidden">
              {/* Envelope design */}
              <motion.div
                className="absolute top-0 left-0 w-full h-16 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-b-2 border-amber-500/50"
                animate={{
                  background: [
                    "linear-gradient(to right, rgba(245, 158, 11, 0.2), rgba(249, 115, 22, 0.2))",
                    "linear-gradient(to right, rgba(249, 115, 22, 0.2), rgba(245, 158, 11, 0.2))",
                    "linear-gradient(to right, rgba(245, 158, 11, 0.2), rgba(249, 115, 22, 0.2))",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative z-10 pt-8">
                {/* Letter header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Mail className="text-2xl text-accent" />
                    </motion.div>
                    <div>
                      <p className="font-bold gradient-text">
                        From: Present Rakib
                      </p>
                      <p className="text-sm text-muted-foreground">
                        To: Future Rakib (2030)
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-accent">August 31, 2025</p>
                    <p className="text-xs text-muted-foreground">
                      Written with hope
                    </p>
                  </div>
                </div>

                {/* Letter content */}
                <motion.div
                  className="space-y-6 font-mono text-sm leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                >
                  <motion.p
                    className="text-foreground/90"
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    Dear Future Rakib,
                  </motion.p>

                  <p className="text-muted-foreground">
                    As I write this, I'm in my dorm room in Dhaka, surrounded by
                    textbooks. Have you built that AI startup we dreamed of? Are
                    you contributing to Digital Bangladesh 2041?
                  </p>

                  <div className="glass-effect p-4 rounded-lg neon-border my-6">
                    <h4 className="font-bold text-accent mb-3 flex items-center">
                      <Target className="mr-2" size={16} />
                      Goals I'm Setting:
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <motion.li
                        className="flex items-center space-x-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: 0.5,
                        }}
                      >
                        <Star className="text-yellow-400" size={12} />
                        <span>Build an AI company helping students</span>
                      </motion.li>
                      <motion.li
                        className="flex items-center space-x-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                      >
                        <Globe className="text-blue-400" size={12} />
                        <span>Contribute to Bangladesh's digital future</span>
                      </motion.li>
                    </ul>
                  </div>

                  <p className="text-muted-foreground bengali-text">
                    স্বপ্নগুলো বাস্তবায়ন করতে থাকো। বাংলাদেশের জন্য কিছু করার
                    স্বপ্ন ভুলে যেও না।
                  </p>

                  <motion.p
                    className="text-right font-bold gradient-text"
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  >
                    With hope,
                    <br />
                    Present Rakib ✨
                  </motion.p>
                </motion.div>
              </div>

              {/* Wax seal */}
              <motion.div
                className="absolute bottom-4 right-4"
                style={{ rotate: sealRotation }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center border-4 border-red-400">
                  <Heart className="text-white text-xl" />
                </div>
              </motion.div>
            </div>

            {/* Letter progress */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold gradient-text">
                Progress Tracking
              </h3>

              {[
                { label: "Dreams Written", value: 12, icon: Star },
                { label: "Goals Set", value: 25, icon: Target },
                { label: "Years to Go", value: 6, icon: Clock },
                { label: "Inspiration Level", value: "∞", icon: Lightbulb },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="flex items-center space-x-4 glass-effect p-4 rounded-lg neon-border"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.5 + index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                  data-testid={`letter-stat-${stat.label
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      delay: index * 2,
                    }}
                  >
                    <stat.icon className="text-accent text-xl" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="font-medium">{stat.label}</p>
                    <motion.p
                      className="text-2xl font-bold gradient-text"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                    >
                      {stat.value}
                    </motion.p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
