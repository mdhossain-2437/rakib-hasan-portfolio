import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Clock, User } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "How I prepared for HSC exams in Bangladesh",
    excerpt: "My comprehensive strategy for achieving Golden GPA 5.00 in the Bangladesh education system.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    readTime: "8 min read",
    category: "Education",
    date: "2024-01-15"
  },
  {
    id: 2,
    title: "Bangladesh Science Olympiad — My Journey",
    excerpt: "From preparation to competition, sharing my experience in Bangladesh's premier science competition.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    readTime: "6 min read",
    category: "Competition",
    date: "2024-02-20"
  },
  {
    id: 3,
    title: "Why debating changed my life",
    excerpt: "How participating in debate competitions shaped my confidence and communication skills.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    readTime: "5 min read",
    category: "Personal Growth",
    date: "2024-03-10"
  }
];

export default function BlogSection() {
  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="blog-title"
        >
          Blog & Thoughts
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="glass-effect rounded-xl overflow-hidden neon-border hover:scale-105 transition-all duration-300 group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              data-testid={`blog-post-${post.id}`}
            >
              <div className="relative overflow-hidden">
                <motion.img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gradient-neon rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-xs text-muted-foreground mb-3 space-x-4">
                  <span className="flex items-center">
                    <Clock size={12} className="mr-1" />
                    {post.readTime}
                  </span>
                  <span className="flex items-center">
                    <User size={12} className="mr-1" />
                    Rakib Hasan
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-3 gradient-text group-hover:neon-text-glow transition-all">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {post.excerpt}
                </p>
                
                <motion.button 
                  className="text-accent hover:text-primary transition-colors flex items-center group"
                  whileHover={{ x: 5 }}
                  data-testid={`button-read-more-${post.id}`}
                >
                  Read More 
                  <motion.div
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight size={16} />
                  </motion.div>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Blog stats */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center space-x-8 glass-effect p-6 rounded-xl neon-border inline-flex">
            <div className="text-center">
              <motion.div 
                className="text-2xl font-bold gradient-text"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }}
              >
                15+
              </motion.div>
              <p className="text-sm text-muted-foreground">Articles Written</p>
            </div>
            <div className="text-center">
              <motion.div 
                className="text-2xl font-bold gradient-text"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                viewport={{ once: true }}
              >
                5K+
              </motion.div>
              <p className="text-sm text-muted-foreground">Readers</p>
            </div>
            <div className="text-center">
              <motion.div 
                className="text-2xl font-bold gradient-text"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                viewport={{ once: true }}
              >
                3
              </motion.div>
              <p className="text-sm text-muted-foreground">Categories</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
