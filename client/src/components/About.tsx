import { motion } from "framer-motion";
import avatar from "@assets/generated_images/professional_developer_portrait.png";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative rounded-full overflow-hidden border-4 border-white/5 aspect-square max-w-md mx-auto">
              <img 
                src={avatar} 
                alt="Developer Portrait" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">About Me</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I am a passionate <span className="text-foreground font-medium">PHP Developer</span> with specialized expertise in <span className="text-foreground font-medium">CodeIgniter 4</span>. 
              With over 5 years of experience in web development, I focus on building efficient, secure, and scalable backend architectures.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              My approach combines clean code practices with modern problem-solving techniques. I thrive in environments that require optimizing database queries, building RESTful APIs, and integrating third-party services.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <h3 className="text-3xl font-bold text-primary mb-1 font-mono">5+</h3>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <h3 className="text-3xl font-bold text-secondary mb-1 font-mono">50+</h3>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
