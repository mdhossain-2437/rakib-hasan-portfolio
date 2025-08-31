import { motion } from "framer-motion";
import { useState } from "react";
import { Users, Globe, Handshake, Target, MessageCircle, Calendar, Award, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const collaborations = [
  {
    id: 1,
    title: "Digital Bangladesh 2041",
    type: "Government Initiative",
    role: "Student Ambassador",
    status: "Active",
    members: 120,
    impact: "National",
    description: "Working with govt to promote digital literacy in rural areas",
    duration: "6 months",
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 2,
    title: "AI4Students Platform",
    type: "Startup Project",
    role: "Co-Founder",
    status: "Planning",
    members: 5,
    impact: "Regional",
    description: "Building AI-powered learning platform for Bangladeshi students",
    duration: "12 months",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 3,
    title: "Climate Action Network",
    type: "Environmental NGO",
    role: "Tech Coordinator",
    status: "Active",
    members: 45,
    impact: "Local",
    description: "Developing apps to track community environmental initiatives",
    duration: "3 months",
    color: "from-green-400 to-teal-500"
  },
  {
    id: 4,
    title: "Open Source Education",
    type: "GitHub Community",
    role: "Contributor",
    status: "Ongoing",
    members: 89,
    impact: "Global",
    description: "Contributing to educational software used by thousands",
    duration: "Ongoing",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 5,
    title: "University Debate League",
    type: "Academic Competition",
    role: "Team Captain",
    status: "Active",
    members: 12,
    impact: "University",
    description: "Leading inter-university debate competitions across Bangladesh",
    duration: "8 months",
    color: "from-orange-500 to-red-500"
  },
  {
    id: 6,
    title: "Youth Leadership Summit",
    type: "International Conference",
    role: "Speaker",
    status: "Upcoming",
    members: 200,
    impact: "International",
    description: "Speaking about youth innovation in South Asia",
    duration: "1 week",
    color: "from-indigo-500 to-purple-500"
  }
];

export default function CollaborationHub() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  return (
    <section className="py-20 relative scroll-reveal">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-center mb-8 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="collaboration-hub-title"
        >
          Collaboration Hub
        </motion.h2>
        
        <motion.p 
          className="text-lg text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Building the future together, one partnership at a time
        </motion.p>

        <div className="max-w-6xl mx-auto">
          {/* Collaboration network */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {collaborations.map((collab, index) => (
              <motion.div
                key={collab.id}
                className="relative group cursor-pointer"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                onClick={() => setSelectedProject(selectedProject === collab.id ? null : collab.id)}
                data-testid={`collaboration-card-${collab.id}`}
              >
                <motion.div 
                  className={`glass-effect rounded-xl neon-border p-6 h-full relative overflow-hidden bg-gradient-to-br ${collab.color} bg-opacity-10`}
                  animate={selectedProject === collab.id ? {
                    boxShadow: [
                      "0 0 20px hsl(var(--primary) / 0.5)",
                      "0 0 40px hsl(var(--accent) / 0.8)",
                      "0 0 20px hsl(var(--primary) / 0.5)"
                    ]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {/* Status indicator */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      collab.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                      collab.status === 'Planning' ? 'bg-yellow-500/20 text-yellow-400' :
                      collab.status === 'Upcoming' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-purple-500/20 text-purple-400'
                    }`}>
                      {collab.status}
                    </span>
                    
                    <motion.div 
                      className="flex items-center space-x-1 text-muted-foreground text-xs"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    >
                      <Users size={12} />
                      <span>{collab.members}</span>
                    </motion.div>
                  </div>

                  <h3 className="font-bold gradient-text text-lg mb-2">{collab.title}</h3>
                  <p className="text-sm text-accent mb-2">{collab.type}</p>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{collab.description}</p>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Role:</span>
                      <span className="text-accent font-medium">{collab.role}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Impact:</span>
                      <span className="text-primary font-medium">{collab.impact}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="text-muted-foreground">{collab.duration}</span>
                    </div>
                  </div>

                  {/* Expanded content */}
                  {selectedProject === collab.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-4 pt-4 border-t border-border/50"
                    >
                      <div className="flex space-x-2">
                        <Button size="sm" className="bg-accent/20 text-accent flex-1">
                          <MessageCircle size={12} className="mr-1" />
                          Connect
                        </Button>
                        <Button size="sm" className="bg-primary/20 text-primary">
                          <Calendar size={12} />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* Connection lines */}
                  <motion.div
                    className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-accent/50 to-transparent"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    transition={{ duration: 1, delay: 1 + index * 0.1 }}
                    viewport={{ once: true }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Network statistics */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
          >
            {[
              { label: "Active Projects", value: collaborations.filter(c => c.status === 'Active').length, icon: Target },
              { label: "Team Members", value: collaborations.reduce((sum, c) => sum + c.members, 0), icon: Users },
              { label: "Global Reach", value: collaborations.filter(c => c.impact === 'Global' || c.impact === 'International').length, icon: Globe },
              { label: "Success Rate", value: "94%", icon: Award }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center glass-effect p-4 rounded-lg neon-border"
                whileHover={{ scale: 1.05, y: -5 }}
                data-testid={`collaboration-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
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

          {/* Partnership principles */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            viewport={{ once: true }}
          >
            <div className="glass-effect p-6 rounded-xl neon-border max-w-2xl mx-auto">
              <h3 className="text-lg font-bold gradient-text mb-4">Collaboration Philosophy</h3>
              <motion.blockquote 
                className="text-muted-foreground italic mb-4"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                "Together we can achieve what none of us could accomplish alone. 
                Every partnership is a step toward creating positive change in our world."
              </motion.blockquote>
              <div className="flex justify-center space-x-6 text-xs text-accent">
                <span>• Trust</span>
                <span>• Innovation</span>
                <span>• Impact</span>
                <span>• Growth</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}