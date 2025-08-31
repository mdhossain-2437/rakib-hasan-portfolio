import { useEffect, useRef } from "react";

declare global {
  interface Window {
    particlesJS: any;
  }
}

export default function ParticlesBackground() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/particles.js/2.0.0/particles.min.js';
    script.onload = () => {
      if (window.particlesJS && particlesRef.current) {
        window.particlesJS('particles-js', {
          particles: {
            number: { 
              value: 50, 
              density: { enable: true, value_area: 800 } 
            },
            color: { 
              value: ["#8B5CF6", "#EC4899", "#14B8A6", "#06B6D4"] 
            },
            shape: { 
              type: "circle",
              stroke: { width: 0 },
            },
            opacity: { 
              value: 0.5, 
              random: true,
              anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
              }
            },
            size: { 
              value: 3, 
              random: true,
              anim: {
                enable: true,
                speed: 2,
                size_min: 0.5,
                sync: false
              }
            },
            line_linked: { 
              enable: true, 
              distance: 150, 
              color: "#8B5CF6", 
              opacity: 0.2, 
              width: 1 
            },
            move: { 
              enable: true, 
              speed: 2, 
              direction: "none", 
              random: false, 
              straight: false, 
              out_mode: "out",
              bounce: false,
              attract: { enable: false, rotateX: 600, rotateY: 1200 }
            }
          },
          interactivity: {
            detect_on: "canvas",
            events: { 
              onhover: { enable: true, mode: "repulse" }, 
              onclick: { enable: true, mode: "push" }, 
              resize: true 
            },
            modes: { 
              repulse: { distance: 100, duration: 0.4 }, 
              push: { particles_nb: 4 },
              grab: { distance: 140, line_linked: { opacity: 1 } }
            }
          },
          retina_detect: true
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div 
      ref={particlesRef}
      id="particles-js" 
      className="fixed inset-0 z-[-1]"
      data-testid="particles-background"
    />
  );
}
