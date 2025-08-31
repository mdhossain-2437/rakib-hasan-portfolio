import { motion } from "framer-motion";
import { BarChart, Calendar, HelpCircle, Eye, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Mobile3DCard } from "@/components/ui/mobile-3d-card";
import { useIsMobile } from "@/hooks/use-mobile";

const projects = [
  {
    id: 1,
    title: "Student Result Management System",
    description:
      "A comprehensive Python-based system for managing student grades and generating reports.",
    icon: BarChart,
    color: "text-primary",
    tools: ["Python", "SQLite", "Tkinter"],
    category: "Academic",
  },
  {
    id: 2,
    title: "Campus Event Website",
    description:
      "React and Firebase powered event management platform for university activities.",
    icon: Calendar,
    color: "text-accent",
    tools: ["React", "Firebase", "Tailwind CSS"],
    category: "Web Development",
  },
  {
    id: 3,
    title: "Science Olympiad Quiz App",
    description:
      "Interactive JavaScript quiz application for Bangladesh Science Olympiad preparation.",
    icon: HelpCircle,
    color: "text-neon-teal",
    tools: ["JavaScript", "HTML5", "CSS3"],
    category: "Educational",
  },
];

export default function ProjectsSection() {
  const isMobile = useIsMobile();

  return (
    <section
      id="projects"
      className="py-20 relative scroll-reveal mobile-scroll-snap-container"
    >
      <div className="container mx-auto px-4 mobile-safe-area">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="projects-title"
        >
          Projects Lab
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Mobile3DCard
              key={project.id}
              className="glass-effect overflow-hidden neon-border group mobile-gesture-feedback"
              glowColor={
                project.color === "text-primary"
                  ? "var(--primary)"
                  : project.color === "text-accent"
                  ? "var(--accent)"
                  : "var(--neon-teal)"
              }
              data-testid={`project-card-${project.id}`}
            >
              <div className="p-6 relative">
                {/* Background effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  initial={false}
                />

                <div className="text-center mb-4 relative z-10">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <project.icon
                      className={`text-4xl ${project.color} mb-4 mx-auto`}
                    />
                  </motion.div>
                  <h3 className="text-xl font-bold gradient-text mb-2">
                    {project.title}
                  </h3>
                  <span className="text-xs px-3 py-1 bg-muted/20 rounded-full text-muted-foreground">
                    {project.category}
                  </span>
                </div>

                <p className="text-muted-foreground mb-6 text-center">
                  {project.description}
                </p>

                {/* Tools used */}
                <div className="flex flex-wrap gap-2 mb-6 justify-center">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-2 py-1 glass-effect rounded-full text-accent"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between">
                  <Button
                    size="sm"
                    className="bg-gradient-neon hover:scale-105 transition-all"
                    data-testid={`button-demo-${project.id}`}
                  >
                    <Eye className="mr-2" size={16} />
                    Demo
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="glass-effect hover:scale-105 transition-all neon-border"
                    data-testid={`button-code-${project.id}`}
                  >
                    <Github className="mr-2" size={16} />
                    Code
                  </Button>
                </div>
              </div>
            </Mobile3DCard>
          ))}
        </div>

        {/* 3D Floating Project Elements */}
        <div className="mt-16 relative">
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-muted-foreground mb-8">
              Each project represents a step in my learning journey
            </p>
            <Button
              variant="outline"
              className="glass-effect neon-border hover:scale-105 transition-all"
              data-testid="button-view-all-projects"
            >
              View All Projects
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
