import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorTrail() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Add new trail point
      const newTrail = { x: e.clientX, y: e.clientY, id: Date.now() };
      setTrails(prev => [...prev.slice(-20), newTrail]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="cursor-trail fixed pointer-events-none z-[9999] w-5 h-5 rounded-full"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.8), transparent)',
          left: mousePosition.x - 10,
          top: mousePosition.y - 10,
        }}
        data-testid="cursor-trail-main"
      />
      
      {/* Trail particles */}
      {trails.map((trail, index) => (
        <motion.div
          key={trail.id}
          className="fixed pointer-events-none z-[9998] w-2 h-2 rounded-full"
          style={{
            background: `radial-gradient(circle, hsl(var(--accent) / ${0.6 - index * 0.03}), transparent)`,
            left: trail.x - 4,
            top: trail.y - 4,
          }}
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      ))}
    </>
  );
}
