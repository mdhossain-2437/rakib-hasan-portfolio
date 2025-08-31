import { motion } from "framer-motion";
import { useState } from "react";
import {
  Camera,
  Heart,
  Users,
  Trophy,
  BookOpen,
  Mic,
  Star,
  MapPin,
} from "lucide-react";

const memories = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    caption: "First day at university - nervous but excited!",
    date: "September 2022",
    location: "University of Dhaka",
    icon: BookOpen,
    mood: "excited",
    tags: ["university", "new-beginning"],
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    caption: "Debate championship victory - months of preparation paid off",
    date: "March 2023",
    location: "National Debate Center",
    icon: Mic,
    mood: "triumphant",
    tags: ["debate", "victory", "achievement"],
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    caption: "Late night coding session with friends",
    date: "November 2023",
    location: "Campus Library",
    icon: Trophy,
    mood: "focused",
    tags: ["coding", "friends", "teamwork"],
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    caption: "Science fair presentation - sharing research with peers",
    date: "January 2024",
    location: "Science Complex",
    icon: Star,
    mood: "proud",
    tags: ["science", "research", "presentation"],
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    caption: "Mentoring junior students in mathematics",
    date: "April 2024",
    location: "Study Hall",
    icon: Users,
    mood: "fulfilling",
    tags: ["mentoring", "teaching", "mathematics"],
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    caption: "Cultural festival organizing committee",
    date: "February 2024",
    location: "Campus Auditorium",
    icon: Heart,
    mood: "joyful",
    tags: ["culture", "organizing", "teamwork"],
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    caption: "Home in Dhaka - family time during semester break",
    date: "June 2024",
    location: "Dhaka",
    icon: MapPin,
    mood: "nostalgic",
    tags: ["home", "family", "dhaka"],
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    caption: "Hackathon 48-hour coding marathon",
    date: "August 2024",
    location: "Tech Hub",
    icon: Trophy,
    mood: "determined",
    tags: ["hackathon", "coding", "innovation"],
  },
];

export default function MemoryWall() {
  const [selectedMemory, setSelectedMemory] = useState<number | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="memory-wall-title"
        >
          Memory Wall
        </motion.h2>

        <motion.p
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Capturing moments that shaped my journey
        </motion.p>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              className="relative group cursor-pointer"
              initial={{
                opacity: 0,
                scale: 0.8,
                rotate: Math.random() * 10 - 5,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                rotate: Math.random() * 6 - 3,
              }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotate: 0,
                y: -10,
                zIndex: 10,
              }}
              onClick={() =>
                setSelectedMemory(
                  selectedMemory === memory.id ? null : memory.id
                )
              }
              data-testid={`memory-polaroid-${memory.id}`}
            >
              {/* Polaroid frame */}
              <div className="bg-white p-4 pb-16 rounded-lg shadow-2xl">
                {/* Photo */}
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    className="w-full h-48 object-cover"
                  />

                  {/* Mood indicator */}
                  <motion.div
                    className="absolute top-2 right-2 glass-effect rounded-full p-2"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <memory.icon className="text-accent" size={16} />
                  </motion.div>

                  {/* Overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    initial={false}
                  />
                </div>

                {/* Handwritten caption */}
                <div className="text-black">
                  <motion.p
                    className="font-mono text-sm leading-tight mb-2"
                    style={{
                      fontFamily: "Comic Sans MS, cursive",
                      transform: `rotate(${Math.random() * 2 - 1}deg)`,
                    }}
                  >
                    {memory.caption}
                  </motion.p>

                  <div className="flex justify-between items-center text-xs text-gray-600">
                    <span>{memory.date}</span>
                    <div className="flex items-center space-x-1">
                      <MapPin size={10} />
                      <span>{memory.location}</span>
                    </div>
                  </div>
                </div>

                {/* Tape effect */}
                <motion.div
                  className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-16 h-6 bg-yellow-200 opacity-70 rounded-sm"
                  style={{
                    transform: `translateX(-50%) rotate(${
                      Math.random() * 10 - 5
                    }deg)`,
                  }}
                  animate={{ opacity: [0.7, 0.9, 0.7] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>

              {/* Tags */}
              <motion.div
                className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ y: 10 }}
                whileInView={{ y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
              >
                {memory.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 glass-effect rounded-full text-accent"
                  >
                    #{tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Camera floating around */}
        <motion.div
          className="absolute top-20 right-10 opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Camera className="text-4xl text-accent" />
        </motion.div>

        {/* Photo album summary */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-6 glass-effect px-8 py-4 rounded-full neon-border">
            <div className="text-center">
              <motion.div
                className="text-2xl font-bold gradient-text"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {memories.length}
              </motion.div>
              <p className="text-xs text-muted-foreground">Memories</p>
            </div>
            <div className="text-center">
              <motion.div
                className="text-2xl font-bold gradient-text"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                4
              </motion.div>
              <p className="text-xs text-muted-foreground">Years</p>
            </div>
            <div className="text-center">
              <motion.div
                className="text-2xl font-bold gradient-text"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                ∞
              </motion.div>
              <p className="text-xs text-muted-foreground">More to Come</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
