import { motion } from "framer-motion";
import { useState } from "react";
import { Play, Pause, Volume2, VolumeX, Music, Headphones, Radio, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const playlist = [
  {
    id: 1,
    title: "Lo-fi Study Beats",
    artist: "ChilledCow",
    duration: "2:45:30",
    genre: "Lo-fi Hip Hop",
    mood: "Focus",
    color: "from-blue-500 to-purple-500"
  },
  {
    id: 2,
    title: "Bangla Classical",
    artist: "Rabindranath Tagore",
    duration: "1:12:45",
    genre: "Classical",
    mood: "Inspiration",
    color: "from-green-500 to-teal-500"
  },
  {
    id: 3,
    title: "Coding Playlist",
    artist: "Various Artists",
    duration: "3:20:15",
    genre: "Electronic",
    mood: "Productivity",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 4,
    title: "Debate Prep Energy",
    artist: "Motivational Mix",
    duration: "1:45:20",
    genre: "Motivational",
    mood: "Energy",
    color: "from-orange-500 to-red-500"
  }
];

export default function MoodSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="mood-section-title"
        >
          Study Vibes
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Listen with Rakib • Music that fuels my journey
        </motion.p>

        <div className="max-w-4xl mx-auto">
          {/* Music Player Interface */}
          <motion.div 
            className="glass-effect rounded-2xl neon-border overflow-hidden mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="p-8">
              {/* Currently Playing */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <motion.div 
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${playlist[currentTrack].color} flex items-center justify-center`}
                    animate={{ rotate: isPlaying ? 360 : 0 }}
                    transition={{ duration: 4, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
                  >
                    <Music className="text-white text-2xl" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold gradient-text text-lg">{playlist[currentTrack].title}</h3>
                    <p className="text-muted-foreground text-sm">{playlist[currentTrack].artist}</p>
                    <p className="text-xs text-accent">{playlist[currentTrack].mood} • {playlist[currentTrack].genre}</p>
                  </div>
                </div>
                
                {/* Controls */}
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMuted(!isMuted)}
                    className="glass-effect neon-border p-3"
                    data-testid="volume-toggle"
                  >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </Button>
                  
                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="bg-gradient-neon px-6 py-3 rounded-full hover:scale-105 transition-all"
                    data-testid="play-pause-button"
                  >
                    {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                  </Button>
                </div>
              </div>

              {/* Animated Equalizer */}
              <div className="flex justify-center items-end space-x-1 h-16 mb-6">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="bg-gradient-neon rounded-t-sm"
                    style={{ width: '8px' }}
                    animate={{
                      height: isPlaying 
                        ? [Math.random() * 30 + 10, Math.random() * 50 + 20, Math.random() * 30 + 10]
                        : 8
                    }}
                    transition={{
                      duration: 0.5 + Math.random() * 0.5,
                      repeat: isPlaying ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>

              {/* Progress Bar */}
              <div className="space-y-4">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1:23</span>
                  <span>{playlist[currentTrack].duration}</span>
                </div>
                <div className="w-full h-1 bg-muted/20 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-neon"
                    animate={{ width: isPlaying ? ["30%", "35%", "40%"] : "30%" }}
                    transition={{ 
                      duration: isPlaying ? 5 : 0, 
                      repeat: isPlaying ? Infinity : 0 
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Playlist */}
          <motion.div 
            className="glass-effect rounded-xl neon-border p-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold gradient-text mb-6 flex items-center">
              <Headphones className="mr-3 text-accent" />
              Rakib's Study Playlist
            </h3>
            
            <div className="space-y-3">
              {playlist.map((track, index) => (
                <motion.div
                  key={track.id}
                  className={`flex items-center space-x-4 p-4 rounded-lg cursor-pointer transition-all ${
                    currentTrack === index 
                      ? 'bg-gradient-neon/10 neon-border' 
                      : 'hover:bg-muted/10'
                  }`}
                  onClick={() => setCurrentTrack(index)}
                  whileHover={{ x: 5 }}
                  data-testid={`playlist-track-${track.id}`}
                >
                  <motion.div 
                    className={`w-8 h-8 rounded-full bg-gradient-to-r ${track.color} flex items-center justify-center`}
                    animate={{ 
                      scale: currentTrack === index && isPlaying ? [1, 1.1, 1] : 1 
                    }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Music className="text-white text-sm" />
                  </motion.div>
                  
                  <div className="flex-1">
                    <p className="font-medium text-sm">{track.title}</p>
                    <p className="text-xs text-muted-foreground">{track.artist} • {track.genre}</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-xs text-accent">{track.mood}</p>
                    <p className="text-xs text-muted-foreground">{track.duration}</p>
                  </div>

                  {currentTrack === index && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 bg-accent rounded-full"
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Floating musical notes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['♪', '♫', '♬', '♩', '♭', '♯'].map((note, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl opacity-20 text-accent"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: isPlaying ? [0, -40, -80] : [0, -10, 0],
                opacity: isPlaying ? [0.2, 0.6, 0] : [0.2, 0.4, 0.2],
                rotate: [0, 360],
              }}
              transition={{
                duration: isPlaying ? 4 : 6,
                delay: i * 0.5,
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              {note}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}