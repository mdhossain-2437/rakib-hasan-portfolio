import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Code, Play, Terminal, Cpu, Zap, FileCode, Settings, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const codeSnippets = [
  {
    id: 1,
    title: "AI Student Helper",
    language: "Python",
    code: `def analyze_study_pattern(student_data):
    """AI algorithm to optimize study schedules"""
    efficiency = calculate_efficiency(student_data)
    recommendations = generate_recommendations(efficiency)
    return optimize_schedule(recommendations)

# Making learning smarter for Bangladeshi students`,
    output: "✅ Study efficiency increased by 34%",
    description: "AI-powered study optimization for better learning outcomes"
  },
  {
    id: 2,
    title: "Bangladesh Weather API",
    language: "JavaScript",
    code: `const fetchBangladeshWeather = async (division) => {
  const response = await fetch(\`/api/weather/\${division}\`);
  const weather = await response.json();
  
  return {
    temperature: weather.temp,
    humidity: weather.humidity,
    forecast: weather.forecast,
    advisory: generateFarmingAdvice(weather)
  };
};`,
    output: "🌤️ Weather data loaded successfully",
    description: "Helping farmers with weather predictions"
  },
  {
    id: 3,
    title: "Debate Score Calculator",
    language: "TypeScript",
    code: `interface DebatePerformance {
  argumentation: number;
  delivery: number;
  rebuttal: number;
  evidence: number;
}

const calculateDebateScore = (performance: DebatePerformance): number => {
  const weights = { argumentation: 0.4, delivery: 0.3, rebuttal: 0.2, evidence: 0.1 };
  return Object.entries(performance)
    .reduce((total, [key, value]) => total + value * weights[key], 0);
};`,
    output: "🏆 Final Score: 92.5/100",
    description: "Objective scoring system for debate competitions"
  }
];

export default function CodePlayground() {
  const [selectedCode, setSelectedCode] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const runCode = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 2000);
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
          data-testid="code-playground-title"
        >
          Code Playground
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Live coding demos and interactive programming showcase
        </motion.p>

        <div className="max-w-6xl mx-auto">
          {/* Code tabs */}
          <motion.div 
            className="flex space-x-2 mb-6 overflow-x-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {codeSnippets.map((snippet, index) => (
              <Button
                key={snippet.id}
                onClick={() => setSelectedCode(index)}
                className={`whitespace-nowrap ${
                  selectedCode === index 
                    ? 'bg-gradient-neon' 
                    : 'glass-effect neon-border bg-transparent'
                }`}
                data-testid={`code-tab-${snippet.id}`}
              >
                <FileCode size={16} className="mr-2" />
                {snippet.title}
              </Button>
            ))}
          </motion.div>

          <motion.div 
            className="glass-effect rounded-2xl neon-border overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-3 gap-0">
              {/* Code editor */}
              <div className="md:col-span-2 bg-gray-900 relative">
                {/* Editor header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-700">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-400">
                      {codeSnippets[selectedCode].title}.{codeSnippets[selectedCode].language.toLowerCase()}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-accent">{codeSnippets[selectedCode].language}</span>
                    <Button
                      size="sm"
                      onClick={runCode}
                      disabled={isRunning}
                      className="bg-green-600 hover:bg-green-700"
                      data-testid="run-code-button"
                    >
                      {isRunning ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Settings size={14} />
                        </motion.div>
                      ) : (
                        <Play size={14} />
                      )}
                      {isRunning ? "Running..." : "Run"}
                    </Button>
                  </div>
                </div>

                {/* Code content */}
                <div className="p-4">
                  <motion.pre 
                    className="text-sm font-mono text-gray-300 leading-relaxed overflow-x-auto"
                    key={selectedCode}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <code>{codeSnippets[selectedCode].code}</code>
                  </motion.pre>
                </div>

                {/* Syntax highlighting effect */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{ 
                    background: [
                      "linear-gradient(90deg, transparent 0%, rgba(64, 224, 208, 0.1) 50%, transparent 100%)",
                      "linear-gradient(90deg, transparent 100%, rgba(64, 224, 208, 0.1) 50%, transparent 0%)"
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </div>

              {/* Output panel */}
              <div className="bg-gray-800 p-4">
                <div className="flex items-center space-x-2 mb-4">
                  <Terminal className="text-accent" size={16} />
                  <span className="text-sm font-semibold text-accent">Output</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={isRunning ? 'running' : 'idle'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    {isRunning ? (
                      <div className="space-y-2">
                        <motion.p 
                          className="text-sm text-yellow-400 font-mono"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          Executing code...
                        </motion.p>
                        <div className="flex space-x-1">
                          {[...Array(20)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-1 h-4 bg-accent"
                              animate={{ 
                                height: [4, Math.random() * 16 + 8, 4]
                              }}
                              transition={{
                                duration: 0.5,
                                repeat: Infinity,
                                delay: i * 0.05
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <motion.p 
                          className="text-sm text-green-400 font-mono flex items-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          <CheckCircle size={14} className="mr-2" />
                          {codeSnippets[selectedCode].output}
                        </motion.p>
                        
                        <motion.div 
                          className="mt-4 p-3 bg-gray-700/50 rounded-lg"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          <h4 className="text-xs font-semibold text-accent mb-2">Project Impact:</h4>
                          <p className="text-xs text-muted-foreground">
                            {codeSnippets[selectedCode].description}
                          </p>
                        </motion.div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Programming statistics */}
          <motion.div 
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            viewport={{ once: true }}
          >
            {[
              { label: "Lines of Code", value: "50K+", icon: Code },
              { label: "Languages", value: "8", icon: FileCode },
              { label: "Projects", value: "24", icon: Cpu },
              { label: "Contributions", value: "156", icon: Zap }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center glass-effect p-4 rounded-lg neon-border"
                whileHover={{ scale: 1.05, y: -5 }}
                data-testid={`code-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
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