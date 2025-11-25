import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Import generated images
import project1 from "@assets/generated_images/modern_analytics_dashboard_ui.png";
import project2 from "@assets/generated_images/e-commerce_platform_ui.png";
import project3 from "@assets/generated_images/saas_landing_page_ui.png";

const projects = [
  {
    title: "Corporate Dashboard",
    description: "A comprehensive analytics dashboard for corporate data visualization using CodeIgniter 4 and Chart.js.",
    image: project1,
    tags: ["CodeIgniter 4", "MySQL", "Chart.js", "Bootstrap 5"],
    liveUrl: "#",
    repoUrl: "#"
  },
  {
    title: "ShopEase E-commerce",
    description: "Full-featured e-commerce platform with payment gateway integration, cart management, and admin panel.",
    image: project2,
    tags: ["PHP", "Stripe API", "jQuery", "MySQL"],
    liveUrl: "#",
    repoUrl: "#"
  },
  {
    title: "TechLaunch SaaS",
    description: "Landing page and user management system for a SaaS startup, featuring subscription handling.",
    image: project3,
    tags: ["CodeIgniter 4", "Tailwind CSS", "REST API", "AJAX"],
    liveUrl: "#",
    repoUrl: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
             A selection of my recent work showcasing robust backend architecture and modern frontend integration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-xl overflow-hidden bg-card border border-white/10 hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-primary/10 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3 mt-auto">
                  <Button size="sm" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                    <ExternalLink className="w-4 h-4 mr-2" /> Demo
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 border-white/20">
                    <Github className="w-4 h-4 mr-2" /> Repo
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
