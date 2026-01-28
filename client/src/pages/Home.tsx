import { Scene3D } from "@/components/Scene3D";
import { GlitchText } from "@/components/GlitchText";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useProjects } from "@/hooks/use-portfolio";

export default function Home() {
  const { data: projects } = useProjects();
  const featuredProjects = projects?.filter(p => p.isFeatured) || [];

  return (
    <>
      <Scene3D />
      
      <main className="relative min-h-screen flex flex-col justify-center items-start px-6 md:px-24 z-10 pointer-events-none">
        <div className="max-w-4xl pointer-events-auto">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-primary mb-6"
          />
          
          <GlitchText 
            text="JANAVI N S" 
            as="h2" 
            className="text-primary font-mono text-sm md:text-xl tracking-[0.2em] mb-2" 
            delay={0.2} 
          />
          
          <GlitchText 
            text="AI & ML" 
            as="h1" 
            className="text-6xl md:text-9xl font-black font-display leading-[0.9] text-white" 
            delay={0.4} 
          />
          
          <div className="flex flex-wrap items-baseline gap-4">
            <GlitchText 
              text="DEVELOPER" 
              as="h1" 
              className="text-6xl md:text-9xl font-black font-display leading-[0.9] text-transparent text-stroke hover:text-white transition-colors duration-300" 
              delay={0.6} 
            />
             <GlitchText 
              text="+" 
              as="h1" 
              className="text-6xl md:text-9xl font-black font-display leading-[0.9] text-primary" 
              delay={0.7} 
            />
             <GlitchText 
              text="INNOVATOR" 
              as="h1" 
              className="text-6xl md:text-9xl font-black font-display leading-[0.9] text-white" 
              delay={0.8} 
            />
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-8 text-muted-foreground font-mono max-w-lg text-sm md:text-base leading-relaxed border-l-2 border-white/20 pl-4"
          >
            Enthusiastic Computer Science (AI & ML) student passionate about Agentic AI, IoT, and automation. 
            Building intelligent solutions with Python, OpenCV, and cutting-edge machine learning.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-12 flex gap-4"
          >
            <Link href="/projects">
              <button className="group relative px-8 py-4 bg-white text-black font-bold font-mono text-lg hover:bg-primary transition-colors duration-200">
                VIEW WORK
                <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/50 translate-x-1 translate-y-1 -z-10 transition-colors" />
              </button>
            </Link>
            
            <Link href="/contact">
              <button className="px-8 py-4 border border-white/20 text-white font-bold font-mono text-lg hover:border-primary hover:text-primary transition-colors backdrop-blur-sm">
                CONTACT_ME
              </button>
            </Link>
          </motion.div>
        </div>
      </main>
      
      {/* Featured Projects Marquee */}
      {featuredProjects.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full py-4 bg-black border-t border-white/10 z-20 overflow-hidden pointer-events-auto">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...featuredProjects, ...featuredProjects, ...featuredProjects].map((project, i) => (
              <Link key={`${project.id}-${i}`} href="/projects">
                <span className="mx-8 font-display text-2xl text-muted-foreground hover:text-primary transition-colors cursor-pointer uppercase font-bold">
                  {project.title} <span className="text-accent mx-2">//</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
      
      <style>{`
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </>
  );
}
