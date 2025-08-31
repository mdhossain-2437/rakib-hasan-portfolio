import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Heart,
  Globe,
  BookOpen,
  Camera,
  Info,
  Coffee,
  Users,
  Landmark,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

// Initialize Mapbox with access token from environment variable
const token = import.meta.env.VITE_MAPBOX_TOKEN;
console.log("Available env variables:", import.meta.env);
console.log("Mapbox token:", token);
if (!token) {
  console.error("Mapbox token not found in environment variables");
}
mapboxgl.accessToken = token || "";

interface Location {
  name: string;
  coordinates: [number, number];
  description: string;
  category: string;
  images: string[];
}

const FEATURED_LOCATIONS: Location[] = [
  {
    name: "Cox's Bazar",
    coordinates: [92.0597, 21.4272],
    description: "World's longest natural sea beach stretching 120 kilometers.",
    category: "natural",
    images: ["/images/coxs-bazar-1.jpg", "/images/coxs-bazar-2.jpg"],
  },
  {
    name: "Sundarbans",
    coordinates: [89.5506, 22.3095],
    description: "World's largest mangrove forest and home to Bengal tigers.",
    category: "natural",
    images: ["/images/sundarbans-1.jpg", "/images/sundarbans-2.jpg"],
  },
  {
    name: "Ahsan Manzil",
    coordinates: [90.4125, 23.7083],
    description: "Historic palace showcasing Bengali architecture.",
    category: "historical",
    images: ["/images/ahsan-manzil-1.jpg", "/images/ahsan-manzil-2.jpg"],
  },
  {
    name: "Lalbagh Fort",
    coordinates: [90.387, 23.7186],
    description: "17th-century Mughal fort complex with gardens and tombs.",
    category: "historical",
    images: ["/images/lalbagh-fort-1.jpg", "/images/lalbagh-fort-2.jpg"],
  },
  {
    name: "Star Kabab",
    coordinates: [90.4125, 23.7938],
    description: "Famous for authentic Bangladeshi kebabs and biryanis.",
    category: "cultural",
    images: ["/images/star-kabab-1.jpg", "/images/star-kabab-2.jpg"],
  },
  {
    name: "Jatra Biroti",
    coordinates: [90.4151, 23.7925],
    description: "Cultural hub featuring live music and art exhibitions.",
    category: "cultural",
    images: ["/images/jatra-biroti-1.jpg", "/images/jatra-biroti-2.jpg"],
  },
  {
    name: "Srimangal",
    coordinates: [91.7337, 24.3065],
    description: "Tea capital of Bangladesh with stunning tea gardens.",
    category: "natural",
    images: ["/images/srimangal-1.jpg", "/images/srimangal-2.jpg"],
  },
  {
    name: "Paharpur",
    coordinates: [88.9734, 25.0319],
    description: "UNESCO World Heritage site with ancient Buddhist ruins.",
    category: "historical",
    images: ["/images/paharpur-1.jpg", "/images/paharpur-2.jpg"],
  },
];

const CATEGORIES = {
  natural: {
    icon: Landmark,
    color: "text-emerald-500",
    markerColor: "#10b981",
    pulseColor: "rgba(16, 185, 129, 0.4)",
  },
  historical: {
    icon: Coffee,
    color: "text-amber-500",
    markerColor: "#f59e0b",
    pulseColor: "rgba(245, 158, 11, 0.4)",
  },
  cultural: {
    icon: Users,
    color: "text-blue-500",
    markerColor: "#3b82f6",
    pulseColor: "rgba(59, 130, 246, 0.4)",
  },
};

export default function BangladeshShowcase() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [activeLocation, setActiveLocation] = useState<Location | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  useEffect(() => {
    if (!mapContainer.current) return;

    // Add pulse animation styles
    const style = document.createElement("style");
    style.textContent = `
      @keyframes pulse {
        0% {
          transform: translate(-5px, -5px) scale(1);
          opacity: 1;
        }
        100% {
          transform: translate(-5px, -5px) scale(2);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [90.3563, 23.685], // Bangladesh center
      zoom: 6,
      projection: "globe",
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl());

    // Add custom atmosphere and terrain
    map.current.on("load", () => {
      if (!map.current) return;

      // Add atmosphere effect
      map.current.setFog({
        color: "rgb(186, 210, 235)",
        "high-color": "rgb(36, 92, 223)",
        "horizon-blend": 0.02,
        "space-color": "rgb(11, 11, 25)",
        "star-intensity": 0.6,
      });

      // Add 3D terrain
      map.current.addSource("mapbox-dem", {
        type: "raster-dem",
        url: "mapbox://mapbox.terrain-rgb",
        tileSize: 512,
        maxzoom: 14,
      });

      map.current.setTerrain({
        source: "mapbox-dem",
        exaggeration: 1.5,
      });

      // Add location markers with custom styling
      FEATURED_LOCATIONS.forEach((location) => {
        if (!map.current) return;

        const markerContainer = document.createElement("div");
        markerContainer.className = "marker-container";
        markerContainer.style.position = "relative";

        // Create pulse animation
        const pulse = document.createElement("div");
        pulse.className = "marker-pulse";
        pulse.style.position = "absolute";
        pulse.style.width = "30px";
        pulse.style.height = "30px";
        pulse.style.borderRadius = "50%";
        pulse.style.backgroundColor =
          CATEGORIES[location.category as keyof typeof CATEGORIES].pulseColor;
        pulse.style.animation = "pulse 2s infinite";
        pulse.style.transform = "translate(-5px, -5px)";

        // Create marker dot
        const el = document.createElement("div");
        el.className = `marker ${location.category}`;
        el.style.backgroundColor =
          CATEGORIES[location.category as keyof typeof CATEGORIES].markerColor;
        el.style.width = "20px";
        el.style.height = "20px";
        el.style.borderRadius = "50%";
        el.style.cursor = "pointer";
        el.style.boxShadow = "0 0 10px rgba(255, 255, 255, 0.5)";
        el.style.transition = "transform 0.3s ease";

        // Add hover effect
        el.addEventListener("mouseenter", () => {
          el.style.transform = "scale(1.2)";
        });
        el.addEventListener("mouseleave", () => {
          el.style.transform = "scale(1)";
        });

        // Combine pulse and marker
        markerContainer.appendChild(pulse);
        markerContainer.appendChild(el);

        new mapboxgl.Marker(markerContainer)
          .setLngLat(location.coordinates)
          .setPopup(
            new mapboxgl.Popup({ offset: 25 }).setHTML(`
                <div class="p-2">
                  <h3 class="text-lg font-bold">${location.name}</h3>
                  <p class="text-sm">${location.description}</p>
                </div>
              `)
          )
          .addTo(map.current);

        el.addEventListener("click", () => {
          setActiveLocation(location);
        });
      });
    });

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  // Filter locations by category
  const filteredLocations = selectedCategory
    ? FEATURED_LOCATIONS.filter((loc) => loc.category === selectedCategory)
    : FEATURED_LOCATIONS;

  // Fly to location
  const flyToLocation = (location: Location) => {
    if (!map.current) return;

    map.current.flyTo({
      center: location.coordinates,
      zoom: 12,
      duration: 2000,
      essential: true,
    });

    setActiveLocation(location);
  };

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="bangladesh-title"
        >
          Bangladesh Showcase
        </motion.h2>

        <div className="relative">
          {/* Interactive Bangladesh Map */}
          <motion.div
            className="relative h-[70vh] rounded-xl overflow-hidden mb-12 glass-effect"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            {/* Map Container */}
            <div ref={mapContainer} className="absolute inset-0" />

            {/* Controls Overlay */}
            <div className="absolute top-4 left-4 z-10 space-y-4">
              <Card className="p-4 bg-background/80 backdrop-blur-lg">
                <h3 className="text-xl font-bold mb-4">Explore Bangladesh</h3>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedCategory === null ? "default" : "outline"}
                    onClick={() => setSelectedCategory(null)}
                    size="sm"
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    All
                  </Button>
                  {Object.entries(CATEGORIES).map(
                    ([category, { icon: Icon, color }]) => (
                      <Button
                        key={category}
                        variant={
                          selectedCategory === category ? "default" : "outline"
                        }
                        onClick={() => setSelectedCategory(category)}
                        size="sm"
                      >
                        <Icon className={`w-4 h-4 mr-2 ${color}`} />
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </Button>
                    )
                  )}
                </div>
              </Card>

              {/* Location List */}
              <Card className="p-4 bg-background/80 backdrop-blur-lg max-h-[40vh] overflow-y-auto">
                <div className="space-y-2">
                  {filteredLocations.map((location) => (
                    <motion.div
                      key={location.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`
                        p-3 rounded-lg cursor-pointer transition-colors
                        ${
                          activeLocation?.name === location.name
                            ? "bg-primary/20"
                            : "hover:bg-primary/10"
                        }
                      `}
                      onClick={() => flyToLocation(location)}
                    >
                      <div className="flex items-center gap-3">
                        {(() => {
                          const Icon =
                            CATEGORIES[
                              location.category as keyof typeof CATEGORIES
                            ].icon;
                          return (
                            <Icon
                              className={`w-5 h-5 ${
                                CATEGORIES[
                                  location.category as keyof typeof CATEGORIES
                                ].color
                              }`}
                            />
                          );
                        })()}
                        <div>
                          <h3 className="font-medium">{location.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {location.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Active Location Details */}
            <AnimatePresence>
              {activeLocation && (
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  className="absolute top-4 right-4 z-10 w-80"
                >
                  <Card className="p-4 bg-background/80 backdrop-blur-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={() => setActiveLocation(null)}
                    >
                      ✕
                    </Button>

                    <h2 className="text-xl font-bold mb-2">
                      {activeLocation.name}
                    </h2>
                    <p className="text-muted-foreground mb-4">
                      {activeLocation.description}
                    </p>

                    <div className="mt-4 flex gap-2">
                      <Button variant="default" className="flex-1">
                        <Camera className="w-4 h-4 mr-2" />
                        View Gallery
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Info className="w-4 h-4 mr-2" />
                        Learn More
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background via-transparent to-transparent"></div>

            {/* Floating quote overlay */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-center glass-effect p-8 rounded-xl neon-border">
                <motion.h3
                  className="text-3xl md:text-4xl font-bold gradient-text mb-4"
                  animate={{
                    textShadow: [
                      "0 0 10px hsl(var(--primary) / 0.5)",
                      "0 0 20px hsl(var(--accent) / 0.8)",
                      "0 0 10px hsl(var(--primary) / 0.5)",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  From Bangladesh to the World
                </motion.h3>
                <motion.p
                  className="text-xl text-foreground/90"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  "Dreams have no borders"
                </motion.p>
              </div>
            </motion.div>

            {/* Animated location pins */}
            <motion.div
              className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center animate-pulse-slow">
                <MapPin size={16} className="text-white" />
              </div>
              <div className="text-xs text-center mt-1 text-accent font-semibold">
                Dhaka
              </div>
            </motion.div>
          </motion.div>

          {/* Cultural Elements */}
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="glass-effect p-6 rounded-xl neon-border text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              data-testid="culture-card-heritage"
            >
              <Heart className="mx-auto text-3xl text-accent mb-4" />
              <h3 className="text-lg font-bold gradient-text mb-2">
                Rich Heritage
              </h3>
              <p className="text-sm text-muted-foreground">
                Rooted in Bangladesh's vibrant culture and traditions, carrying
                forward the legacy of knowledge.
              </p>
            </motion.div>

            <motion.div
              className="glass-effect p-6 rounded-xl neon-border text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              data-testid="culture-card-education"
            >
              <BookOpen className="mx-auto text-3xl text-primary mb-4" />
              <h3 className="text-lg font-bold gradient-text mb-2">
                Education Excellence
              </h3>
              <p className="text-sm text-muted-foreground">
                Proud product of Bangladesh's education system, aiming to
                contribute back to society.
              </p>
            </motion.div>

            <motion.div
              className="glass-effect p-6 rounded-xl neon-border text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              data-testid="culture-card-future"
            >
              <Globe className="mx-auto text-3xl text-neon-teal mb-4" />
              <h3 className="text-lg font-bold gradient-text mb-2">
                Global Vision
              </h3>
              <p className="text-sm text-muted-foreground">
                Dreaming of contributing to Bangladesh 2041 vision through
                technology and innovation.
              </p>
            </motion.div>
          </div>

          {/* Inspirational Bengali Quote */}
          <motion.div
            className="mt-12 text-center glass-effect p-8 rounded-xl neon-border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            data-testid="inspirational-quote"
          >
            <motion.h3
              className="text-2xl md:text-3xl font-bold bengali-text gradient-text mb-4"
              animate={{
                textShadow: [
                  "0 0 10px hsl(var(--primary) / 0.5)",
                  "0 0 20px hsl(var(--accent) / 0.8)",
                  "0 0 10px hsl(var(--primary) / 0.5)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              আমার দেশ, আমার গর্ব, আমার স্বপ্ন
            </motion.h3>
            <p className="text-lg text-muted-foreground">
              "My country, my pride, my dreams"
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
