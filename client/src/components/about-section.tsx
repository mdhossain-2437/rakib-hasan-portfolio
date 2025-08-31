import { motion } from "framer-motion";
import { Calendar, MapPin, Award } from "lucide-react";

const timelineEvents = [
  {
    year: "2022",
    title: "SSC (Science) — Golden GPA 4.95",
    description: "Foundation years",
    color: "text-primary",
  },
  {
    year: "2024",
    title: "HSC — Golden GPA 5.00",
    description: "Academic excellence",
    color: "text-accent",
  },
  {
    year: "2025+",
    title: "University • Current",
    description: "Building the future",
    color: "gradient-text",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="about-title"
        >
          About Rakib
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <motion.img
                src="https://i.pinimg.com/1200x/48/66/fd/4866fd8d0850ee7fbb9edb9e65ebda12.jpg"
                alt="University campus in Bangladesh"
                className="rounded-xl glass-effect w-full h-auto"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                data-testid="campus-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent rounded-xl"></div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="glass-effect p-8 rounded-xl neon-border">
              <h3 className="text-2xl font-bold mb-4 gradient-text flex items-center">
                <MapPin className="mr-3 text-primary" size={24} />
                From Bangladesh to the World
              </h3>
              <p className="text-lg text-muted-foreground mb-4">
                Born in Dhaka, learning everywhere. I'm a passionate
                undergraduate student with dreams bigger than borders.
              </p>
              <p className="text-lg text-muted-foreground">
                My journey began in the vibrant classrooms of Bangladesh, where
                I discovered my love for technology, debate, and making a
                difference in my community.
              </p>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.year}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                  data-testid={`timeline-event-${event.year}`}
                >
                  <motion.div
                    className="w-4 h-4 rounded-full bg-gradient-neon animate-pulse-slow"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  />
                  <div>
                    <h4 className={`font-semibold ${event.color}`}>
                      {event.title}
                    </h4>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Calendar className="mr-2" size={14} />
                      {event.year} • {event.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
