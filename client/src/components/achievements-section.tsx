import { motion } from "framer-motion";
import { Trophy, Medal, Award, Star, Users, BookOpen } from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "Bangladesh Physics Olympiad",
    year: "2021",
    icon: Trophy,
    color: "text-primary",
    category: "Academic Competition"
  },
  {
    id: 2,
    title: "Inter College Debate Champion",
    year: "2020",
    icon: Medal,
    color: "text-accent",
    category: "Debate & Oratory"
  },
  {
    id: 3,
    title: "Science Fair Winner",
    year: "2019",
    icon: Award,
    color: "text-neon-teal",
    category: "Innovation"
  },
  {
    id: 4,
    title: "Merit Scholarship",
    year: "2022",
    icon: Star,
    color: "text-primary",
    category: "Academic Excellence"
  },
  {
    id: 5,
    title: "Student Leadership Award",
    year: "2021",
    icon: Users,
    color: "text-accent",
    category: "Leadership"
  },
  {
    id: 6,
    title: "Best Research Paper",
    year: "2023",
    icon: BookOpen,
    color: "text-neon-green",
    category: "Research"
  }
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="achievements-title"
        >
          Achievements Arcade
        </motion.h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              className="achievement-badge glass-effect p-6 rounded-xl text-center neon-border group cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.1,
                rotateY: 15,
                rotateX: 5,
              }}
              style={{ transformStyle: 'preserve-3d' }}
              data-testid={`achievement-${achievement.id}`}
            >
              {/* Confetti effect on hover */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-gradient-neon rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [-10, -30, -10],
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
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
              
              <motion.div
                animate={{ rotateY: [0, 5, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <achievement.icon className={`text-4xl ${achievement.color} mb-4 mx-auto`} />
              </motion.div>
              
              <h4 className="font-bold text-sm mb-2 group-hover:gradient-text transition-all">
                {achievement.title}
              </h4>
              <p className="text-xs text-muted-foreground mb-1">{achievement.year}</p>
              <p className="text-xs text-accent">{achievement.category}</p>
              
              {/* Hover overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300"
                initial={false}
              />
            </motion.div>
          ))}
        </div>

        {/* Achievement Stats */}
        <motion.div 
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          {[
            { label: "Competitions Won", value: "12+", icon: Trophy },
            { label: "GPA Average", value: "5.00", icon: Star },
            { label: "Projects Completed", value: "15+", icon: Award },
            { label: "Leadership Roles", value: "8", icon: Users },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center glass-effect p-4 rounded-lg neon-border"
              whileHover={{ scale: 1.05, y: -5 }}
              data-testid={`stat-${stat.label.toLowerCase().replace(' ', '-')}`}
            >
              <stat.icon className="mx-auto text-2xl text-accent mb-2" />
              <motion.div 
                className="text-2xl font-bold gradient-text"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
              >
                {stat.value}
              </motion.div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
