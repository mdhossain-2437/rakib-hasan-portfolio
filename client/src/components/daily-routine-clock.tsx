import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Clock, Coffee, BookOpen, Code, Dumbbell, Users, Moon, Sun, Utensils, Gamepad2 } from "lucide-react";

const routineSchedule = [
  { time: "05:30", activity: "Fajr Prayer & Morning Reflection", icon: Sun, color: "text-yellow-400", duration: 30 },
  { time: "06:00", activity: "Morning Exercise & Fresh Air", icon: Dumbbell, color: "text-green-400", duration: 45 },
  { time: "07:00", activity: "Breakfast & Tea Time", icon: Coffee, color: "text-amber-400", duration: 30 },
  { time: "08:00", activity: "University Classes", icon: BookOpen, color: "text-blue-400", duration: 240 },
  { time: "12:30", activity: "Lunch & Social Time", icon: Utensils, color: "text-orange-400", duration: 60 },
  { time: "14:00", activity: "Study & Research", icon: BookOpen, color: "text-purple-400", duration: 180 },
  { time: "17:30", activity: "Coding & Project Work", icon: Code, color: "text-green-400", duration: 120 },
  { time: "20:00", activity: "Dinner & Family Time", icon: Users, color: "text-pink-400", duration: 60 },
  { time: "21:30", activity: "Reading & Reflection", icon: BookOpen, color: "text-cyan-400", duration: 90 },
  { time: "23:00", activity: "Rest & Sleep", icon: Moon, color: "text-indigo-400", duration: 390 }
];

export default function DailyRoutineClock() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentActivity, setCurrentActivity] = useState(routineSchedule[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentTimeString = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;
      
      // Find current activity
      let foundActivity = routineSchedule[0];
      for (let i = routineSchedule.length - 1; i >= 0; i--) {
        if (currentTimeString >= routineSchedule[i].time) {
          foundActivity = routineSchedule[i];
          break;
        }
      }
      setCurrentActivity(foundActivity);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getClockPosition = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes;
    const angle = (totalMinutes / (24 * 60)) * 360 - 90; // -90 to start from top
    return angle;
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
          data-testid="routine-clock-title"
        >
          Daily Rhythm
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          24-hour visualization of my productive lifestyle
        </motion.p>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Clock visualization */}
          <div className="relative">
            <motion.div 
              className="w-80 h-80 mx-auto glass-effect rounded-full neon-border relative"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              {/* Clock face */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                {/* Hour markers */}
                {[...Array(24)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-6 bg-muted-foreground"
                    style={{
                      top: '10px',
                      left: '50%',
                      transformOrigin: '50% 140px',
                      transform: `translateX(-50%) rotate(${i * 15}deg)`
                    }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.5 }}
                    transition={{ delay: 0.8 + i * 0.02 }}
                    viewport={{ once: true }}
                  />
                ))}

                {/* Activity markers */}
                {routineSchedule.map((item, index) => {
                  const angle = getClockPosition(item.time);
                  return (
                    <motion.div
                      key={index}
                      className="absolute w-8 h-8 rounded-full glass-effect neon-border flex items-center justify-center"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-120px) rotate(-${angle}deg)`
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.2 }}
                      data-testid={`clock-marker-${index}`}
                    >
                      <item.icon className={`${item.color} text-sm`} />
                    </motion.div>
                  );
                })}

                {/* Current time indicator */}
                <motion.div
                  className="absolute top-1/2 left-1/2 w-2 h-24 bg-gradient-neon rounded-full origin-bottom"
                  style={{
                    transform: `translate(-50%, -100%) rotate(${getClockPosition(currentTime.toTimeString().slice(0, 5))}deg)`
                  }}
                  animate={{ 
                    boxShadow: [
                      "0 0 10px hsl(var(--primary) / 0.8)",
                      "0 0 20px hsl(var(--accent) / 0.8)",
                      "0 0 10px hsl(var(--primary) / 0.8)"
                    ]
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                />

                {/* Center dot */}
                <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-gradient-neon rounded-full transform -translate-x-1/2 -translate-y-1/2" />
              </div>

              {/* Current time display */}
              <motion.div 
                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 glass-effect px-4 py-2 rounded-full neon-border"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <span className="text-sm font-mono gradient-text">
                  {currentTime.toLocaleTimeString('en-US', { 
                    hour12: false, 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Schedule breakdown */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-6">Current Activity</h3>
            
            {/* Now playing */}
            <motion.div 
              className="glass-effect rounded-xl neon-border p-6 mb-6"
              animate={{
                boxShadow: [
                  "0 0 20px hsl(var(--primary) / 0.3)",
                  "0 0 30px hsl(var(--accent) / 0.5)",
                  "0 0 20px hsl(var(--primary) / 0.3)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex items-center space-x-4">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <currentActivity.icon className={`text-3xl ${currentActivity.color}`} />
                </motion.div>
                <div>
                  <h4 className="font-bold gradient-text text-lg">{currentActivity.activity}</h4>
                  <p className="text-sm text-muted-foreground">
                    {currentActivity.time} • {currentActivity.duration} minutes
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Schedule list */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {routineSchedule.map((item, index) => (
                <motion.div
                  key={index}
                  className={`flex items-center space-x-4 p-3 rounded-lg transition-all ${
                    item === currentActivity 
                      ? 'glass-effect neon-border' 
                      : 'hover:bg-muted/10'
                  }`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                  data-testid={`schedule-item-${index}`}
                >
                  <motion.div
                    animate={item === currentActivity ? {
                      scale: [1, 1.2, 1],
                      rotate: [0, 360]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <item.icon className={`${item.color}`} size={20} />
                  </motion.div>
                  
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.activity}</p>
                    <p className="text-xs text-muted-foreground">{item.duration} minutes</p>
                  </div>
                  
                  <span className="text-xs text-accent font-mono">{item.time}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Productivity stats */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect p-6 rounded-xl neon-border inline-block">
            <h3 className="text-lg font-bold gradient-text mb-4">Daily Productivity</h3>
            <div className="grid grid-cols-3 gap-6 text-sm">
              <div>
                <motion.div 
                  className="text-2xl font-bold text-primary"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  8.5
                </motion.div>
                <p className="text-muted-foreground">Study Hours</p>
              </div>
              <div>
                <motion.div 
                  className="text-2xl font-bold text-accent"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  95%
                </motion.div>
                <p className="text-muted-foreground">Schedule Adherence</p>
              </div>
              <div>
                <motion.div 
                  className="text-2xl font-bold text-primary"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  7.5
                </motion.div>
                <p className="text-muted-foreground">Sleep Hours</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}