import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experience = [
  {
    company: "TechSolutions Inc.",
    role: "Senior PHP Developer",
    duration: "2022 - Present",
    description: "Leading the backend team in developing scalable web applications. Optimized database queries reducing load time by 40%.",
    stack: ["CodeIgniter 4", "MySQL", "Docker", "AWS"]
  },
  {
    company: "Creative Web Agency",
    role: "Web Developer",
    duration: "2019 - 2022",
    description: "Developed custom CMS solutions for clients. Integrated multiple payment gateways and REST APIs.",
    stack: ["PHP", "CodeIgniter 3", "jQuery", "Bootstrap"]
  },
  {
    company: "Freelance",
    role: "Junior Developer",
    duration: "2018 - 2019",
    description: "Built small to medium scale websites for local businesses. Handled full lifecycle development.",
    stack: ["HTML/CSS", "PHP", "MySQL"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Professional Experience</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My journey in the software development industry.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />

          <div className="space-y-12">
            {experience.map((job, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:text-right" : "md:flex-row-reverse md:text-left"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[20px] md:left-1/2 top-0 transform -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-background border-2 border-primary z-10 shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
                  <Briefcase className="w-4 h-4 text-primary" />
                </div>

                {/* Content Wrapper to create 50% width */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="bg-card p-6 rounded-xl border border-white/10 hover:border-primary/30 transition-colors shadow-lg">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono mb-4">
                      {job.duration}
                    </span>
                    <h3 className="text-xl font-bold text-foreground">{job.role}</h3>
                    <h4 className="text-lg text-secondary font-medium mb-3">{job.company}</h4>
                    <p className="text-muted-foreground text-sm mb-4">
                      {job.description}
                    </p>
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                      {job.stack.map((tech) => (
                        <span key={tech} className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Empty spacer for the other side */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
