import { motion } from "framer-motion";
import { Database, Layout, Terminal, Server, Code, Globe, GitBranch, Settings } from "lucide-react";

const skills = {
  backend: [
    { name: "PHP 8+", icon: <Code className="w-5 h-5 text-primary" />, level: 95 },
    { name: "CodeIgniter 4", icon: <Server className="w-5 h-5 text-primary" />, level: 90 },
    { name: "REST APIs", icon: <Globe className="w-5 h-5 text-primary" />, level: 85 },
    { name: "MySQL", icon: <Database className="w-5 h-5 text-primary" />, level: 90 },
  ],
  frontend: [
    { name: "HTML5 & CSS3", icon: <Layout className="w-5 h-5 text-secondary" />, level: 90 },
    { name: "JavaScript", icon: <Terminal className="w-5 h-5 text-secondary" />, level: 80 },
    { name: "jQuery", icon: <Code className="w-5 h-5 text-secondary" />, level: 85 },
    { name: "Bootstrap 5", icon: <Layout className="w-5 h-5 text-secondary" />, level: 90 },
  ],
  tools: [
    { name: "Git & GitLab", icon: <GitBranch className="w-5 h-5 text-muted-foreground" />, level: 85 },
    { name: "VS Code", icon: <Code className="w-5 h-5 text-muted-foreground" />, level: 95 },
    { name: "Postman", icon: <Settings className="w-5 h-5 text-muted-foreground" />, level: 90 },
    { name: "XAMPP", icon: <Server className="w-5 h-5 text-muted-foreground" />, level: 95 },
  ]
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Technical Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My proficiency spans across the full stack, with a heavy emphasis on robust backend development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Backend */}
          <SkillCategory title="Backend" items={skills.backend} delay={0} />
          {/* Frontend */}
          <SkillCategory title="Frontend" items={skills.frontend} delay={0.2} />
          {/* Tools */}
          <SkillCategory title="Tools & DevOps" items={skills.tools} delay={0.4} />
        </div>
      </div>
    </section>
  );
}

function SkillCategory({ title, items, delay }: { title: string, items: any[], delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="p-6 rounded-2xl glass-card"
    >
      <h3 className="text-xl font-bold mb-6 text-center border-b border-white/10 pb-4">{title}</h3>
      <div className="space-y-6">
        {items.map((skill, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-md bg-white/5 border border-white/10">
                  {skill.icon}
                </div>
                <span className="font-medium">{skill.name}</span>
              </div>
              <span className="text-xs font-mono text-muted-foreground">{skill.level}%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: delay + 0.2 }}
                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
