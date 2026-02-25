import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Designing for Accessibility: A Practical Guide",
    excerpt: "How I approach inclusive design in every project and why it matters for your users.",
    date: "Feb 20, 2026",
    category: "Design",
  },
  {
    title: "My Favorite Tools for Frontend Development in 2026",
    excerpt: "A curated list of tools and workflows that keep me productive and creative.",
    date: "Feb 10, 2026",
    category: "Development",
  },
  {
    title: "From Concept to Launch: Building a Design System",
    excerpt: "Lessons learned creating a scalable design system for a growing startup.",
    date: "Jan 28, 2026",
    category: "Case Study",
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">Blog</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Latest Articles
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="mb-4">
                <span className="text-xs font-medium tracking-wider uppercase text-primary">
                  {post.category}
                </span>
                <span className="mx-2 text-border">•</span>
                <span className="text-xs text-muted-foreground">{post.date}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {post.excerpt}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all duration-300">
                Read More <ArrowRight size={14} />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
