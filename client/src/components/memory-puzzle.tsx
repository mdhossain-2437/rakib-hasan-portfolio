import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shuffle } from "lucide-react";
import { Button } from "./ui/button";

interface Card {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

// Difficulty levels with corresponding grid sizes and time limits
const DIFFICULTY_LEVELS = {
  easy: { gridSize: 4, timeLimit: 120, matchBonus: 100 },
  medium: { gridSize: 6, timeLimit: 180, matchBonus: 150 },
  hard: { gridSize: 8, timeLimit: 240, matchBonus: 200 },
};

const CARD_SYMBOLS = [
  "🌟",
  "🎨",
  "🎭",
  "🎮",
  "🎲",
  "🎯",
  "🎪",
  "🎨",
  "🎭",
  "🎮",
  "🎲",
  "🎯",
  "🎪",
  "🌟",
  "🎨",
  "🎭",
  "🎮",
  "🎲",
  "🎯",
  "🎪",
  "🌟",
  "🎨",
  "🎭",
  "🎮",
  "🎲",
  "🎯",
  "🎪",
  "🌟",
  "🎨",
  "🎭",
  "🎮",
  "🎲",
];

// AI difficulty adjustment based on player performance
function calculateAIDifficulty(
  moveHistory: number[],
  timeHistory: number[]
): number {
  if (moveHistory.length === 0) return 0.5; // Default middle difficulty

  const avgMoves = moveHistory.reduce((a, b) => a + b) / moveHistory.length;
  const avgTime = timeHistory.reduce((a, b) => a + b) / timeHistory.length;

  // Normalize values between 0 and 1
  const moveScore = Math.min(1, avgMoves / 30); // Assume 30 moves is high
  const timeScore = Math.min(1, avgTime / 180); // Assume 3 minutes is high

  // Combined score weighted towards recent performance
  return moveScore * 0.6 + timeScore * 0.4;
}

export function MemoryPuzzle() {
  const [difficulty, setDifficulty] = useState("easy");
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [timeRemaining, setTimeRemaining] = useState<number>(120);
  const [score, setScore] = useState<number>(0);
  const [moveHistory, setMoveHistory] = useState<number[]>([]);
  const [timeHistory, setTimeHistory] = useState<number[]>([]);
  const [aiDifficulty, setAIDifficulty] = useState<number>(0.5);

  // Initialize game with AI-adjusted difficulty
  const initializeGame = useCallback(() => {
    const level =
      DIFFICULTY_LEVELS[difficulty as keyof typeof DIFFICULTY_LEVELS];
    const gridSize = level.gridSize;
    const pairs = (gridSize * gridSize) / 2;

    // Select symbols based on AI difficulty
    const symbols = CARD_SYMBOLS.slice(0, pairs);
    const duplicatedSymbols = [...symbols, ...symbols];

    // Shuffle with AI bias
    const shuffledCards = duplicatedSymbols
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }))
      .sort(() => {
        // Add AI bias to shuffle based on difficulty
        const randomFactor = Math.random();
        const aiBias = aiDifficulty * 0.3; // 30% maximum bias
        return randomFactor + (Math.random() > 0.5 ? aiBias : -aiBias);
      });

    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setTimeRemaining(level.timeLimit);
    setScore(0);
    setGameStarted(true);
  }, [difficulty, aiDifficulty]);

  // Handle card flips with AI assistance
  const handleCardClick = (cardId: number) => {
    if (!gameStarted) return;
    if (flippedCards.length === 2) return;
    if (cards[cardId].isFlipped || cards[cardId].isMatched) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    const newCards = [...cards];
    newCards[cardId].isFlipped = true;
    setCards(newCards);

    if (newFlippedCards.length === 2) {
      setMoves((m) => m + 1);

      // Check for match
      const [firstCard, secondCard] = newFlippedCards;
      if (cards[firstCard].value === cards[secondCard].value) {
        setTimeout(() => {
          const updatedCards = [...cards];
          updatedCards[firstCard].isMatched = true;
          updatedCards[secondCard].isMatched = true;
          setCards(updatedCards);
          setMatchedPairs((m) => m + 1);
          setFlippedCards([]);

          // Update score with time bonus
          const timeBonus = Math.floor(timeRemaining / 10);
          const level =
            DIFFICULTY_LEVELS[difficulty as keyof typeof DIFFICULTY_LEVELS];
          setScore((s) => s + level.matchBonus + timeBonus);
        }, 500);
      } else {
        // Unflip cards after delay
        setTimeout(() => {
          const updatedCards = [...cards];
          updatedCards[firstCard].isFlipped = false;
          updatedCards[secondCard].isFlipped = false;
          setCards(updatedCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Game timer
  useEffect(() => {
    if (!gameStarted || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((t) => {
        if (t <= 1) {
          setGameStarted(false);
          clearInterval(timer);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, timeRemaining]);

  // Update AI difficulty based on performance
  useEffect(() => {
    if (!gameStarted && moves > 0) {
      setMoveHistory((prev) => [...prev, moves]);
      setTimeHistory((prev) => [
        ...prev,
        DIFFICULTY_LEVELS[difficulty as keyof typeof DIFFICULTY_LEVELS]
          .timeLimit - timeRemaining,
      ]);
      const newDifficulty = calculateAIDifficulty(moveHistory, timeHistory);
      setAIDifficulty(newDifficulty);
    }
  }, [gameStarted, moves, difficulty, timeRemaining]);

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">
            Memory Challenge
          </h2>
          <p className="text-muted-foreground">
            Match pairs within the time limit
          </p>
        </div>

        <div className="flex gap-4 items-center">
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Time</p>
            <p className="text-xl font-bold text-foreground">
              {timeRemaining}s
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Score</p>
            <p className="text-xl font-bold text-foreground">{score}</p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => initializeGame()}
            className="ml-4"
          >
            <Shuffle className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        className={`grid gap-4 w-full aspect-square
        ${
          difficulty === "easy"
            ? "grid-cols-4"
            : difficulty === "medium"
            ? "grid-cols-6"
            : "grid-cols-8"
        }
      `}
      >
        <AnimatePresence>
          {cards.map((card) => (
            <motion.div
              key={card.id}
              className={`
                relative aspect-square cursor-pointer
                ${card.isMatched ? "pointer-events-none" : ""}
              `}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleCardClick(card.id)}
            >
              <motion.div
                className="absolute inset-0 bg-card rounded-xl shadow-lg"
                initial={false}
                animate={{
                  rotateY: card.isFlipped ? 180 : 0,
                }}
                transition={{ duration: 0.6 }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-4xl backface-hidden">
                  ?
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-4xl backface-hidden [transform:rotateY(180deg)]">
                  {card.value}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {!gameStarted && (
        <motion.div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="bg-card p-6 rounded-xl shadow-xl text-center max-w-md mx-4">
            <h3 className="text-2xl font-bold mb-4">
              {moves === 0 ? "Ready to Play?" : "Game Over!"}
            </h3>
            {moves > 0 && (
              <div className="mb-6 space-y-2">
                <p className="text-lg">Final Score: {score}</p>
                <p className="text-muted-foreground">Moves: {moves}</p>
              </div>
            )}
            <div className="flex gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => setDifficulty("easy")}
                className={difficulty === "easy" ? "ring-2 ring-primary" : ""}
              >
                Easy
              </Button>
              <Button
                variant="outline"
                onClick={() => setDifficulty("medium")}
                className={difficulty === "medium" ? "ring-2 ring-primary" : ""}
              >
                Medium
              </Button>
              <Button
                variant="outline"
                onClick={() => setDifficulty("hard")}
                className={difficulty === "hard" ? "ring-2 ring-primary" : ""}
              >
                Hard
              </Button>
            </div>
            <Button className="mt-6 w-full" onClick={initializeGame}>
              {moves === 0 ? "Start Game" : "Play Again"}
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
