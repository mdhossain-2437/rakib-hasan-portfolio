import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Palette, Brush, Eraser, Undo, Download, Share, Heart, Star, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const artPieces = [
  {
    id: 1,
    title: "Digital Dreams",
    type: "Vector Art",
    software: "Figma",
    description: "Abstract representation of my tech aspirations",
    color: "from-purple-500 to-pink-500",
    likes: 127,
    views: 890
  },
  {
    id: 2,
    title: "Bangladesh Pride",
    type: "Digital Painting",
    software: "Photoshop",
    description: "Celebrating our beautiful country's landscapes",
    color: "from-green-500 to-teal-500",
    likes: 245,
    views: 1430
  },
  {
    id: 3,
    title: "Code Poetry",
    type: "Typography",
    software: "Illustrator",
    description: "Beautiful code snippets turned into art",
    color: "from-blue-500 to-cyan-500",
    likes: 186,
    views: 720
  },
  {
    id: 4,
    title: "Future Vision",
    type: "3D Render",
    software: "Blender",
    description: "What 2030 looks like in my imagination",
    color: "from-orange-500 to-red-500",
    likes: 203,
    views: 980
  }
];

const tools = [
  { name: "Brush", icon: Brush, color: "text-blue-400" },
  { name: "Eraser", icon: Eraser, color: "text-red-400" },
  { name: "Palette", icon: Palette, color: "text-purple-400" },
  { name: "Undo", icon: Undo, color: "text-yellow-400" }
];

export default function DigitalArtboard() {
  const [selectedTool, setSelectedTool] = useState(0);
  const [selectedArt, setSelectedArt] = useState<number | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="artboard-title"
        >
          Digital Artboard
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Where creativity meets technology in pixels and vectors
        </motion.p>

        <div className="max-w-6xl mx-auto">
          {/* Art gallery */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {artPieces.map((art, index) => (
              <motion.div
                key={art.id}
                className="relative group cursor-pointer"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedArt(selectedArt === art.id ? null : art.id)}
                data-testid={`art-piece-${art.id}`}
              >
                <motion.div 
                  className={`glass-effect rounded-xl neon-border aspect-square relative overflow-hidden bg-gradient-to-br ${art.color} bg-opacity-20`}
                  animate={selectedArt === art.id ? {
                    boxShadow: [
                      "0 0 20px hsl(var(--primary) / 0.5)",
                      "0 0 40px hsl(var(--accent) / 0.8)",
                      "0 0 20px hsl(var(--primary) / 0.5)"
                    ]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {/* Art preview */}
                  <div className="absolute inset-4 rounded-lg bg-gradient-to-br from-gray-800/50 to-gray-900/50 flex items-center justify-center">
                    <motion.div
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                    >
                      <Palette className="text-4xl text-accent" />
                    </motion.div>
                  </div>

                  {/* Art info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <h3 className="font-bold text-white text-sm">{art.title}</h3>
                    <p className="text-xs text-gray-300">{art.type}</p>
                    
                    {/* Stats */}
                    <div className="flex items-center justify-between mt-2 text-xs">
                      <div className="flex items-center space-x-2">
                        <Heart size={10} className="text-red-400" />
                        <span className="text-gray-300">{art.likes}</span>
                        <Eye size={10} className="text-blue-400" />
                        <span className="text-gray-300">{art.views}</span>
                      </div>
                      <span className="text-accent">{art.software}</span>
                    </div>
                  </div>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {selectedArt === art.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/90 flex items-center justify-center p-4"
                      >
                        <div className="text-center">
                          <h4 className="font-bold gradient-text mb-2">{art.title}</h4>
                          <p className="text-sm text-muted-foreground mb-4">{art.description}</p>
                          <div className="flex justify-center space-x-2">
                            <Button size="sm" className="bg-accent/20 text-accent">
                              <Eye size={12} className="mr-1" />
                              View
                            </Button>
                            <Button size="sm" className="bg-accent/20 text-accent">
                              <Share size={12} className="mr-1" />
                              Share
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Digital canvas */}
          <motion.div 
            className="glass-effect rounded-2xl neon-border p-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-4 gap-8">
              {/* Tool palette */}
              <div className="space-y-4">
                <h3 className="font-bold gradient-text mb-4">Creative Tools</h3>
                {tools.map((tool, index) => (
                  <motion.button
                    key={tool.name}
                    onClick={() => setSelectedTool(index)}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      selectedTool === index 
                        ? 'glass-effect neon-border' 
                        : 'hover:bg-muted/10'
                    }`}
                    whileHover={{ x: 5 }}
                    data-testid={`art-tool-${tool.name.toLowerCase()}`}
                  >
                    <div className="flex items-center space-x-3">
                      <tool.icon className={`${tool.color}`} size={20} />
                      <span className="font-medium">{tool.name}</span>
                    </div>
                  </motion.button>
                ))}

                <Button
                  onClick={() => setIsDrawing(!isDrawing)}
                  className="w-full bg-gradient-neon mt-6"
                  data-testid="start-drawing-button"
                >
                  {isDrawing ? "Stop Drawing" : "Start Creating"}
                </Button>
              </div>

              {/* Canvas area */}
              <div className="md:col-span-3">
                <motion.div 
                  className="aspect-video bg-gray-900/30 rounded-xl border-2 border-dashed border-gray-600 relative overflow-hidden"
                  animate={isDrawing ? {
                    borderColor: ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--primary))"]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {/* Canvas content */}
                  <div className="absolute inset-0 p-4">
                    {isDrawing ? (
                      <motion.div 
                        className="w-full h-full relative"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        {/* Animated drawing strokes */}
                        <svg className="w-full h-full absolute inset-0">
                          <motion.path
                            d="M50,50 Q150,25 250,50 T450,50"
                            stroke="hsl(var(--accent))"
                            strokeWidth="3"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                          />
                          <motion.circle
                            cx="100"
                            cy="150"
                            r="30"
                            stroke="hsl(var(--primary))"
                            strokeWidth="2"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
                          />
                          <motion.path
                            d="M200,100 L250,150 L300,100 L350,150"
                            stroke="hsl(var(--accent))"
                            strokeWidth="2"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.8, delay: 1, repeat: Infinity, repeatType: "reverse" }}
                          />
                        </svg>

                        {/* Drawing particles */}
                        <div className="absolute inset-0">
                          {[...Array(8)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="absolute w-1 h-1 bg-accent rounded-full"
                              style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                              }}
                              animate={{
                                scale: [0, 1, 0],
                                opacity: [0, 1, 0],
                              }}
                              transition={{
                                duration: 2,
                                delay: i * 0.2,
                                repeat: Infinity,
                              }}
                            />
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <motion.div 
                          className="text-center"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Palette className="text-4xl text-muted-foreground mb-4 mx-auto" />
                          <p className="text-muted-foreground">Canvas ready for creation</p>
                          <p className="text-xs text-muted-foreground mt-2">Click "Start Creating" to begin</p>
                        </motion.div>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Canvas actions */}
                <div className="flex justify-between mt-4">
                  <div className="flex space-x-2">
                    <Button size="sm" variant="ghost" className="text-muted-foreground">
                      <Download size={16} className="mr-1" />
                      Export
                    </Button>
                    <Button size="sm" variant="ghost" className="text-muted-foreground">
                      <Share size={16} className="mr-1" />
                      Share
                    </Button>
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    Canvas: 800x600px • Tool: {tools[selectedTool].name}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Art statistics */}
          <motion.div 
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            viewport={{ once: true }}
          >
            {[
              { label: "Art Pieces", value: artPieces.length, icon: Palette },
              { label: "Total Likes", value: artPieces.reduce((sum, art) => sum + art.likes, 0), icon: Heart },
              { label: "Total Views", value: artPieces.reduce((sum, art) => sum + art.views, 0), icon: Eye },
              { label: "Software Used", value: 4, icon: Star }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center glass-effect p-4 rounded-lg neon-border"
                whileHover={{ scale: 1.05, y: -5 }}
                data-testid={`art-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                >
                  <stat.icon className="mx-auto text-2xl text-accent mb-2" />
                </motion.div>
                <motion.div 
                  className="text-2xl font-bold gradient-text"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}