import { motion } from "framer-motion";
import { useState } from "react";
import { Gamepad2, Trophy, Zap, Target, Star, Timer, Users, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

const games = [
  {
    id: 1,
    title: "Memory Matrix",
    type: "Brain Training",
    highScore: 2840,
    category: "Puzzle",
    difficulty: "Medium",
    color: "from-blue-500 to-cyan-500",
    description: "Test your memory with increasingly complex patterns"
  },
  {
    id: 2,
    title: "Code Racer",
    type: "Programming",
    highScore: 156,
    category: "Education",
    difficulty: "Hard",
    color: "from-green-500 to-emerald-500",
    description: "Race against time solving coding challenges"
  },
  {
    id: 3,
    title: "Debate Simulator",
    type: "Strategy",
    highScore: 98,
    category: "Skills",
    difficulty: "Expert",
    color: "from-purple-500 to-pink-500",
    description: "Practice your argumentation skills in virtual debates"
  },
  {
    id: 4,
    title: "Geography Quest",
    type: "Knowledge",
    highScore: 445,
    category: "Learning",
    difficulty: "Easy",
    color: "from-orange-500 to-red-500",
    description: "Explore world geography through interactive challenges"
  }
];

export default function GamingCenter() {
  const [selectedGame, setSelectedGame] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="gaming-center-title"
        >
          Gaming Center
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Level up skills through interactive challenges and brain games
        </motion.p>

        <div className="max-w-6xl mx-auto">
          {/* Game library */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {games.map((game, index) => (
              <motion.div
                key={game.id}
                className="relative group cursor-pointer"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
                onClick={() => setSelectedGame(selectedGame === game.id ? null : game.id)}
                data-testid={`game-card-${game.id}`}
              >
                <motion.div 
                  className={`glass-effect rounded-xl neon-border aspect-square p-4 relative overflow-hidden bg-gradient-to-br ${game.color} bg-opacity-10`}
                  animate={selectedGame === game.id ? {
                    boxShadow: [
                      "0 0 20px hsl(var(--primary) / 0.5)",
                      "0 0 40px hsl(var(--accent) / 0.8)",
                      "0 0 20px hsl(var(--primary) / 0.5)"
                    ]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {/* Game icon */}
                  <motion.div 
                    className="text-center mb-4"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  >
                    <Gamepad2 className="text-4xl text-accent mx-auto" />
                  </motion.div>

                  <h3 className="font-bold gradient-text text-sm mb-1">{game.title}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{game.type}</p>
                  
                  {/* Difficulty indicator */}
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-accent">{game.difficulty}</span>
                    <div className="flex space-x-1">
                      {[...Array(game.difficulty === 'Easy' ? 2 : game.difficulty === 'Medium' ? 3 : game.difficulty === 'Hard' ? 4 : 5)].map((_, i) => (
                        <Star key={i} size={8} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* High score */}
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">High Score</p>
                    <motion.p 
                      className="text-lg font-bold gradient-text"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    >
                      {game.highScore.toLocaleString()}
                    </motion.p>
                  </div>

                  {/* Play button overlay */}
                  {selectedGame === game.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-black/80 flex items-center justify-center"
                    >
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPlaying(true);
                        }}
                        className="bg-gradient-neon"
                        data-testid={`play-game-${game.id}`}
                      >
                        <Gamepad2 size={16} className="mr-2" />
                        Play Game
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Gaming dashboard */}
          <motion.div 
            className="glass-effect rounded-2xl neon-border p-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Game screen */}
              <div>
                <h3 className="text-xl font-bold gradient-text mb-4">Game Console</h3>
                <motion.div 
                  className="aspect-video bg-gray-900 rounded-lg border-2 border-gray-700 relative overflow-hidden"
                  animate={isPlaying ? {
                    borderColor: ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--primary))"]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {isPlaying ? (
                    <motion.div 
                      className="w-full h-full flex items-center justify-center relative"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {/* Game simulation */}
                      <div className="text-center">
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <Gamepad2 className="text-6xl text-accent mb-4" />
                        </motion.div>
                        <motion.p 
                          className="text-lg font-bold gradient-text"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          Game in Progress...
                        </motion.p>
                        <motion.div 
                          className="mt-4 text-2xl font-mono text-accent"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        >
                          {Math.floor(Math.random() * 1000)}
                        </motion.div>
                      </div>

                      {/* Game particles */}
                      <div className="absolute inset-0 pointer-events-none">
                        {[...Array(12)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-accent rounded-full"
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
                              delay: i * 0.1,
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
                        <Gamepad2 className="text-6xl text-muted-foreground mb-4 mx-auto" />
                        <p className="text-muted-foreground">Select a game to play</p>
                      </motion.div>
                    </div>
                  )}
                </motion.div>

                <div className="flex justify-between mt-4">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => setIsPlaying(false)}
                    disabled={!isPlaying}
                  >
                    Stop Game
                  </Button>
                  <div className="text-sm text-muted-foreground">
                    {isPlaying ? "Gaming Mode Active" : "Console Ready"}
                  </div>
                </div>
              </div>

              {/* Statistics */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold gradient-text">Gaming Stats</h3>
                
                {[
                  { label: "Games Mastered", value: games.length, icon: Crown },
                  { label: "Total Score", value: games.reduce((sum, g) => sum + g.highScore, 0).toLocaleString(), icon: Trophy },
                  { label: "Play Time", value: "127h", icon: Timer },
                  { label: "Skills Gained", value: "∞", icon: Zap }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="flex items-center space-x-4 glass-effect p-4 rounded-lg neon-border"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5 }}
                    data-testid={`gaming-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 8, repeat: Infinity, delay: index * 2 }}
                    >
                      <stat.icon className="text-accent text-xl" />
                    </motion.div>
                    <div className="flex-1">
                      <p className="font-medium">{stat.label}</p>
                      <motion.p 
                        className="text-2xl font-bold gradient-text"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      >
                        {stat.value}
                      </motion.p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}