import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Database,
  Laptop,
  Globe,
  Cpu,
  PenTool,
  Layers,
  Terminal,
  Activity,
  BookOpen,
} from "lucide-react";
import { Button } from "./ui/button";

interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
  icon: any;
  description: string;
  experience: string;
  projects: number;
  yearStarted: number;
  connections: string[];
  color: string;
  x: number;
  y: number;
}

const categoryFilters = [
  { id: "all", label: "All Skills", icon: Layers },
  { id: "frontend", label: "Frontend", icon: Laptop },
  { id: "backend", label: "Backend", icon: Database },
  { id: "language", label: "Languages", icon: Code2 },
  { id: "tools", label: "Tools & DevOps", icon: Terminal },
  { id: "ai", label: "AI & ML", icon: Cpu },
  { id: "design", label: "Design", icon: PenTool },
];

const skills: Skill[] = [
  {
    id: "react",
    name: "React",
    level: 90,
    category: "frontend",
    icon: Code2,
    description:
      "Building modern web applications with React and its ecosystem",
    experience: "2+ years",
    projects: 15,
    yearStarted: 2023,
    connections: ["typescript", "nextjs", "tailwind"],
    color: "text-blue-500",
    x: 0,
    y: 0,
  },
  {
    id: "typescript",
    name: "TypeScript",
    level: 85,
    category: "language",
    icon: Code2,
    description: "Type-safe JavaScript development with advanced features",
    experience: "1.5+ years",
    projects: 12,
    yearStarted: 2023,
    connections: ["react", "nodejs", "nextjs"],
    color: "text-blue-600",
    x: 0,
    y: 0,
  },
  {
    id: "nodejs",
    name: "Node.js",
    level: 80,
    category: "backend",
    icon: Terminal,
    description: "Server-side JavaScript runtime for scalable applications",
    experience: "2 years",
    projects: 10,
    yearStarted: 2023,
    connections: ["typescript", "express", "mongodb"],
    color: "text-green-500",
    x: 0,
    y: 0,
  },
  {
    id: "python",
    name: "Python",
    level: 75,
    category: "language",
    icon: Code2,
    description: "Versatile programming language for various applications",
    experience: "2+ years",
    projects: 8,
    yearStarted: 2023,
    connections: ["django", "tensorflow", "numpy"],
    color: "text-yellow-500",
    x: 0,
    y: 0,
  },
  {
    id: "nextjs",
    name: "Next.js",
    level: 85,
    category: "frontend",
    icon: Globe,
    description: "React framework for production-grade applications",
    experience: "1+ year",
    projects: 6,
    yearStarted: 2024,
    connections: ["react", "typescript", "tailwind"],
    color: "text-gray-700",
    x: 0,
    y: 0,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    level: 90,
    category: "frontend",
    icon: PenTool,
    description: "Utility-first CSS framework for rapid UI development",
    experience: "2 years",
    projects: 20,
    yearStarted: 2023,
    connections: ["react", "nextjs"],
    color: "text-teal-500",
    x: 0,
    y: 0,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    level: 75,
    category: "backend",
    icon: Database,
    description: "NoSQL database for modern applications",
    experience: "1.5 years",
    projects: 8,
    yearStarted: 2023,
    connections: ["nodejs", "express"],
    color: "text-green-600",
    x: 0,
    y: 0,
  },
  {
    id: "express",
    name: "Express.js",
    level: 80,
    category: "backend",
    icon: Terminal,
    description: "Fast, unopinionated web framework for Node.js",
    experience: "2 years",
    projects: 10,
    yearStarted: 2023,
    connections: ["nodejs", "mongodb"],
    color: "text-gray-600",
    x: 0,
    y: 0,
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    level: 65,
    category: "ai",
    icon: Cpu,
    description: "Machine learning framework for AI applications",
    experience: "1 year",
    projects: 3,
    yearStarted: 2024,
    connections: ["python", "numpy"],
    color: "text-orange-500",
    x: 0,
    y: 0,
  },
  {
    id: "numpy",
    name: "NumPy",
    level: 70,
    category: "ai",
    icon: Cpu,
    description: "Scientific computing library for Python",
    experience: "1.5 years",
    projects: 5,
    yearStarted: 2024,
    connections: ["python", "tensorflow"],
    color: "text-blue-400",
    x: 0,
    y: 0,
  },
];

function generateConstellationLayout(
  skills: Skill[],
  width: number,
  height: number,
  selectedCategory: string
) {
  const filteredSkills =
    selectedCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.35;

  return skills.map((skill) => {
    const isVisible =
      selectedCategory === "all" || skill.category === selectedCategory;
    const index = filteredSkills.findIndex((s) => s.id === skill.id);
    let x = centerX;
    let y = centerY;

    if (isVisible && index !== -1) {
      const angle = (index / filteredSkills.length) * Math.PI * 2;
      x = centerX + Math.cos(angle) * radius;
      y = centerY + Math.sin(angle) * radius;
    }

    return {
      ...skill,
      x,
      y,
      isVisible,
    };
  });
}

export default function SkillsConstellation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [layoutSkills, setLayoutSkills] = useState<
    (Skill & { isVisible: boolean })[]
  >([]);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    function updateLayout() {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        const positioned = generateConstellationLayout(
          skills,
          width,
          height,
          selectedCategory
        );
        setLayoutSkills(positioned);
      }
    }

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, [selectedCategory]);

  const handleSkillClick = (skillId: string) => {
    if (!isDragging) {
      setSelectedSkill(selectedSkill === skillId ? null : skillId);
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedSkill(null);
    setHoveredSkill(null);
  };

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Skills Constellation
        </motion.h2>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categoryFilters.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              className="flex items-center gap-2"
              onClick={() => handleCategoryChange(category.id)}
            >
              <category.icon className="w-4 h-4" />
              {category.label}
            </Button>
          ))}
        </div>

        {/* Skills Constellation */}
        <div
          ref={containerRef}
          className="w-full h-[600px] relative bg-background/50 rounded-xl overflow-hidden glass-effect"
        >
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />

          {/* Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {layoutSkills.map((skill) =>
              skill.connections.map((targetId) => {
                const target = layoutSkills.find((s) => s.id === targetId);
                if (!target || !skill.isVisible || !target.isVisible)
                  return null;

                const isHighlighted =
                  hoveredSkill === skill.id ||
                  hoveredSkill === targetId ||
                  selectedSkill === skill.id ||
                  selectedSkill === targetId;

                return (
                  <motion.line
                    key={`${skill.id}-${targetId}`}
                    x1={skill.x}
                    y1={skill.y}
                    x2={target.x}
                    y2={target.y}
                    stroke="currentColor"
                    className={`${
                      isHighlighted ? "text-primary" : "text-muted-foreground"
                    }`}
                    strokeWidth={isHighlighted ? 2 : 1}
                    strokeOpacity={isHighlighted ? 0.8 : 0.3}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                );
              })
            )}
          </svg>

          {/* Skills */}
          <AnimatePresence>
            {layoutSkills.map((skill) => (
              <motion.div
                key={skill.id}
                className={`absolute cursor-pointer ${
                  !skill.isVisible && "pointer-events-none opacity-0"
                }`}
                style={{
                  left: skill.x,
                  top: skill.y,
                  transform: "translate(-50%, -50%)",
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: skill.isVisible ? 1 : 0,
                  opacity: skill.isVisible ? 1 : 0,
                }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                drag
                dragMomentum={false}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={() => setIsDragging(false)}
                onClick={() => handleSkillClick(skill.id)}
                onMouseEnter={() => !isDragging && setHoveredSkill(skill.id)}
                onMouseLeave={() => !isDragging && setHoveredSkill(null)}
              >
                <motion.div
                  className={`
                    relative p-3 rounded-full glass-effect
                    ${selectedSkill === skill.id ? "neon-border" : ""}
                    ${
                      hoveredSkill === skill.id
                        ? "bg-primary/20"
                        : "bg-muted/20"
                    }
                    transition-colors duration-200
                  `}
                  animate={{
                    scale: selectedSkill === skill.id ? 1.2 : 1,
                  }}
                >
                  <skill.icon className={`w-6 h-6 ${skill.color}`} />

                  {/* Skill Info Tooltip */}
                  <AnimatePresence>
                    {(hoveredSkill === skill.id ||
                      selectedSkill === skill.id) && (
                      <motion.div
                        className="absolute left-1/2 top-full mt-2 z-50"
                        initial={{ opacity: 0, y: -10, translateX: "-50%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        <div className="glass-effect px-4 py-3 rounded-lg shadow-xl min-w-[200px]">
                          <h3
                            className={`text-lg font-semibold mb-2 ${skill.color}`}
                          >
                            {skill.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {skill.description}
                          </p>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Experience:</span>
                              <span className="text-primary">
                                {skill.experience}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Projects:</span>
                              <span className="text-primary">
                                {skill.projects}
                              </span>
                            </div>
                            <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-primary"
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 0.5 }}
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Stats Summary */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect px-6 py-4 rounded-xl text-center">
            <motion.div
              className="text-3xl font-bold gradient-text mb-1"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {layoutSkills.length}
            </motion.div>
            <p className="text-sm text-muted-foreground">Total Skills</p>
          </div>

          <div className="glass-effect px-6 py-4 rounded-xl text-center">
            <motion.div
              className="text-3xl font-bold gradient-text mb-1"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            >
              {new Date().getFullYear() -
                Math.min(...skills.map((s) => s.yearStarted))}
              +
            </motion.div>
            <p className="text-sm text-muted-foreground">Years Experience</p>
          </div>

          <div className="glass-effect px-6 py-4 rounded-xl text-center">
            <motion.div
              className="text-3xl font-bold gradient-text mb-1"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            >
              {skills.reduce((sum, skill) => sum + skill.projects, 0)}+
            </motion.div>
            <p className="text-sm text-muted-foreground">Total Projects</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
