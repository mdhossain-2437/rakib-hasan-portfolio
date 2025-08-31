import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Shuffle, RotateCw, Trophy, Target, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const puzzleImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    title: "University Days",
    difficulty: "Easy"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    title: "Debate Victory",
    difficulty: "Medium"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    title: "Coding Journey",
    difficulty: "Hard"
  }
];

const createPuzzlePieces = () => {
  const pieces = [];
  for (let i = 0; i < 9; i++) {
    pieces.push({
      id: i,
      correctPosition: i,
      currentPosition: i,
      row: Math.floor(i / 3),
      col: i % 3
    });
  }
  return pieces;
};

export default function InteractivePuzzle() {
  const [currentPuzzle, setCurrentPuzzle] = useState(0);
  const [pieces, setPieces] = useState(createPuzzlePieces());
  const [emptySlot, setEmptySlot] = useState(8);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [timeStarted, setTimeStarted] = useState<Date | null>(null);

  const shufflePuzzle = () => {
    const newPieces = [...pieces];
    const positions = Array.from({length: 9}, (_, i) => i);
    
    // Fisher-Yates shuffle
    for (let i = positions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [positions[i], positions[j]] = [positions[j], positions[i]];
    }
    
    newPieces.forEach((piece, index) => {
      piece.currentPosition = positions[index];
    });
    
    setEmptySlot(positions.indexOf(8));
    setPieces(newPieces);
    setMoves(0);
    setIsComplete(false);
    setTimeStarted(new Date());
  };

  const movePiece = (pieceIndex: number) => {
    if (isComplete) return;
    
    const piece = pieces[pieceIndex];
    const pieceRow = Math.floor(piece.currentPosition / 3);
    const pieceCol = piece.currentPosition % 3;
    const emptyRow = Math.floor(emptySlot / 3);
    const emptyCol = emptySlot % 3;
    
    // Check if piece is adjacent to empty slot
    const isAdjacent = 
      (Math.abs(pieceRow - emptyRow) === 1 && pieceCol === emptyCol) ||
      (Math.abs(pieceCol - emptyCol) === 1 && pieceRow === emptyRow);
    
    if (isAdjacent) {
      const newPieces = [...pieces];
      newPieces[pieceIndex].currentPosition = emptySlot;
      setEmptySlot(piece.currentPosition);
      setPieces(newPieces);
      setMoves(prev => prev + 1);
      
      // Check if solved
      const solved = newPieces.every(p => p.correctPosition === p.currentPosition);
      if (solved) {
        setIsComplete(true);
      }
    }
  };

  useEffect(() => {
    shufflePuzzle();
  }, [currentPuzzle]);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="puzzle-title"
        >
          Memory Puzzle
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Piece together moments from my journey
        </motion.p>

        <div className="max-w-4xl mx-auto">
          {/* Game controls */}
          <motion.div 
            className="flex justify-center items-center space-x-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <Button
              onClick={shufflePuzzle}
              className="glass-effect neon-border px-6 py-2"
              data-testid="shuffle-puzzle-button"
            >
              <Shuffle className="mr-2" size={16} />
              New Puzzle
            </Button>
            
            <div className="glass-effect px-4 py-2 rounded-lg neon-border">
              <span className="text-sm text-muted-foreground">Moves: </span>
              <span className="font-bold text-accent">{moves}</span>
            </div>

            {timeStarted && !isComplete && (
              <div className="glass-effect px-4 py-2 rounded-lg neon-border">
                <Clock className="inline mr-2" size={14} />
                <span className="text-sm text-muted-foreground">Timer</span>
              </div>
            )}
          </motion.div>

          {/* Puzzle grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold gradient-text mb-4 text-center">
                {puzzleImages[currentPuzzle].title}
              </h3>
              
              <motion.div 
                className="relative glass-effect rounded-xl neon-border p-4"
                animate={isComplete ? {
                  boxShadow: [
                    "0 0 20px hsl(var(--primary) / 0.5)",
                    "0 0 40px hsl(var(--accent) / 0.8)",
                    "0 0 20px hsl(var(--primary) / 0.5)"
                  ]
                } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <div className="grid grid-cols-3 gap-1 w-72 h-72 mx-auto">
                  {Array.from({length: 9}).map((_, index) => {
                    const piece = pieces.find(p => p.currentPosition === index);
                    const isEmpty = index === emptySlot;
                    
                    return (
                      <motion.div
                        key={index}
                        className={`
                          relative cursor-pointer transition-all duration-200
                          ${isEmpty ? 'bg-muted/20 border-2 border-dashed border-muted-foreground/30' : 'glass-effect neon-border'}
                        `}
                        style={{ aspectRatio: '1' }}
                        onClick={() => piece && movePiece(piece.id)}
                        whileHover={!isEmpty ? { scale: 1.05 } : {}}
                        data-testid={`puzzle-piece-${index}`}
                      >
                        {!isEmpty && piece && (
                          <motion.div
                            className="w-full h-full bg-cover bg-center rounded overflow-hidden"
                            style={{
                              backgroundImage: `url(${puzzleImages[currentPuzzle].url})`,
                              backgroundPosition: `${-piece.correctPosition % 3 * 100}% ${-Math.floor(piece.correctPosition / 3) * 100}%`,
                              backgroundSize: '300% 300%'
                            }}
                            animate={piece.correctPosition === piece.currentPosition ? {
                              boxShadow: [
                                "inset 0 0 10px rgba(0,255,0,0.3)",
                                "inset 0 0 20px rgba(0,255,0,0.5)",
                                "inset 0 0 10px rgba(0,255,0,0.3)"
                              ]
                            } : {}}
                            transition={{ duration: 1, repeat: Infinity }}
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </div>
                
                {/* Victory overlay */}
                <AnimatePresence>
                  {isComplete && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 bg-gradient-neon/20 backdrop-blur-sm rounded-xl flex items-center justify-center"
                    >
                      <motion.div 
                        className="text-center"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <Trophy className="text-6xl text-yellow-400 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold gradient-text">Puzzle Complete!</h3>
                        <p className="text-accent">Solved in {moves} moves</p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Reference image and stats */}
            <div>
              <h3 className="text-xl font-bold gradient-text mb-4 text-center">Reference</h3>
              <motion.div 
                className="w-72 h-72 mx-auto glass-effect rounded-xl neon-border overflow-hidden mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <img 
                  src={puzzleImages[currentPuzzle].url}
                  alt={puzzleImages[currentPuzzle].title}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Puzzle selection */}
              <div className="space-y-4">
                <h4 className="font-semibold text-accent text-center">Choose Puzzle</h4>
                <div className="grid grid-cols-3 gap-2">
                  {puzzleImages.map((puzzle, index) => (
                    <motion.button
                      key={puzzle.id}
                      onClick={() => setCurrentPuzzle(index)}
                      className={`p-2 rounded-lg text-xs transition-all ${
                        currentPuzzle === index 
                          ? 'glass-effect neon-border' 
                          : 'bg-muted/20 hover:bg-muted/30'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      data-testid={`select-puzzle-${puzzle.id}`}
                    >
                      <img 
                        src={puzzle.url}
                        alt={puzzle.title}
                        className="w-full h-16 object-cover rounded mb-1"
                      />
                      <p className="font-medium">{puzzle.title}</p>
                      <p className="text-muted-foreground">{puzzle.difficulty}</p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}