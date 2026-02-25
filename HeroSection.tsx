import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-30"
          loading="eager" />

        <div className="absolute inset-0 hero-gradient bg-cyan-500 border border-red-300 shadow-md opacity-90" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground mb-6">


        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-serif md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6 text-[#0b1e0c]/[0.59] text-3xl text-center mx-0 px-0">Tazul Business Growth Agency


          <br />
          <span className="text-gradient">Islam</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-lg mx-auto text-lg text-muted-foreground mb-10">

          Crafting thoughtful digital experiences through design and code.
          Building products people love to use.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex items-center justify-center gap-4">

          <a
            href="#portfolio"
            className="px-7 py-3 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">

            View My Work
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-full border border-border text-foreground font-medium text-sm hover:bg-secondary transition-colors">

            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#portfolio"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors">

        <ArrowDown size={20} className="animate-bounce" />
      </motion.a>
    </section>);

};

export default HeroSection;