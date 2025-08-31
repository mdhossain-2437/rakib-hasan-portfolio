import { motion } from "framer-motion";
import { Atom, Zap, BookOpen, Lightbulb, Code, Cpu } from "lucide-react";

const floatingIcons = [
  { icon: Atom, delay: 0, position: { top: "20%", left: "10%" } },
  { icon: Zap, delay: 2, position: { top: "40%", right: "20%" } },
  { icon: BookOpen, delay: 4, position: { bottom: "30%", left: "15%" } },
  { icon: Lightbulb, delay: 1, position: { top: "60%", right: "10%" } },
  { icon: Code, delay: 3, position: { bottom: "20%", right: "25%" } },
  { icon: Cpu, delay: 5, position: { top: "30%", left: "80%" } },
];

export default function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Geometric shapes */}
      <motion.div 
        className="absolute top-20 left-10 w-20 h-20 border-2 border-primary/30 rounded-full"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 180, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        data-testid="floating-circle-1"
      />
      
      <motion.div 
        className="absolute top-40 right-20 w-16 h-16 border-2 border-accent/30 rotate-45"
        animate={{ 
          y: [0, -30, 0],
          rotate: [45, 225, 405],
          scale: [1, 0.8, 1]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: -2
        }}
        data-testid="floating-square-1"
      />
      
      <motion.div 
        className="absolute bottom-32 left-1/4 w-12 h-12 border-2 border-neon-teal/30 rounded-full"
        animate={{ 
          y: [0, -25, 0],
          x: [0, 15, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 7, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: -4
        }}
        data-testid="floating-circle-2"
      />

      {/* Mathematical symbols and tech icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute opacity-20"
          style={item.position}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 8 + index,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
          data-testid={`floating-icon-${index}`}
        >
          <item.icon className="text-2xl text-primary" />
        </motion.div>
      ))}

      {/* Aurora-like animated background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, hsl(var(--accent) / 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, hsl(var(--neon-teal) / 0.2) 0%, transparent 50%)
          `
        }}
        animate={{
          background: [
            `radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.3) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, hsl(var(--accent) / 0.3) 0%, transparent 50%),
             radial-gradient(circle at 40% 80%, hsl(var(--neon-teal) / 0.2) 0%, transparent 50%)`,
            `radial-gradient(circle at 80% 50%, hsl(var(--accent) / 0.3) 0%, transparent 50%),
             radial-gradient(circle at 20% 80%, hsl(var(--primary) / 0.3) 0%, transparent 50%),
             radial-gradient(circle at 60% 20%, hsl(var(--neon-teal) / 0.2) 0%, transparent 50%)`,
            `radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.3) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, hsl(var(--accent) / 0.3) 0%, transparent 50%),
             radial-gradient(circle at 40% 80%, hsl(var(--neon-teal) / 0.2) 0%, transparent 50%)`
          ]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}
