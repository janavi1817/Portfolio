import { PageTransition } from "@/components/PageTransition";
import { useProjects } from "@/hooks/use-portfolio";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const { data: projects, isLoading } = useProjects();

  if (isLoading) return <div className="text-white p-24 font-mono">LOADING_PROJECTS...</div>;

  return (
    <PageTransition>
      <div className="py-12">
        <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-8 text-right">
          SELECTED <span className="text-primary">WORK</span>
        </h1>
        <div className="h-px w-full bg-white/20 mb-16" />

        <div className="grid md:grid-cols-2 gap-12">
          {projects?.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              {/* Card Image Container */}
              <div className="relative aspect-video overflow-hidden border border-white/10 bg-muted mb-6">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {project.imageUrl ? (
                   <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                  />
                ) : (
                  // Fallback if no image URL
                  // abstract digital neon grid 3d render
                  <img 
                    src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80" 
                    alt="Abstract" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                )}
                
                {/* Floating links on hover */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 backdrop-blur-sm">
                  {project.projectUrl && (
                    <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-black hover:bg-primary transition-colors rounded-none">
                      <ExternalLink size={24} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-black text-white border border-white hover:border-primary hover:text-primary transition-colors rounded-none">
                      <Github size={24} />
                    </a>
                  )}
                </div>
              </div>

              {/* Text Content */}
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags?.map(tag => (
                      <span key={tag} className="text-xs font-mono px-2 py-1 border border-white/10 text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <span className="font-mono text-4xl font-bold text-white/10 group-hover:text-white/20 transition-colors">
                  0{index + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
