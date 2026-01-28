import { PageTransition } from "@/components/PageTransition";
import { useSkills } from "@/hooks/use-portfolio";
import { motion } from "framer-motion";

export default function Skills() {
  const { data: skills, isLoading } = useSkills();

  // Group by category
  const categories = skills?.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>) || {};

  if (isLoading) return <div className="text-white p-24 font-mono">LOADING_SKILLS...</div>;

  return (
    <PageTransition>
      <div className="py-12">
        <h1 className="text-6xl md:text-9xl font-display font-black text-transparent text-stroke mb-20 text-center">
          ARSENAL
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(categories).map(([category, items], i) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-white/10 p-6 relative overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-6xl font-black font-display text-white">{i + 1}</span>
              </div>

              <h2 className="text-2xl font-display font-bold text-white mb-8 uppercase tracking-wider border-b border-white/10 pb-4">
                {category}
              </h2>

              <div className="space-y-6">
                {items.map((skill) => (
                  <div key={skill.id} className="space-y-2">
                    <div className="flex justify-between font-mono text-sm">
                      <span className="text-muted-foreground">{skill.name}</span>
                      <span className="text-primary">{skill.proficiency}%</span>
                    </div>
                    {/* Neon Progress Bar */}
                    <div className="h-2 bg-black border border-white/10 w-full relative overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary/50 to-primary shadow-[0_0_10px_rgba(0,255,0,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
