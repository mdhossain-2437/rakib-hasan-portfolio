import { motion } from "framer-motion";
import { useState } from "react";
import { Plane, Camera, Heart, Star, Globe, MapPin, Calendar, Users } from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Silicon Valley",
    country: "USA 🇺🇸",
    purpose: "Tech Innovation Hub",
    priority: "High",
    timeframe: "2025",
    reason: "Learn from tech giants, build startup connections",
    experiences: ["Visit Google HQ", "Stanford University", "Y Combinator Demo Day", "Network with entrepreneurs"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    cost: "$8000",
    saved: 45,
    x: 15,
    y: 35
  },
  {
    id: 2,
    name: "Tokyo",
    country: "Japan 🇯🇵",
    purpose: "Technology & Culture",
    priority: "High",
    timeframe: "2026",
    reason: "Experience cutting-edge tech and disciplined culture",
    experiences: ["Sony Innovation Lab", "Tokyo University", "Robot Cafes", "Tech Startups"],
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    cost: "$6000",
    saved: 30,
    x: 85,
    y: 25
  },
  {
    id: 3,
    name: "Singapore",
    country: "Singapore 🇸🇬",
    purpose: "Smart City Learning",
    priority: "Medium",
    timeframe: "2025",
    reason: "Study smart city implementation and fintech innovation",
    experiences: ["NUS Campus", "Gardens by the Bay", "Fintech Hub", "Government Innovation"],
    image: "https://images.unsplash.com/photo-1505455184862-554165e5f6ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    cost: "$4000",
    saved: 60,
    x: 70,
    y: 65
  },
  {
    id: 4,
    name: "London",
    country: "UK 🇬🇧",
    purpose: "Academic Excellence",
    priority: "High",
    timeframe: "2027",
    reason: "Pursue advanced studies, research opportunities",
    experiences: ["Oxford University", "Cambridge Visit", "Tech London", "Innovation Labs"],
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    cost: "$12000",
    saved: 25,
    x: 45,
    y: 20
  },
  {
    id: 5,
    name: "Seoul",
    country: "South Korea 🇰🇷",
    purpose: "Gaming & Entertainment Tech",
    priority: "Medium",
    timeframe: "2026",
    reason: "Learn from gaming industry and entertainment technology",
    experiences: ["Samsung HQ", "Gaming Studios", "KAIST University", "K-Pop Industry"],
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    cost: "$5500",
    saved: 35,
    x: 80,
    y: 30
  },
  {
    id: 6,
    name: "Dubai",
    country: "UAE 🇦🇪",
    purpose: "Innovation & Luxury Tech",
    priority: "Low",
    timeframe: "2028",
    reason: "Experience luxury tech and smart city innovations",
    experiences: ["Burj Khalifa", "Innovation District", "AI Hub", "Expo City"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    cost: "$7000",
    saved: 20,
    x: 55,
    y: 45
  }
];

export default function DreamDestinations() {
  const [selectedDestination, setSelectedDestination] = useState<number | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="dream-destinations-title"
        >
          Dream Destinations
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          My travel bucket list for learning, growth, and global connections
        </motion.p>

        <div className="max-w-6xl mx-auto">
          {/* Interactive world map */}
          <motion.div 
            className="relative glass-effect rounded-2xl neon-border p-8 mb-12 aspect-video overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {/* World map background */}
            <div className="absolute inset-0 opacity-10">
              <svg viewBox="0 0 800 400" className="w-full h-full">
                <motion.path
                  d="M100,100 Q200,80 300,90 Q400,85 500,95 Q600,90 700,100 Q750,150 700,200 Q600,210 500,205 Q400,215 300,210 Q200,220 100,200 Q50,150 100,100 Z"
                  stroke="hsl(var(--accent))"
                  strokeWidth="2"
                  fill="hsl(var(--primary) / 0.1)"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 4, delay: 1 }}
                  viewport={{ once: true }}
                />
              </svg>
            </div>

            {/* Destination pins */}
            {destinations.map((dest, index) => (
              <motion.div
                key={dest.id}
                className="absolute cursor-pointer group"
                style={{ 
                  left: `${dest.x}%`, 
                  top: `${dest.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 1.2 + index * 0.2,
                  type: "spring",
                  stiffness: 200
                }}
                viewport={{ once: true }}
                onClick={() => setSelectedDestination(selectedDestination === dest.id ? null : dest.id)}
                data-testid={`destination-pin-${dest.id}`}
              >
                {/* Pin */}
                <motion.div
                  className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${
                    dest.priority === 'High' ? 'from-red-500 to-red-700' :
                    dest.priority === 'Medium' ? 'from-yellow-500 to-yellow-700' :
                    'from-blue-500 to-blue-700'
                  } shadow-lg`}
                  whileHover={{ scale: 1.3, y: -5 }}
                  animate={{
                    boxShadow: [
                      "0 0 10px rgba(255,255,255,0.3)",
                      "0 0 20px hsl(var(--accent) / 0.8)",
                      "0 0 10px rgba(255,255,255,0.3)"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                >
                  <Plane className="text-white text-sm" />
                </motion.div>

                {/* Ripple effect */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary"
                  animate={{ scale: [1, 2.5], opacity: [1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.8 }}
                />

                {/* Destination info tooltip */}
                <motion.div
                  className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 glass-effect px-3 py-2 rounded-lg neon-border opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
                >
                  <p className="text-xs font-medium">{dest.name}</p>
                  <p className="text-xs text-accent">{dest.timeframe}</p>
                </motion.div>
              </motion.div>
            ))}

            {/* Selected destination detail */}
            {selectedDestination && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute bottom-4 right-4 w-80 glass-effect rounded-lg neon-border p-4"
                data-testid={`destination-detail-${selectedDestination}`}
              >
                {(() => {
                  const dest = destinations.find(d => d.id === selectedDestination);
                  if (!dest) return null;

                  return (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold gradient-text">{dest.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          dest.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                          dest.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-blue-500/20 text-blue-400'
                        }`}>
                          {dest.priority} Priority
                        </span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">{dest.reason}</p>
                      
                      <div className="text-xs space-y-1 mb-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Budget:</span>
                          <span className="text-accent">{dest.cost}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Saved:</span>
                          <span className="text-green-400">{dest.saved}%</span>
                        </div>
                      </div>

                      <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden mb-3">
                        <motion.div 
                          className="h-full bg-gradient-neon"
                          initial={{ width: 0 }}
                          animate={{ width: `${dest.saved}%` }}
                          transition={{ duration: 1.5 }}
                        />
                      </div>

                      <p className="text-xs text-muted-foreground">
                        {dest.experiences.length} planned experiences
                      </p>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </motion.div>

          {/* Travel statistics */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            viewport={{ once: true }}
          >
            {[
              { label: "Dream Destinations", value: destinations.length, icon: MapPin },
              { label: "Countries to Visit", value: Array.from(new Set(destinations.map(d => d.country))).length, icon: Globe },
              { label: "High Priority", value: destinations.filter(d => d.priority === 'High').length, icon: Star },
              { label: "Total Budget", value: "$42.5K", icon: Heart }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center glass-effect p-4 rounded-lg neon-border"
                whileHover={{ scale: 1.05, y: -5 }}
                data-testid={`destination-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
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