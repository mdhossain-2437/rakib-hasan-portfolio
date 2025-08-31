import { motion } from "framer-motion";
import { useState } from "react";
import { Heart, Globe, Star, BookOpen, Lightbulb, Target, Code, Users } from "lucide-react";

const inspirations = [
  {
    id: 1,
    name: "Dr. Muhammad Yunus",
    title: "Social Entrepreneur",
    country: "Bangladesh 🇧🇩",
    quote: "I believe that we can create a poverty-free world because poverty is not created by poor people.",
    achievement: "Nobel Peace Prize Winner, Microcredit Pioneer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    inspiration: "Taught me that business can be a force for social good",
    category: "Social Impact",
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 2,
    name: "Sundar Pichai",
    title: "CEO of Google",
    country: "India 🇮🇳",
    quote: "A person who is happy is not because everything is right in his life, he is happy because his attitude towards everything in his life is right.",
    achievement: "Leading global technology innovation",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    inspiration: "Shows that South Asians can lead global tech companies",
    category: "Technology",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 3,
    name: "Malala Yousafzai",
    title: "Education Activist",
    country: "Pakistan 🇵🇰",
    quote: "One child, one teacher, one book, one pen can change the world.",
    achievement: "Youngest Nobel Prize laureate",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    inspiration: "Courage to fight for education despite all odds",
    category: "Education",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 4,
    name: "Elon Musk",
    title: "Entrepreneur & Innovator",
    country: "South Africa/USA 🚀",
    quote: "When something is important enough, you do it even if the odds are not in your favor.",
    achievement: "Revolutionary entrepreneur in multiple industries",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    inspiration: "Bold vision and relentless execution inspire my entrepreneurial dreams",
    category: "Innovation",
    color: "from-orange-500 to-red-500"
  },
  {
    id: 5,
    name: "Dr. APJ Abdul Kalam",
    title: "Scientist & President",
    country: "India 🇮🇳",
    quote: "Dream is not that which you see while sleeping, it is something that does not let you sleep.",
    achievement: "People's President, Space Scientist",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    inspiration: "Proves that science and humility can change a nation",
    category: "Science",
    color: "from-indigo-500 to-purple-500"
  },
  {
    id: 6,
    name: "Tim Berners-Lee",
    title: "Inventor of World Wide Web",
    country: "United Kingdom 🇬🇧",
    quote: "The web was designed to be decentralized so that everybody could participate.",
    achievement: "Created the foundation of modern internet",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    inspiration: "Technology should empower humanity, not control it",
    category: "Technology",
    color: "from-cyan-500 to-teal-500"
  }
];

export default function GlobalInspiration() {
  const [selectedPerson, setSelectedPerson] = useState<number | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="inspiration-wall-title"
        >
          Global Inspiration Wall
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Leaders and visionaries who shape my worldview
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {inspirations.map((person, index) => (
            <motion.div
              key={person.id}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => setSelectedPerson(selectedPerson === person.id ? null : person.id)}
              data-testid={`inspiration-card-${person.id}`}
            >
              <motion.div 
                className={`glass-effect rounded-xl neon-border p-6 text-center relative overflow-hidden bg-gradient-to-br ${person.color} bg-opacity-5`}
                animate={selectedPerson === person.id ? {
                  boxShadow: [
                    "0 0 20px hsl(var(--primary) / 0.5)",
                    "0 0 40px hsl(var(--accent) / 0.8)",
                    "0 0 20px hsl(var(--primary) / 0.5)"
                  ]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {/* Profile image */}
                <motion.div 
                  className="relative mb-4"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                >
                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden neon-border">
                    <img 
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Floating heart */}
                  <motion.div
                    className="absolute -top-2 -right-2 text-red-400"
                    animate={{ 
                      scale: [1, 1.3, 1],
                      rotate: [0, 15, -15, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    <Heart size={16} className="fill-current" />
                  </motion.div>
                </motion.div>

                <h3 className="font-bold gradient-text text-lg mb-1">{person.name}</h3>
                <p className="text-sm text-accent mb-2">{person.title}</p>
                <p className="text-xs text-muted-foreground mb-4">{person.country}</p>

                {/* Quote preview */}
                <motion.blockquote 
                  className="text-xs italic text-muted-foreground mb-4 line-clamp-3"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.8 }}
                >
                  "{person.quote.length > 100 ? person.quote.substring(0, 100) + '...' : person.quote}"
                </motion.blockquote>

                {/* Category badge */}
                <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-semibold">
                  {person.category}
                </span>

                {/* Expanded content */}
                {selectedPerson === person.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-border/50 text-left"
                  >
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-accent text-sm mb-1">Achievement:</h4>
                        <p className="text-xs text-muted-foreground">{person.achievement}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-accent text-sm mb-1">Why They Inspire Me:</h4>
                        <p className="text-xs text-muted-foreground">{person.inspiration}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-accent text-sm mb-1">Full Quote:</h4>
                        <blockquote className="text-xs italic text-muted-foreground border-l-2 border-accent pl-2">
                          "{person.quote}"
                        </blockquote>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Inspiration metrics */}
        <motion.div 
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          {[
            { label: "Role Models", value: inspirations.length, icon: Users },
            { label: "Countries", value: Array.from(new Set(inspirations.map(p => p.country.split(' ')[0]))).length, icon: Globe },
            { label: "Categories", value: Array.from(new Set(inspirations.map(p => p.category))).length, icon: Star },
            { label: "Books About Them", value: 12, icon: BookOpen }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center glass-effect p-4 rounded-lg neon-border"
              whileHover={{ scale: 1.05, y: -5 }}
              data-testid={`inspiration-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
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

        {/* Inspirational quote rotator */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect p-6 rounded-xl neon-border max-w-2xl mx-auto">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="mb-4"
            >
              <Lightbulb className="text-3xl text-accent mx-auto" />
            </motion.div>
            <h3 className="text-lg font-bold gradient-text mb-4">Daily Inspiration</h3>
            <motion.blockquote 
              className="text-muted-foreground italic mb-2"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              "Success is not about reaching the destination, it's about inspiring others to start their own journey."
            </motion.blockquote>
            <cite className="text-xs text-accent">— Inspired by all my role models</cite>
          </div>
        </motion.div>
      </div>
    </section>
  );
}