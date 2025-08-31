import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { BookOpen, Quote, Star, User, Calendar, Heart } from "lucide-react";

const books = [
  {
    id: 1,
    title: "Ikigai",
    author: "Hector Garcia & Francesc Miralles",
    cover: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    rating: 5,
    status: "completed",
    quote:
      "Your ikigai is at the intersection of what you love and what the world needs.",
    reflection:
      "This book helped me understand my purpose - combining technology with social impact.",
    dateRead: "January 2025",
    category: "Self-Development",
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    cover: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    rating: 5,
    status: "completed",
    quote:
      "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    reflection:
      "Transformed how I approach programming - clarity over cleverness.",
    dateRead: "March 2025",
    category: "Technology",
  },
  {
    id: 3,
    title: "Digital Bangladesh Vision 2041",
    author: "Government of Bangladesh",
    cover: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    rating: 5,
    status: "completed",
    quote: "Technology should be the great equalizer in society.",
    reflection:
      "Inspired my dream to contribute to Bangladesh's digital transformation.",
    dateRead: "May 2025",
    category: "Vision",
  },
  {
    id: 4,
    title: "The Pragmatic Programmer",
    author: "David Thomas & Andrew Hunt",
    cover: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    rating: 4,
    status: "reading",
    quote:
      "Your knowledge portfolio is your most important professional asset.",
    reflection:
      "Currently learning about software craftsmanship and best practices.",
    dateRead: "August 2025",
    category: "Technology",
  },
  {
    id: 5,
    title: "বাংলাদেশের হৃদয়",
    author: "Humayun Ahmed",
    cover: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    rating: 5,
    status: "completed",
    quote: "দেশপ্রেম শুধু কথায় নয়, কাজে প্রকাশ পায়।",
    reflection: "A beautiful exploration of Bangladeshi culture and identity.",
    dateRead: "June 2025",
    category: "Literature",
  },
  {
    id: 6,
    title: "Atomic Habits",
    author: "James Clear",
    cover: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    rating: 5,
    status: "completed",
    quote:
      "You are what you repeatedly do. Excellence is not an act, but a habit.",
    reflection:
      "Revolutionized my approach to building productive study routines.",
    dateRead: "February 2025",
    category: "Productivity",
  },
];

export default function MiniLibrary() {
  const [selectedBook, setSelectedBook] = useState<number | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="library-title"
        >
          Mini Library
        </motion.h2>

        <motion.p
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Books that shaped my thinking and worldview
        </motion.p>

        {/* Bookshelf */}
        <div className="relative">
          {/* Shelf background */}
          <motion.div
            className="glass-effect rounded-2xl neon-border p-8 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {books.map((book, index) => (
                <motion.div
                  key={book.id}
                  className="relative group cursor-pointer"
                  initial={{ opacity: 0, y: 50, rotateY: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -10,
                    rotateY: 15,
                    scale: 1.05,
                  }}
                  onClick={() =>
                    setSelectedBook(selectedBook === book.id ? null : book.id)
                  }
                  data-testid={`book-${book.id}`}
                >
                  {/* Book spine */}
                  <motion.div
                    className="h-40 w-8 rounded-lg relative overflow-hidden shadow-lg"
                    style={{ background: book.cover }}
                    animate={{
                      boxShadow: [
                        "0 0 10px rgba(0,0,0,0.3)",
                        "0 0 20px hsl(var(--primary) / 0.3)",
                        "0 0 10px rgba(0,0,0,0.3)",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  >
                    {/* Book title on spine */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="text-white text-xs font-bold transform -rotate-90 whitespace-nowrap px-2"
                        animate={{ opacity: [0.8, 1, 0.8] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.3,
                        }}
                      >
                        {book.title.length > 12
                          ? book.title.substring(0, 12) + "..."
                          : book.title}
                      </motion.div>
                    </div>

                    {/* Reading status indicator */}
                    {book.status === "reading" && (
                      <motion.div
                        className="absolute top-2 right-1 w-2 h-2 bg-green-400 rounded-full"
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    )}

                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                      animate={{
                        background: [
                          "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.3))",
                          "linear-gradient(225deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))",
                          "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.3))",
                        ],
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Shelf edge */}
            <motion.div
              className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-border via-primary/30 to-border rounded-b-2xl"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
              viewport={{ once: true }}
            />
          </motion.div>
        </div>

        {/* Book details modal */}
        <AnimatePresence>
          {selectedBook && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedBook(null)}
            >
              {(() => {
                const book = books.find((b) => b.id === selectedBook);
                if (!book) return null;

                return (
                  <motion.div
                    initial={{ scale: 0.8, y: 50 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.8, y: 50 }}
                    className="glass-effect rounded-2xl neon-border p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                    data-testid={`book-modal-${book.id}`}
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Book cover (larger version) */}
                      <div className="text-center">
                        <motion.div
                          className="w-48 h-64 rounded-lg shadow-2xl mx-auto mb-4 relative overflow-hidden"
                          style={{ background: book.cover }}
                          animate={{
                            rotateY: [0, 5, -5, 0],
                            boxShadow: [
                              "0 0 20px rgba(0,0,0,0.3)",
                              "0 0 40px hsl(var(--primary) / 0.5)",
                              "0 0 20px rgba(0,0,0,0.3)",
                            ],
                          }}
                          transition={{ duration: 4, repeat: Infinity }}
                        >
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                            <h3 className="font-bold text-lg mb-2 text-center">
                              {book.title}
                            </h3>
                            <p className="text-sm opacity-90 text-center">
                              {book.author}
                            </p>
                            <div className="mt-4 flex space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={12}
                                  className={
                                    i < book.rating
                                      ? "text-yellow-400 fill-current"
                                      : "text-gray-400"
                                  }
                                />
                              ))}
                            </div>
                          </div>
                        </motion.div>

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            book.status === "completed"
                              ? "bg-green-500/20 text-green-400"
                              : book.status === "reading"
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-gray-500/20 text-gray-400"
                          }`}
                        >
                          {book.status === "completed"
                            ? "Completed"
                            : book.status === "reading"
                            ? "Currently Reading"
                            : "To Read"}
                        </span>
                      </div>

                      {/* Book details */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-2xl font-bold gradient-text mb-2">
                            {book.title}
                          </h3>
                          <p className="text-muted-foreground flex items-center">
                            <User size={16} className="mr-2" />
                            {book.author}
                          </p>
                          <p className="text-accent text-sm flex items-center mt-1">
                            <Calendar size={14} className="mr-2" />
                            {book.dateRead}
                          </p>
                        </div>

                        {/* Favorite quote */}
                        <motion.div
                          className="glass-effect p-4 rounded-lg neon-border relative"
                          animate={{
                            boxShadow: [
                              "0 0 10px rgba(0,0,0,0.1)",
                              "0 0 20px hsl(var(--accent) / 0.3)",
                              "0 0 10px rgba(0,0,0,0.1)",
                            ],
                          }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          <Quote className="text-accent mb-2" size={20} />
                          <blockquote className="italic text-sm mb-2">
                            "{book.quote}"
                          </blockquote>
                          <cite className="text-xs text-muted-foreground">
                            — {book.author}
                          </cite>
                        </motion.div>

                        {/* Personal reflection */}
                        <div className="space-y-2">
                          <h4 className="font-semibold text-accent flex items-center">
                            <Heart size={16} className="mr-2" />
                            My Reflection
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {book.reflection}
                          </p>
                        </div>

                        {/* Book metadata */}
                        <div className="flex justify-between items-center text-xs">
                          <span className="px-2 py-1 bg-accent/20 text-accent rounded-full">
                            {book.category}
                          </span>
                          <div className="flex items-center space-x-1">
                            {[...Array(book.rating)].map((_, i) => (
                              <Star
                                key={i}
                                size={12}
                                className="text-yellow-400 fill-current"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Library stats */}
        <motion.div
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          {[
            {
              label: "Books Read",
              value: books.filter((b) => b.status === "completed").length,
              icon: BookOpen,
            },
            {
              label: "Currently Reading",
              value: books.filter((b) => b.status === "reading").length,
              icon: User,
            },
            { label: "Average Rating", value: "4.8", icon: Star },
            {
              label: "Categories",
              value: Array.from(new Set(books.map((b) => b.category))).length,
              icon: Heart,
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center glass-effect p-4 rounded-lg neon-border"
              whileHover={{ scale: 1.05, y: -5 }}
              data-testid={`library-stat-${stat.label
                .toLowerCase()
                .replace(" ", "-")}`}
            >
              <stat.icon className="mx-auto text-2xl text-accent mb-2" />
              <motion.div
                className="text-2xl font-bold gradient-text"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
              >
                {stat.value}
              </motion.div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Reading goal */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect p-6 rounded-xl neon-border inline-block">
            <h3 className="text-lg font-bold gradient-text mb-4">
              2025 Reading Goal
            </h3>
            <div className="flex items-center space-x-4">
              <motion.div className="w-32 h-2 bg-muted/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-neon"
                  initial={{ width: 0 }}
                  whileInView={{ width: "75%" }}
                  transition={{ duration: 2, delay: 1.8 }}
                  viewport={{ once: true }}
                />
              </motion.div>
              <span className="text-sm text-muted-foreground">37/50 books</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
