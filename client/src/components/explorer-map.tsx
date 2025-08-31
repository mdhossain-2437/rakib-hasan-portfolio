import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Camera, Star, Trophy, Users, Coffee, Heart, Plane } from "lucide-react";

const bangladeshPlaces = [
  {
    id: 1,
    name: "Dhaka",
    nameBn: "ঢাকা",
    type: "Home",
    x: 60,
    y: 45,
    icon: Heart,
    color: "text-red-400",
    story: "My beloved hometown - where dreams take root",
    visited: true,
    memories: ["Family gatherings", "Street food adventures", "First coding workshop"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: 2,
    name: "Cox's Bazar",
    nameBn: "কক্সবাজার",
    type: "Achievement",
    x: 75,
    y: 85,
    icon: Trophy,
    color: "text-blue-400",
    story: "Won my first national debate here",
    visited: true,
    memories: ["Beach sunrise", "Victory celebration", "Making new friends"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: 3,
    name: "Sylhet",
    nameBn: "সিলেট",
    type: "Education",
    x: 80,
    y: 25,
    icon: Users,
    color: "text-green-400",
    story: "University conference - presented my research",
    visited: true,
    memories: ["Tea gardens", "Research presentation", "Meeting professors"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: 4,
    name: "Chittagong",
    nameBn: "চট্টগ্রাম",
    type: "Competition",
    x: 70,
    y: 70,
    icon: Star,
    color: "text-yellow-400",
    story: "Science fair victory - proudest moment",
    visited: true,
    memories: ["Port city vibes", "Science exhibition", "Local cuisine"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: 5,
    name: "Rajshahi",
    nameBn: "রাজশাহী",
    type: "Cultural",
    x: 40,
    y: 35,
    icon: Coffee,
    color: "text-orange-400",
    story: "Cultural exchange program",
    visited: true,
    memories: ["Mango orchards", "Cultural programs", "Historical sites"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: 6,
    name: "Khulna",
    nameBn: "খুলনা",
    type: "Adventure",
    x: 50,
    y: 60,
    icon: Camera,
    color: "text-purple-400",
    story: "Sundarbans expedition - nature's classroom",
    visited: true,
    memories: ["Mangrove forests", "Tiger spotting", "Boat journey"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: 7,
    name: "Rangpur",
    nameBn: "রংপুর",
    type: "Future",
    x: 45,
    y: 15,
    icon: Plane,
    color: "text-cyan-400",
    story: "Want to visit for agricultural innovation conference",
    visited: false,
    memories: [],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: 8,
    name: "Barisal",
    nameBn: "বরিশাল",
    type: "Future",
    x: 55,
    y: 55,
    icon: Plane,
    color: "text-teal-400",
    story: "Planning to visit for river cruise and cultural exploration",
    visited: false,
    memories: [],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  }
];

export default function ExplorerMap() {
  const [selectedPlace, setSelectedPlace] = useState<number | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="explorer-map-title"
        >
          Bangladesh Explorer
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16 bengali-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          আমার দেশ ভ্রমণের স্মৃতি • My journey across beautiful Bangladesh
        </motion.p>

        {/* Interactive Map of Bangladesh */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div 
            className="relative glass-effect rounded-2xl neon-border p-8 aspect-video"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {/* Bangladesh map outline (simplified) */}
            <svg 
              viewBox="0 0 400 300" 
              className="w-full h-full absolute inset-0 opacity-20"
            >
              <motion.path
                d="M50,50 Q200,40 350,60 Q360,150 340,240 Q200,260 60,250 Q40,150 50,50 Z"
                stroke="hsl(var(--accent))"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 3, delay: 1 }}
                viewport={{ once: true }}
              />
            </svg>

            {/* Place markers */}
            {bangladeshPlaces.map((place, index) => (
              <motion.div
                key={place.id}
                className="absolute cursor-pointer group"
                style={{ 
                  left: `${place.x}%`, 
                  top: `${place.y}%`,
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
                onClick={() => setSelectedPlace(selectedPlace === place.id ? null : place.id)}
                data-testid={`map-pin-${place.id}`}
              >
                {/* Pin */}
                <motion.div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center
                    ${place.visited 
                      ? 'bg-gradient-neon shadow-lg' 
                      : 'bg-gray-600 border-2 border-gray-400'
                    }
                  `}
                  whileHover={{ scale: 1.2, y: -2 }}
                  animate={place.visited ? {
                    boxShadow: [
                      "0 0 10px hsl(var(--primary) / 0.5)",
                      "0 0 20px hsl(var(--accent) / 0.8)",
                      "0 0 10px hsl(var(--primary) / 0.5)"
                    ]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <place.icon className={`${place.color} text-sm`} />
                </motion.div>

                {/* Ripple effect for visited places */}
                {place.visited && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary"
                    animate={{ scale: [1, 2], opacity: [1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  />
                )}

                {/* Place name tooltip */}
                <motion.div
                  className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 glass-effect px-3 py-1 rounded-lg neon-border opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
                  initial={{ y: 10, scale: 0.8 }}
                  whileInView={{ y: 0, scale: 1 }}
                  transition={{ delay: 1.5 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className="text-xs font-medium">{place.name}</p>
                  <p className="text-xs text-accent bengali-text">{place.nameBn}</p>
                </motion.div>
              </motion.div>
            ))}

            {/* Selected place detail */}
            {selectedPlace && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute bottom-4 right-4 w-80 glass-effect rounded-lg neon-border p-4"
                data-testid={`place-detail-${selectedPlace}`}
              >
                {(() => {
                  const place = bangladeshPlaces.find(p => p.id === selectedPlace);
                  if (!place) return null;

                  return (
                    <div>
                      <div className="flex items-center space-x-3 mb-3">
                        <place.icon className={`${place.color} text-xl`} />
                        <div>
                          <h3 className="font-bold gradient-text">{place.name}</h3>
                          <p className="text-xs text-accent bengali-text">{place.nameBn}</p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">{place.story}</p>
                      
                      {place.visited && place.memories.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-accent mb-2">Memories:</p>
                          <div className="space-y-1">
                            {place.memories.map((memory, i) => (
                              <motion.p 
                                key={i}
                                className="text-xs text-muted-foreground"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                              >
                                • {memory}
                              </motion.p>
                            ))}
                          </div>
                        </div>
                      )}

                      {!place.visited && (
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Plane size={12} />
                          <span>Future destination</span>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Travel statistics */}
        <motion.div 
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          {[
            { 
              label: "Places Visited", 
              value: bangladeshPlaces.filter(p => p.visited).length, 
              total: bangladeshPlaces.length,
              icon: MapPin,
              color: "text-green-400"
            },
            { 
              label: "Divisions Explored", 
              value: 6, 
              total: 8,
              icon: Trophy,
              color: "text-yellow-400"
            },
            { 
              label: "Cultural Events", 
              value: 15, 
              total: null,
              icon: Star,
              color: "text-purple-400"
            },
            { 
              label: "Travel Memories", 
              value: bangladeshPlaces.reduce((sum, p) => sum + p.memories.length, 0), 
              total: null,
              icon: Camera,
              color: "text-blue-400"
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center glass-effect p-4 rounded-lg neon-border group"
              whileHover={{ scale: 1.05, y: -5 }}
              data-testid={`explorer-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
              >
                <stat.icon className={`mx-auto text-2xl ${stat.color} mb-2`} />
              </motion.div>
              <motion.div 
                className="text-2xl font-bold gradient-text"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {stat.value}{stat.total ? `/${stat.total}` : ''}
              </motion.div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bangladesh flag colors animation */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-4 glass-effect px-6 py-3 rounded-full neon-border">
            <motion.div 
              className="w-4 h-4 bg-green-600 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-sm font-medium gradient-text">Proudly Bangladeshi</span>
            <motion.div 
              className="w-4 h-4 bg-red-600 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}