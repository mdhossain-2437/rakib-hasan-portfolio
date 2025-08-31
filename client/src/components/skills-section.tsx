import { motion } from "framer-motion";
import { Brain, Code, Users, Lightbulb } from "lucide-react";
import { useState } from "react";

const skillCategories = {
  academic: {
    title: "Academic Strengths",
    icon: Brain,
    color: "text-primary",
    skills: [
      { name: "Mathematics", level: 95 },
      { name: "Physics", level: 92 },
      { name: "ICT", level: 88 },
      { name: "Chemistry", level: 85 },
    ]
  },
  tech: {
    title: "Tech Skills",
    icon: Code,
    color: "text-accent",
    skills: [
      { name: "Python", level: 85 },
      { name: "Web Development", level: 80 },
      { name: "React", level: 75 },
      { name: "Data Analysis", level: 70 },
    ]
  },
  soft: {
    title: "Soft Skills",
    icon: Users,
    color: "text-neon-teal",
    skills: [
      { name: "Debating", level: 90 },
      { name: "Leadership", level: 87 },
      { name: "Writing", level: 82 },
      { name: "Public Speaking", level: 88 },
    ]
  }
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<keyof typeof skillCategories>('academic');

  return (
    <section id="skills" className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="skills-title"
        >
          Skills & Superpowers
        </motion.h2>

        {/* Constellation Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex space-x-8 glass-effect p-4 rounded-full neon-border">
            {Object.entries(skillCategories).map(([key, category]) => (
              <motion.button
                key={key}
                onClick={() => setActiveCategory(key as keyof typeof skillCategories)}
                className={`p-3 rounded-full transition-all ${
                  activeCategory === key ? 'bg-gradient-neon' : 'hover:bg-muted/20'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                data-testid={`skill-category-${key}`}
              >
                <category.icon className={category.color} size={24} />
              </motion.button>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skillCategories).map(([key, category], categoryIndex) => (
            <motion.div
              key={key}
              className="glass-effect p-8 rounded-xl neon-border hover:scale-105 transition-all duration-300 holographic-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              data-testid={`skill-card-${key}`}
            >
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <category.icon className={`text-4xl ${category.color} mb-4 mx-auto`} />
                </motion.div>
                <h3 className="text-xl font-bold gradient-text">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + skillIndex * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={`skill-${skill.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <div className="flex justify-between mb-2">
                      <span>{skill.name}</span>
                      <span className="text-accent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div 
                        className="skill-progress" 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: 0.8 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive constellation map */}
        <motion.div 
          className="mt-16 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect p-8 rounded-xl neon-border relative overflow-hidden">
            <h3 className="text-2xl font-bold text-center mb-8 gradient-text">
              <Lightbulb className="inline mr-3 text-accent" />
              Skills Constellation
            </h3>
            <div className="relative h-64 flex items-center justify-center">
              {/* Constellation visualization */}
              <svg viewBox="0 0 400 200" className="w-full h-full absolute">
                {[...Array(20)].map((_, i) => (
                  <motion.circle
                    key={i}
                    cx={Math.random() * 400}
                    cy={Math.random() * 200}
                    r="2"
                    fill="hsl(var(--primary))"
                    className="constellation-star"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      delay: Math.random() * 3 
                    }}
                  />
                ))}
                {/* Connecting lines */}
                <motion.path
                  d="M50,50 L150,80 L250,60 L350,90 L300,120 L200,140 L100,110 Z"
                  stroke="hsl(var(--accent) / 0.3)"
                  strokeWidth="1"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 3, delay: 1 }}
                  viewport={{ once: true }}
                />
              </svg>
              <motion.p 
                className="text-center text-muted-foreground relative z-10"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Click stars to explore skills
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
