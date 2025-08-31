import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Heart, Rocket, Globe, BookOpen, Trophy, Users, Zap } from "lucide-react";

const visionNotes = [
  {
    id: 1,
    text: "Publish my first research paper",
    color: "bg-gradient-to-br from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/50",
    icon: BookOpen,
    category: "Academic"
  },
  {
    id: 2,
    text: "Contribute to Digital Bangladesh 2041",
    color: "bg-gradient-to-br from-green-500/20 to-teal-500/20",
    borderColor: "border-green-500/50",
    icon: Globe,
    category: "National"
  },
  {
    id: 3,
    text: "Build an AI startup in Dhaka",
    color: "bg-gradient-to-br from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/50",
    icon: Rocket,
    category: "Entrepreneurship"
  },
  {
    id: 4,
    text: "Win an international debate championship",
    color: "bg-gradient-to-br from-yellow-500/20 to-orange-500/20",
    borderColor: "border-yellow-500/50",
    icon: Trophy,
    category: "Competition"
  },
  {
    id: 5,
    text: "Mentor 1000+ Bangladeshi students",
    color: "bg-gradient-to-br from-pink-500/20 to-red-500/20",
    borderColor: "border-pink-500/50",
    icon: Users,
    category: "Social Impact"
  },
  {
    id: 6,
    text: "Master machine learning & AI",
    color: "bg-gradient-to-br from-indigo-500/20 to-purple-500/20",
    borderColor: "border-indigo-500/50",
    icon: Zap,
    category: "Technology"
  },
  {
    id: 7,
    text: "Write a book about student success",
    color: "bg-gradient-to-br from-emerald-500/20 to-green-500/20",
    borderColor: "border-emerald-500/50",
    icon: Heart,
    category: "Writing"
  },
  {
    id: 8,
    text: "Create educational technology for rural Bangladesh",
    color: "bg-gradient-to-br from-cyan-500/20 to-blue-500/20",
    borderColor: "border-cyan-500/50",
    icon: Plus,
    category: "Innovation"
  }
];

export default function VisionBoard() {
  const [selectedNote, setSelectedNote] = useState<number | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="vision-board-title"
        >
          Vision Board
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16 bengali-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          স্বপ্ন গুলো সত্য করার পথে • Dreams on the path to reality
        </motion.p>

        {/* Cork board background */}
        <div className="relative">
          <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-amber-900/10 to-orange-900/10 rounded-3xl blur-sm"
            animate={{ 
              background: [
                "linear-gradient(135deg, rgba(146, 64, 14, 0.1), rgba(154, 52, 18, 0.1))",
                "linear-gradient(225deg, rgba(154, 52, 18, 0.1), rgba(146, 64, 14, 0.1))",
                "linear-gradient(135deg, rgba(146, 64, 14, 0.1), rgba(154, 52, 18, 0.1))"
              ]
            }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          
          {/* Vision notes grid */}
          <div className="relative glass-effect rounded-3xl p-8 neon-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {visionNotes.map((note, index) => (
                <motion.div
                  key={note.id}
                  className={`${note.color} ${note.borderColor} border-2 rounded-lg p-4 cursor-pointer relative group`}
                  initial={{ opacity: 0, scale: 0.8, rotate: Math.random() * 10 - 5 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: Math.random() * 6 - 3 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 0, 
                    y: -10,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                  }}
                  onClick={() => setSelectedNote(selectedNote === note.id ? null : note.id)}
                  data-testid={`vision-note-${note.id}`}
                >
                  {/* Pushpin */}
                  <motion.div 
                    className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-neon rounded-full"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Note content */}
                  <div className="text-center">
                    <motion.div
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 2, delay: index * 0.3, repeat: Infinity }}
                    >
                      <note.icon className="mx-auto text-2xl text-accent mb-3" />
                    </motion.div>
                    <p className="text-sm font-medium text-foreground/90 leading-tight">
                      {note.text}
                    </p>
                    <span className="text-xs text-muted-foreground mt-2 block">
                      {note.category}
                    </span>
                  </div>

                  {/* Expanded detail */}
                  {selectedNote === note.id && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 bg-gradient-neon/10 backdrop-blur-sm rounded-lg flex items-center justify-center p-2"
                    >
                      <motion.div 
                        className="text-center"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <div className="text-3xl mb-2">✨</div>
                        <p className="text-xs font-bold text-accent">Vision in Progress</p>
                      </motion.div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Add new vision note button */}
            <motion.div 
              className="mt-8 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
            >
              <motion.button 
                className="glass-effect px-6 py-3 rounded-full neon-border hover:neon-glow transition-all group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="add-vision-button"
              >
                <Plus className="inline mr-2 group-hover:rotate-90 transition-transform" size={16} />
                Add New Vision
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Floating sparkles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-gradient-neon rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                delay: i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}