import { PageTransition } from "@/components/PageTransition";
import { useExperience, useEducation } from "@/hooks/use-portfolio";
import { motion } from "framer-motion";
import { Calendar, Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  const { data: experience, isLoading: loadingExp } = useExperience();
  const { data: education, isLoading: loadingEdu } = useEducation();

  if (loadingExp || loadingEdu) return <div className="text-white p-24 font-mono">LOADING_DATA...</div>;

  return (
    <PageTransition>
      <div className="py-12">
        <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-20 text-center">
          TIMELINE
        </h1>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* EXPERIENCE COLUMN */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary text-black">
                <Briefcase size={24} />
              </div>
              <h2 className="text-3xl font-display text-primary">EXPERIENCE</h2>
            </div>

            <div className="relative border-l-2 border-white/10 ml-6 pl-12 space-y-16">
              {experience?.map((job, index) => (
                <motion.div 
                  key={job.id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[55px] top-0 w-4 h-4 bg-black border-2 border-primary group-hover:bg-primary transition-colors" />
                  
                  <span className="font-mono text-sm text-primary mb-2 block">{job.duration}</span>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                    {job.role}
                  </h3>
                  <h4 className="text-xl text-muted-foreground font-display mb-4">
                    @{job.company}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed font-body">
                    {job.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* EDUCATION COLUMN */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-secondary text-white">
                <GraduationCap size={24} />
              </div>
              <h2 className="text-3xl font-display text-secondary">EDUCATION</h2>
            </div>

            <div className="relative border-l-2 border-white/10 ml-6 pl-12 space-y-16">
              {education?.map((edu, index) => (
                <motion.div 
                  key={edu.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[55px] top-0 w-4 h-4 bg-black border-2 border-secondary group-hover:bg-secondary transition-colors" />
                  
                  <span className="font-mono text-sm text-secondary mb-2 block">{edu.year}</span>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-secondary transition-colors">
                    {edu.degree}
                  </h3>
                  <h4 className="text-xl text-muted-foreground font-display mb-4">
                    {edu.school}
                  </h4>
                  {edu.description && (
                    <p className="text-muted-foreground leading-relaxed font-body">
                      {edu.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
