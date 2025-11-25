import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_dark_tech_background_with_neon_lines.png";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background z-10" />
        <img 
          src={heroBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="container relative z-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-mono mb-6">
            Available for Hire
          </span>
          
          <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
            Hi, I'm a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">PHP & CodeIgniter</span> Developer
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light">
            Building robust, scalable backend solutions and crafting seamless user experiences with modern web technologies.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[160px] h-12 text-base shadow-[0_0_20px_-5px_hsl(var(--primary))]"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/20 hover:bg-white/5 min-w-[160px] h-12 text-base"
            >
              Download Resume <Download className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
          <div className="w-1 h-1 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
