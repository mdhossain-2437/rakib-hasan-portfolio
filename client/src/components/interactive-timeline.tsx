import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  School,
  GraduationCap,
  University,
  Rocket,
  Trophy,
  Users,
  BookOpen,
  Code,
  Mic,
  Star,
  MapPin,
  Calendar,
  Globe,
} from "lucide-react";

const timelineLevels = [
  {
    id: "school",
    title: "School Days",
    titleBn: "স্কুল জীবন",
    year: "2018-2022",
    level: 1,
    icon: School,
    color: "from-blue-500 to-cyan-500",
    status: "completed",
    description: "SSC Excellence & Leadership",
    achievements: [
      { icon: Trophy, text: "SSC Golden GPA 5.00", year: "2022" },
      { icon: BookOpen, text: "Science Club President", year: "2021-2022" },
      { icon: Star, text: "Best Student Award", year: "2022" },
    ],
    photos: [
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    ],
    story:
      "My school days were a journey of discovery and achievement. Graduating with a Golden GPA in SSC 2022 was just the beginning of my academic pursuits.",
  },
  {
    id: "college",
    title: "College Excellence",
    titleBn: "কলেজ জীবন",
    year: "2022-2024",
    level: 2,
    icon: GraduationCap,
    color: "from-purple-500 to-pink-500",
    status: "completed",
    description: "HSC Achievement & Leadership",
    achievements: [
      { icon: Trophy, text: "HSC Golden GPA 5.00", year: "2024" },
      { icon: Mic, text: "Inter-College Debate Champion", year: "2023" },
      {
        icon: Users,
        text: "Student Council Vice President",
        year: "2023-2024",
      },
    ],
    photos: [
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    ],
    story:
      "College years shaped my academic and leadership skills. Successfully completing HSC in 2024 with exceptional results paved the way for my university journey.",
  },
  {
    id: "university",
    title: "University Journey",
    titleBn: "বিশ্ববিদ্যালয়",
    year: "2025-Present",
    level: 3,
    icon: University,
    color: "from-green-500 to-emerald-500",
    status: "current",
    description: "Computer Science & Engineering",
    achievements: [
      { icon: Code, text: "Freshman Programming Champion", year: "2025" },
      { icon: Trophy, text: "University Debate Team", year: "2025" },
      { icon: BookOpen, text: "Tech Club Member", year: "2025" },
    ],
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    ],
    story:
      "Starting my university journey in 2025 marks a new chapter. The world of computer science and engineering beckons with endless possibilities for innovation and growth.",
  },
  {
    id: "future",
    title: "Future Vision",
    titleBn: "ভবিষ্যৎ স্বপ্ন",
    year: "2029+",
    level: 4,
    icon: Rocket,
    color: "from-orange-500 to-red-500",
    status: "locked",
    description: "Tech Innovator & Digital Bangladesh Leader",
    achievements: [
      { icon: Rocket, text: "Software Innovation Hub Founder", year: "2029" },
      { icon: Globe, text: "Smart Bangladesh 2041 Contributor", year: "2030" },
      { icon: Users, text: "Tech Education Ambassador", year: "2029+" },
    ],
    photos: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    ],
    story:
      "My vision extends beyond graduation in 2029. I aim to be at the forefront of Bangladesh's digital transformation, creating innovative solutions and inspiring the next generation of tech leaders.",
  },
];

export default function InteractiveTimeline() {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="timeline-title"
        >
          Journey Mode
        </motion.h2>

        <motion.p
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Level up through my academic and personal journey
        </motion.p>

        {/* Timeline Path */}
        <div className="relative">
          {/* Connecting line */}
          <motion.div
            className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
            viewport={{ once: true }}
          />

          {/* Timeline levels */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {timelineLevels.map((level, index) => (
              <motion.div
                key={level.id}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Level checkpoint */}
                <motion.div
                  className={`
                    relative w-32 h-32 mx-auto rounded-full glass-effect neon-border cursor-pointer
                    ${
                      level.status === "completed"
                        ? "bg-gradient-to-br from-green-500/20 to-emerald-500/20"
                        : ""
                    }
                    ${
                      level.status === "current"
                        ? "bg-gradient-to-br from-purple-500/20 to-pink-500/20 animate-pulse-slow"
                        : ""
                    }
                    ${
                      level.status === "locked"
                        ? "bg-gradient-to-br from-gray-500/10 to-gray-600/10"
                        : ""
                    }
                  `}
                  whileHover={{
                    scale: 1.1,
                    boxShadow: "0 0 40px hsl(var(--primary) / 0.6)",
                  }}
                  onClick={() =>
                    setSelectedLevel(
                      selectedLevel === level.id ? null : level.id
                    )
                  }
                  data-testid={`timeline-level-${level.id}`}
                >
                  {/* Level number */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-neon rounded-full flex items-center justify-center text-sm font-bold">
                    {level.level}
                  </div>

                  {/* Icon */}
                  <div className="flex items-center justify-center h-full">
                    <motion.div
                      animate={{
                        rotate: level.status === "current" ? [0, 360] : 0,
                        scale: level.status === "current" ? [1, 1.1, 1] : 1,
                      }}
                      transition={{
                        duration: level.status === "current" ? 4 : 0,
                        repeat: level.status === "current" ? Infinity : 0,
                      }}
                    >
                      <level.icon
                        className={`text-4xl ${
                          level.status === "locked"
                            ? "text-muted-foreground"
                            : "text-accent"
                        }`}
                      />
                    </motion.div>
                  </div>

                  {/* Status indicator */}
                  {level.status === "completed" && (
                    <motion.div
                      className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </motion.div>

                {/* Level info */}
                <div className="text-center mt-4">
                  <h3 className="font-bold gradient-text">{level.title}</h3>
                  <p className="text-sm text-accent bengali-text mb-1">
                    {level.titleBn}
                  </p>
                  <p className="text-xs text-muted-foreground">{level.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Expanded Level Details */}
        <AnimatePresence mode="wait">
          {selectedLevel && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="mt-16 glass-effect rounded-2xl neon-border overflow-hidden"
              data-testid={`timeline-detail-${selectedLevel}`}
            >
              {(() => {
                const level = timelineLevels.find(
                  (l) => l.id === selectedLevel
                );
                if (!level) return null;

                return (
                  <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Story & Description */}
                      <div>
                        <motion.h3
                          className={`text-3xl font-bold mb-4 bg-gradient-to-r ${level.color} bg-clip-text text-transparent`}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          {level.title}
                        </motion.h3>

                        <motion.p
                          className="text-muted-foreground mb-6 leading-relaxed"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          {level.story}
                        </motion.p>

                        {/* Achievements */}
                        <div className="space-y-3">
                          <h4 className="font-semibold text-accent mb-3">
                            Key Achievements
                          </h4>
                          {level.achievements.map((achievement, achIndex) => (
                            <motion.div
                              key={achIndex}
                              className="flex items-center space-x-3 p-3 glass-effect rounded-lg"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.6 + achIndex * 0.1 }}
                              whileHover={{ x: 5 }}
                            >
                              <achievement.icon
                                className="text-primary"
                                size={20}
                              />
                              <div>
                                <p className="font-medium">
                                  {achievement.text}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {achievement.year}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Photos Gallery */}
                      <div>
                        <h4 className="font-semibold text-accent mb-4">
                          Memories
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          {level.photos.map((photo, photoIndex) => (
                            <motion.div
                              key={photoIndex}
                              className="relative group cursor-pointer"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.8 + photoIndex * 0.1 }}
                              whileHover={{
                                scale: 1.05,
                                rotate: photoIndex % 2 === 0 ? 2 : -2,
                              }}
                            >
                              <img
                                src={photo}
                                alt={`${level.title} memory ${photoIndex + 1}`}
                                className="w-full h-32 object-cover rounded-lg neon-border"
                              />
                              <div className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300" />
                            </motion.div>
                          ))}
                        </div>

                        {/* Level stats */}
                        <motion.div
                          className="mt-6 grid grid-cols-2 gap-4"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1 }}
                        >
                          <div className="text-center glass-effect p-4 rounded-lg">
                            <motion.div
                              className="text-2xl font-bold gradient-text"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              {level.achievements.length}
                            </motion.div>
                            <p className="text-xs text-muted-foreground">
                              Achievements
                            </p>
                          </div>
                          <div className="text-center glass-effect p-4 rounded-lg">
                            <motion.div
                              className="text-2xl font-bold gradient-text"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: 0.5,
                              }}
                            >
                              {level.year.includes("-")
                                ? (
                                    parseInt(level.year.split("-")[1]) -
                                    parseInt(level.year.split("-")[0])
                                  ).toString()
                                : "∞"}
                            </motion.div>
                            <p className="text-xs text-muted-foreground">
                              Years
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress indicator */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 glass-effect px-6 py-3 rounded-full neon-border">
            <span className="text-sm text-muted-foreground">
              Journey Progress:
            </span>
            <motion.div className="w-24 h-2 bg-muted/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-neon"
                initial={{ width: 0 }}
                whileInView={{ width: "75%" }}
                transition={{ duration: 2, delay: 1.2 }}
                viewport={{ once: true }}
              />
            </motion.div>
            <span className="text-sm font-bold text-accent">75%</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
