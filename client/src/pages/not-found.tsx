import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

export default function NotFound() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [glitchText, setGlitchText] = useState("404");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setPosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Glitch effect
    const glitchInterval = setInterval(() => {
      const texts = ["404", "ERR", "???", "404"];
      const randomText = texts[Math.floor(Math.random() * texts.length)];
      setGlitchText(randomText);
    }, 2000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(glitchInterval);
    };
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full"
            initial={{ x: Math.random() * window.innerWidth, y: -10 }}
            animate={{
              y: window.innerHeight + 10,
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <Card className="w-full max-w-lg mx-4 relative backdrop-blur-lg bg-background/50">
        <CardContent className="pt-6 relative">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-50"
            style={{
              x: position.x,
              y: position.y,
            }}
            transition={{ type: "spring", stiffness: 100 }}
          />

          <div className="relative z-10">
            <div className="flex flex-col items-center text-center mb-8">
              <motion.div
                className="text-8xl font-bold gradient-text mb-4 font-glitch"
                animate={{
                  scale: [1, 1.02, 1],
                  opacity: [1, 0.8, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {glitchText}
              </motion.div>

              <h1 className="text-2xl font-bold text-foreground mb-2">
                Reality Not Found
              </h1>

              <p className="text-muted-foreground max-w-md">
                The digital realm you're seeking seems to have slipped into
                another dimension. Let's get you back to familiar territory.
              </p>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                variant="default"
                className="bg-primary hover:bg-primary/90"
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>

              <Button
                variant="outline"
                className="border-primary hover:bg-primary/10"
                asChild
              >
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  Home
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
