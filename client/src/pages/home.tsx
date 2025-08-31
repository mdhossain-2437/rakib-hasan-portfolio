import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import AchievementsSection from "@/components/achievements-section";
import BangladeshShowcase from "@/components/bangladesh-showcase";
import TestimonialsSection from "@/components/testimonials-section";
import BlogSection from "@/components/blog-section";
import ContactSection from "@/components/contact-section";
import ParticlesBackground from "@/components/particles-background";
import CursorTrail from "@/components/cursor-trail";
import FloatingElements from "@/components/floating-elements";
import CodePlayground from "@/components/code-playground";
import ThemeToggle from "@/components/theme-toggle";
import ScrollToTop from "@/components/scroll-to-top";
import PersonaSection from "@/components/persona-section";
import VisionBoard from "@/components/vision-board";
import InteractiveTimeline from "@/components/interactive-timeline";
import DataWall from "@/components/data-wall";
import MoodSection from "@/components/mood-section";
import MemoryWall from "@/components/memory-wall";
import ValuesSection from "@/components/values-section";
import MiniLibrary from "@/components/mini-library";
import RandomFactGenerator from "@/components/random-fact-generator";
import IdeaLab from "@/components/idea-lab";
import ExplorerMap from "@/components/explorer-map";
import InteractivePuzzle from "@/components/interactive-puzzle";
import FutureSelfLetter from "@/components/future-self-letter";
import DebateArena from "@/components/debate-arena";
import GlobalInspiration from "@/components/global-inspiration";
import DailyRoutineClock from "@/components/daily-routine-clock";
import { useScrollAnimations } from "@/hooks/use-scroll-animations";

export default function Home() {
  useScrollAnimations();

  return (
    <div className="relative">
      <title>Rakib Hasan - Student • Dreamer • Innovator</title>
      <meta
        name="description"
        content="Rakib Hasan - Freshman Computer Science student, HSC 2024 graduate, tech enthusiast, and aspiring innovator. Explore my academic journey, projects, and vision for Digital Bangladesh."
      />

      <ParticlesBackground />
      <CursorTrail />
      <FloatingElements />

      <Navigation />

      <main>
        <HeroSection />
        <PersonaSection />
        <AboutSection />
        <VisionBoard />
        <SkillsSection />
        <InteractiveTimeline />
        <DataWall />
        <ProjectsSection />
        <CodePlayground />
        <MoodSection />
        <AchievementsSection />
        <MemoryWall />
        <ValuesSection />
        <MiniLibrary />
        <RandomFactGenerator />
        <IdeaLab />
        <ExplorerMap />
        <InteractivePuzzle />
        <FutureSelfLetter />
        <DebateArena />
        <GlobalInspiration />
        <DailyRoutineClock />
        <BangladeshShowcase />
        <TestimonialsSection />
        <BlogSection />
        <ContactSection />
      </main>

      <footer className="py-12 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          {/* Dhaka skyline silhouette */}
          <div className="mb-8">
            <svg viewBox="0 0 800 100" className="w-full h-20 text-primary/30">
              <path
                d="M0,100 L0,80 L50,70 L80,60 L120,65 L150,50 L200,55 L250,40 L300,45 L350,35 L400,30 L450,40 L500,35 L550,45 L600,50 L650,40 L700,45 L750,50 L800,55 L800,100 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <p className="text-lg mb-4 gradient-text font-semibold bengali-text">
            শেখা বন্ধ করো না, স্বপ্ন দেখা বন্ধ করো না।
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            "Never stop learning, never stop dreaming."
          </p>

          <div className="flex flex-col items-center space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <span>© 2025 Rakib Hasan</span>
              <span>•</span>
              <span>Made with ❤️ in Bangladesh</span>
            </div>
            <a
              href="https://github.com/mdhossain-2437"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Designed & Developed by Delowar Hossain
            </a>
          </div>
        </div>
      </footer>

      <ThemeToggle />
      <ScrollToTop />
    </div>
  );
}
