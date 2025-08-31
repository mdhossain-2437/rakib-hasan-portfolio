import { motion } from "framer-motion";
import { Quote, UserCircle, Users } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sir Rahman",
    role: "Physics Teacher",
    avatar: UserCircle,
    quote: "Rakib is not just brilliant in studies, but also inspiring to his peers. His dedication and curiosity are remarkable.",
    color: "from-primary to-accent"
  },
  {
    id: 2,
    name: "Sarah Ahmed",
    role: "Fellow Student",
    avatar: Users,
    quote: "The go-to guy for ideas and support. Rakib's problem-solving skills and positive attitude make him a natural leader.",
    color: "from-accent to-neon-teal"
  },
  {
    id: 3,
    name: "Dr. Karim",
    role: "Department Head",
    avatar: UserCircle,
    quote: "In my 20 years of teaching, I've rarely seen such passion for learning combined with genuine care for others.",
    color: "from-neon-teal to-primary"
  },
  {
    id: 4,
    name: "Fatima Khan",
    role: "Debate Partner",
    avatar: Users,
    quote: "Rakib's ability to articulate complex ideas and inspire audiences is truly exceptional. A gifted communicator.",
    color: "from-accent to-primary"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="testimonials-title"
        >
          What People Say
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="glass-effect p-8 rounded-xl neon-border relative group"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              data-testid={`testimonial-${testimonial.id}`}
            >
              {/* Floating quote icon */}
              <motion.div 
                className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-neon rounded-full flex items-center justify-center"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Quote size={16} className="text-white" />
              </motion.div>
              
              {/* Animated background glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-500"
                initial={false}
              />
              
              <motion.p 
                className="text-lg mb-6 relative z-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
              >
                "{testimonial.quote}"
              </motion.p>
              
              <div className="flex items-center space-x-4 relative z-10">
                <motion.div 
                  className={`w-12 h-12 bg-gradient-to-r ${testimonial.color} rounded-full flex items-center justify-center`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <testimonial.avatar className="text-white" size={24} />
                </motion.div>
                <div>
                  <h4 className="font-bold gradient-text">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating speech bubbles animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-gradient-neon rounded-full opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 4,
                delay: i * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
