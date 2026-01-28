import { PageTransition } from "@/components/PageTransition";
import { GlitchText } from "@/components/GlitchText";
import { motion } from "framer-motion";

export default function About() {
  return (
    <PageTransition>
      <div className="grid md:grid-cols-2 gap-12 items-center min-h-[80vh]">
        {/* Text Content */}
        <div className="space-y-8">
          <div className="overflow-hidden">
            <GlitchText text="WHO_AM_I?" className="text-primary font-mono text-xl" />
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            CODING FROM <br />
            <span className="text-transparent text-stroke">THE VOID.</span>
          </h1>
          
          <div className="space-y-6 text-muted-foreground font-body text-lg leading-relaxed">
            <p>
              I'm a full-stack developer obsessed with the intersection of design and technology. 
              Born in the digital age, I speak fluent JavaScript and dream in vertex shaders.
            </p>
            <p>
              My philosophy is simple: <span className="text-white font-bold">If it's boring, it's broken.</span>
              I build interfaces that feel alive, responsive, and maybe a little unpredictable.
              Using modern stacks like React, Next.js, and Three.js, I push browsers to their absolute limits.
            </p>
            <p>
              When I'm not coding, I'm probably exploring brutalist architecture, making digital art, 
              or trying to understand the secrets of the universe.
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            {["Available for hire", "Based in The Cloud", "Night Owl"].map((tag, i) => (
              <div key={i} className="px-3 py-1 border border-white/10 rounded-full text-xs font-mono text-accent">
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Image / Visual */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500" />
          <div className="relative aspect-[3/4] bg-muted overflow-hidden border border-white/10">
            {/* Using Unsplash with descriptive alt */}
            {/* portrait cyberpunk coding setup dark neon */}
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80" 
              alt="Workspace" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
            />
            
            {/* Glitch Overlay Effects */}
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-100" />
            <div className="absolute top-0 left-0 w-full h-[2px] bg-white/50 animate-scanline" />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-primary" />
          <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-accent" />
        </div>
      </div>

      <style>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        .animate-scanline {
          animation: scanline 3s linear infinite;
        }
      `}</style>
    </PageTransition>
  );
}
