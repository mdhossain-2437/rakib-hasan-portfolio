import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Coffee,
  Clock,
  Users,
  Volume2,
  Lightbulb,
  Target,
  Award,
  Play,
  Pause,
  SkipForward,
  Music,
  Edit3,
  Save,
  X,
  CheckCircle,
  Trophy,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface Note {
  id: string;
  content: string;
  timestamp: string;
  category: string;
}

interface StudyStreak {
  current: number;
  longest: number;
  lastStudyDate: string;
  history: { date: string; duration: number }[];
}

const POMODORO_WORK = 25 * 60; // 25 minutes
const POMODORO_BREAK = 5 * 60; // 5 minutes
const POMODORO_LONG_BREAK = 15 * 60; // 15 minutes

const studyMusic = [
  { id: 1, name: "Lo-Fi Focus", url: "/music/lofi-focus.mp3" },
  { id: 2, name: "Nature Sounds", url: "/music/nature.mp3" },
  { id: 3, name: "Classical Piano", url: "/music/piano.mp3" },
  { id: 4, name: "Rain Ambience", url: "/music/rain.mp3" },
];

const studyModes = [
  {
    id: 1,
    name: "Deep Focus",
    duration: 90,
    description: "Intense concentration for complex topics",
    color: "from-blue-500 to-cyan-500",
    icon: Target,
  },
  {
    id: 2,
    name: "Collaborative",
    duration: 60,
    description: "Group study with virtual classmates",
    color: "from-green-500 to-emerald-500",
    icon: Users,
  },
  {
    id: 3,
    name: "Creative Learning",
    duration: 45,
    description: "Visual and interactive study methods",
    color: "from-purple-500 to-pink-500",
    icon: Lightbulb,
  },
  {
    id: 4,
    name: "Revision Session",
    duration: 30,
    description: "Quick review and memory reinforcement",
    color: "from-orange-500 to-red-500",
    icon: BookOpen,
  },
];

const studyTools = [
  { name: "Pomodoro Timer", active: true, icon: Clock },
  { name: "Focus Music", active: false, icon: Volume2 },
  { name: "Study Notes", active: true, icon: BookOpen },
  { name: "Brain Breaks", active: false, icon: Coffee },
];

export default function VirtualStudyRoom() {
  const { toast } = useToast();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Study mode states
  const [selectedMode, setSelectedMode] = useState(0);
  const [isStudying, setIsStudying] = useState(false);
  const [studyTime, setStudyTime] = useState(0);
  const [sessionCount, setSessionCount] = useState(0);

  // Pomodoro states
  const [pomodoroTime, setPomodoroTime] = useState(POMODORO_WORK);
  const [isPomodoro, setIsPomodoro] = useState(false);
  const [pomodoroPhase, setPomodoroPhase] = useState<
    "work" | "break" | "longBreak"
  >("work");
  const [pomodoroCount, setPomodoroCount] = useState(0);

  // Music player states
  const [currentMusic, setCurrentMusic] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Notes states
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState("");
  const [isEditingNote, setIsEditingNote] = useState(false);

  // Streak tracking
  const [streak, setStreak] = useState<StudyStreak>({
    current: 0,
    longest: 0,
    lastStudyDate: "",
    history: [],
  });

  // Study timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isStudying) {
      timer = setInterval(() => {
        setStudyTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isStudying]);

  // Pomodoro timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPomodoro) {
      timer = setInterval(() => {
        setPomodoroTime((prev) => {
          if (prev <= 1) {
            handlePomodoroPhaseComplete();
            return pomodoroPhase === "work"
              ? pomodoroCount % 4 === 0
                ? POMODORO_LONG_BREAK
                : POMODORO_BREAK
              : POMODORO_WORK;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPomodoro, pomodoroPhase]);

  // Streak tracking
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    if (isStudying && streak.lastStudyDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const wasYesterday =
        streak.lastStudyDate === yesterday.toISOString().split("T")[0];

      setStreak((prev) => ({
        ...prev,
        current: wasYesterday ? prev.current + 1 : 1,
        longest: Math.max(prev.longest, wasYesterday ? prev.current + 1 : 1),
        lastStudyDate: today,
        history: [...prev.history, { date: today, duration: 0 }],
      }));
    }
  }, [isStudying]);

  const startStudySession = () => {
    setIsStudying(true);
    setStudyTime(0);
    setSessionCount((prev) => prev + 1);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handlePomodoroPhaseComplete = () => {
    const newPhase =
      pomodoroPhase === "work"
        ? pomodoroCount % 4 === 3
          ? "longBreak"
          : "break"
        : "work";

    if (pomodoroPhase === "work") {
      setPomodoroCount((prev) => prev + 1);
      toast({
        title: "Pomodoro Complete! 🎉",
        description: `Time for a ${
          newPhase === "longBreak" ? "long break" : "short break"
        }!`,
      });
    } else {
      toast({
        title: "Break Complete! 💪",
        description: "Let's get back to work!",
      });
    }

    setPomodoroPhase(newPhase);
  };

  const togglePomodoro = () => {
    setIsPomodoro(!isPomodoro);
    if (!isPomodoro) {
      setPomodoroTime(POMODORO_WORK);
      setPomodoroPhase("work");
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const changeMusic = (next: boolean) => {
    const newIndex = next
      ? (currentMusic + 1) % studyMusic.length
      : (currentMusic - 1 + studyMusic.length) % studyMusic.length;

    setCurrentMusic(newIndex);
    if (isPlaying && audioRef.current) {
      audioRef.current.src = studyMusic[newIndex].url;
      audioRef.current.play();
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const addNote = () => {
    if (!currentNote.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      content: currentNote,
      timestamp: new Date().toISOString(),
      category: studyModes[selectedMode].name,
    };

    setNotes((prev) => [...prev, newNote]);
    setCurrentNote("");
    setIsEditingNote(false);

    toast({
      title: "Note Saved! 📝",
      description: "Your study note has been added successfully.",
    });
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const updateStreak = () => {
    const today = new Date().toISOString().split("T")[0];
    setStreak((prev) => ({
      ...prev,
      history: prev.history.map((day) =>
        day.date === today
          ? { ...day, duration: day.duration + studyTime }
          : day
      ),
    }));
  };

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="study-room-title"
        >
          Virtual Study Room
        </motion.h2>

        <motion.p
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          My personal 3D learning environment for maximum productivity
        </motion.p>

        <div className="max-w-6xl mx-auto">
          {/* 3D Study Room */}
          <motion.div
            className="glass-effect rounded-2xl neon-border p-8 mb-12 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            style={{
              background: isStudying
                ? "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.1))"
                : "rgba(0,0,0,0.3)",
            }}
          >
            {/* Room environment */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
              {/* Desk setup */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-16 bg-gradient-to-t from-amber-800 to-amber-600 rounded-t-lg">
                {/* Laptop */}
                <motion.div
                  className="absolute top-2 left-1/2 transform -translate-x-1/2 w-16 h-10 bg-gray-700 rounded-sm"
                  animate={
                    isStudying
                      ? {
                          boxShadow: [
                            "0 0 10px rgba(59, 130, 246, 0.5)",
                            "0 0 20px rgba(16, 185, 129, 0.5)",
                            "0 0 10px rgba(59, 130, 246, 0.5)",
                          ],
                        }
                      : {}
                  }
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-full h-6 bg-gradient-to-br from-blue-500 to-blue-700 rounded-t-sm"></div>
                </motion.div>

                {/* Books */}
                <div className="absolute top-1 right-2 space-x-1 flex">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-8 bg-gradient-to-t from-red-600 to-red-400 rounded-t-sm"
                      animate={
                        isStudying
                          ? {
                              scale: [1, 1.05, 1],
                            }
                          : {}
                      }
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </div>

                {/* Coffee cup */}
                <motion.div
                  className="absolute top-2 left-2 w-4 h-4 bg-amber-700 rounded-full"
                  animate={
                    isStudying
                      ? {
                          y: [0, -2, 0],
                        }
                      : {}
                  }
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.div
                    className="w-1 h-2 bg-gray-300 opacity-50 absolute top-0 left-1/2 transform -translate-x-1/2"
                    animate={
                      isStudying
                        ? {
                            opacity: [0.3, 0.8, 0.3],
                          }
                        : {}
                    }
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </motion.div>
              </div>

              {/* Ambient lighting */}
              {isStudying && (
                <motion.div
                  className="absolute inset-0 bg-gradient-radial from-blue-500/20 via-transparent to-transparent"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              )}

              {/* Study particles */}
              {isStudying && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(10)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-accent rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -100],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 4,
                        delay: i * 0.4,
                        repeat: Infinity,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Study timer overlay */}
              {isStudying && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute top-4 right-4 glass-effect px-4 py-2 rounded-lg neon-border"
                >
                  <div className="text-center">
                    <Clock className="text-accent mx-auto mb-1" size={16} />
                    <motion.p
                      className="text-lg font-mono font-bold gradient-text"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {formatTime(studyTime)}
                    </motion.p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Study controls and features */}
            <div className="mt-6 space-y-6">
              {/* Mode selection and main controls */}
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  {studyModes.map((mode, index) => (
                    <Button
                      key={mode.id}
                      onClick={() => setSelectedMode(index)}
                      size="sm"
                      className={
                        selectedMode === index
                          ? "bg-gradient-neon"
                          : "glass-effect neon-border bg-transparent"
                      }
                      data-testid={`study-mode-${mode.id}`}
                    >
                      <mode.icon size={14} className="mr-1" />
                      {mode.name}
                    </Button>
                  ))}
                </div>

                <Button
                  onClick={
                    isStudying ? () => setIsStudying(false) : startStudySession
                  }
                  className={
                    isStudying
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-gradient-neon"
                  }
                  data-testid="toggle-study-button"
                >
                  {isStudying ? "End Session" : "Start Studying"}
                </Button>
              </div>

              {/* Pomodoro Timer */}
              <motion.div
                className="glass-effect p-4 rounded-xl space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold gradient-text">
                    Pomodoro Timer
                  </h3>
                  <Button
                    size="sm"
                    onClick={togglePomodoro}
                    className={
                      isPomodoro
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-gradient-neon"
                    }
                  >
                    {isPomodoro ? "Stop" : "Start"} Pomodoro
                  </Button>
                </div>

                <div className="flex items-center justify-center space-x-8">
                  <div className="text-center">
                    <motion.div
                      className="text-3xl font-mono font-bold gradient-text"
                      animate={isPomodoro ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {formatTime(pomodoroTime)}
                    </motion.div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {pomodoroPhase === "work"
                        ? "Focus Time"
                        : pomodoroPhase === "break"
                        ? "Short Break"
                        : "Long Break"}
                    </p>
                  </div>

                  <div className="text-center">
                    <motion.div
                      className="text-2xl font-bold gradient-text"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {pomodoroCount}
                    </motion.div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Pomodoros
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Music Player */}
              <motion.div
                className="glass-effect p-4 rounded-xl space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <audio ref={audioRef} src={studyMusic[currentMusic].url} />

                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold gradient-text">
                    Study Music
                  </h3>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) =>
                        handleVolumeChange(parseFloat(e.target.value))
                      }
                      className="w-20"
                    />
                    <Volume2 className="text-accent" size={16} />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => changeMusic(false)}
                  >
                    Previous
                  </Button>

                  <div className="text-center">
                    <motion.div
                      animate={
                        isPlaying
                          ? {
                              scale: [1, 1.05, 1],
                            }
                          : {}
                      }
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Music className="text-accent mx-auto mb-1" size={24} />
                    </motion.div>
                    <p className="text-sm text-muted-foreground">
                      {studyMusic[currentMusic].name}
                    </p>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => changeMusic(true)}
                  >
                    Next
                  </Button>
                </div>

                <Button
                  className="w-full bg-gradient-neon"
                  onClick={toggleMusic}
                >
                  {isPlaying ? (
                    <Pause size={16} className="mr-2" />
                  ) : (
                    <Play size={16} className="mr-2" />
                  )}
                  {isPlaying ? "Pause Music" : "Play Music"}
                </Button>
              </motion.div>

              {/* Notes Section */}
              <motion.div
                className="glass-effect p-4 rounded-xl space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold gradient-text">
                    Study Notes
                  </h3>
                  <Button
                    size="sm"
                    onClick={() => setIsEditingNote(!isEditingNote)}
                  >
                    <Edit3 size={14} className="mr-1" />
                    {isEditingNote ? "Cancel" : "New Note"}
                  </Button>
                </div>

                <AnimatePresence mode="wait">
                  {isEditingNote && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2"
                    >
                      <Textarea
                        value={currentNote}
                        onChange={(e) => setCurrentNote(e.target.value)}
                        placeholder="Write your study notes here..."
                        className="w-full min-h-[100px]"
                      />
                      <Button
                        onClick={addNote}
                        className="w-full bg-gradient-neon"
                      >
                        <Save size={14} className="mr-1" />
                        Save Note
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {notes.map((note) => (
                    <motion.div
                      key={note.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="glass-effect p-3 rounded-lg relative group"
                    >
                      <p className="text-sm text-foreground">{note.content}</p>
                      <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
                        <span>
                          {new Date(note.timestamp).toLocaleTimeString()}
                        </span>
                        <span>{note.category}</span>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => deleteNote(note.id)}
                      >
                        <X size={14} />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Study statistics */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            viewport={{ once: true }}
          >
            {/* Main stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {
                  label: "Study Sessions",
                  value: sessionCount,
                  icon: Target,
                  description: "Total study sessions completed",
                },
                {
                  label: "Current Streak",
                  value: `${streak.current} days`,
                  icon: Trophy,
                  description: "Consecutive days of studying",
                },
                {
                  label: "Longest Streak",
                  value: `${streak.longest} days`,
                  icon: Award,
                  description: "Your best study streak",
                },
                {
                  label: "Today's Time",
                  value: formatTime(studyTime),
                  icon: Clock,
                  description: "Time studied today",
                },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="glass-effect p-4 rounded-lg neon-border relative group"
                  whileHover={{ scale: 1.05, y: -5 }}
                  data-testid={`study-stat-${stat.label
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                    className="flex justify-center"
                  >
                    <stat.icon className="text-2xl text-accent mb-2" />
                  </motion.div>

                  <motion.div
                    className="text-lg font-bold gradient-text text-center"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  >
                    {stat.value}
                  </motion.div>

                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>

                  {/* Tooltip */}
                  <motion.div
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-card px-3 py-2 rounded-lg shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity w-48"
                    initial={false}
                  >
                    <p className="text-xs text-center">{stat.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Study Calendar */}
            <motion.div
              className="glass-effect p-6 rounded-xl neon-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold gradient-text flex items-center">
                  <Calendar className="mr-2" size={20} />
                  Study History
                </h3>
                <p className="text-sm text-muted-foreground">Last 7 days</p>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {streak.history.slice(-7).map((day, index) => (
                  <motion.div
                    key={day.date}
                    className="aspect-square glass-effect rounded-lg flex flex-col items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                    animate={{
                      backgroundColor:
                        day.duration > 0
                          ? "rgba(var(--primary), 0.2)"
                          : "rgba(var(--muted), 0.1)",
                    }}
                  >
                    <motion.div
                      animate={{ scale: day.duration > 0 ? [1, 1.1, 1] : 1 }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <p className="text-xl font-bold gradient-text">
                        {new Date(day.date).getDate()}
                      </p>
                    </motion.div>
                    <p className="text-xs text-muted-foreground">
                      {day.duration > 0
                        ? `${Math.floor(day.duration / 60)}m`
                        : "-"}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
