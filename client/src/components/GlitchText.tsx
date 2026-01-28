import { motion } from "framer-motion";

interface GlitchTextProps {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  delay?: number;
}

export function GlitchText({ text, as: Component = "h1", className = "", delay = 0 }: GlitchTextProps) {
  return (
    <Component className={`relative inline-block group ${className}`}>
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
        className="relative z-10 block"
      >
        {text}
      </motion.span>
      
      {/* Glitch Layers */}
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-primary opacity-0 group-hover:opacity-70 group-hover:translate-x-[-2px] transition-all duration-100 mix-blend-screen select-none">
        {text}
      </span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-accent opacity-0 group-hover:opacity-70 group-hover:translate-x-[2px] transition-all duration-100 mix-blend-screen select-none">
        {text}
      </span>
    </Component>
  );
}
