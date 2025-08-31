import { useState } from "react";
import { motion } from "framer-motion";
import { Palette } from "lucide-react";

const themes = [
  { 
    name: "Purple-Pink", 
    primary: "271 81% 56%", 
    accent: "326 78% 56%",
    neonBlue: "271 81% 56%",
    neonGreen: "326 78% 56%",
    neonTeal: "180 100% 50%"
  },
  { 
    name: "Blue-Green", 
    primary: "195 100% 50%", 
    accent: "158 64% 52%",
    neonBlue: "195 100% 50%",
    neonGreen: "158 64% 52%",
    neonTeal: "180 100% 50%"
  },
  { 
    name: "Orange-Yellow", 
    primary: "46 100% 50%", 
    accent: "14 100% 50%",
    neonBlue: "195 100% 50%",
    neonGreen: "120 100% 50%",
    neonTeal: "180 100% 50%"
  }
];

export default function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState(0);

  const switchTheme = () => {
    const nextTheme = (currentTheme + 1) % themes.length;
    const theme = themes[nextTheme];
    
    // Update CSS custom properties
    document.documentElement.style.setProperty('--primary', theme.primary);
    document.documentElement.style.setProperty('--accent', theme.accent);
    document.documentElement.style.setProperty('--neon-blue', theme.neonBlue);
    document.documentElement.style.setProperty('--neon-green', theme.neonGreen);
    document.documentElement.style.setProperty('--neon-teal', theme.neonTeal);
    
    setCurrentTheme(nextTheme);
  };

  return (
    <motion.button
      onClick={switchTheme}
      className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-neon rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 animate-glow z-50 glass-effect neon-border"
      whileHover={{ 
        scale: 1.1,
        rotate: 180,
      }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      data-testid="theme-toggle-button"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <Palette className="text-xl text-white" />
      </motion.div>
    </motion.button>
  );
}
