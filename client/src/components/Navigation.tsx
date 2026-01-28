import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/experience", label: "EXP" },
  { href: "/skills", label: "SKILLS" },
  { href: "/projects", label: "WORK" },
  { href: "/contact", label: "CONTACT" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Floating Nav */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-8 left-1/2 -translate-x-1/2 z-50 hidden md:flex gap-1 bg-black/50 backdrop-blur-md border border-white/10 p-1"
      >
        {links.map((link) => {
          const isActive = location === link.href;
          return (
            <Link key={link.href} href={link.href} className="relative group">
              <div className={`
                relative px-6 py-2 text-sm font-mono font-bold uppercase transition-all duration-300
                ${isActive ? "text-black bg-primary" : "text-white hover:text-primary"}
              `}>
                {link.label}
                {/* Glitch hover effect line */}
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </div>
            </Link>
          );
        })}
      </motion.nav>

      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 right-6 z-50 md:hidden p-2 bg-primary text-black border-2 border-white"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      <div className={`
        fixed inset-0 bg-black/95 z-40 flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-500
        ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}>
        {links.map((link, i) => (
          <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
            <span className="text-4xl font-display font-black text-transparent text-stroke hover:text-primary hover:text-stroke-0 transition-all cursor-pointer">
              {link.label}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
