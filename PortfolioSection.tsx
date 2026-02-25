import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    title: "Dashboard Redesign",
    category: "UI/UX Design",
    description: "A comprehensive redesign of an analytics dashboard, focusing on clarity and user efficiency.",
    image: project1,
    link: "#",
  },
  {
    title: "Mobile Banking App",
    category: "App Design",
    description: "End-to-end design for a modern mobile banking experience with seamless navigation.",
    image: project2,
    link: "#",
  },
  {
    title: "Brand Identity System",
    category: "Branding",
    description: "Complete brand identity including logo, color system, typography, and guidelines.",
    image: project3,
    link: "#",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">Portfolio</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Selected Work
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group card-hover rounded-2xl overflow-hidden bg-card border border-border"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-medium tracking-wider uppercase text-primary mb-2">
                  {project.category}
                </p>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:opacity-70 transition-opacity"
                >
                  View Project <ExternalLink size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
