import { motion } from "framer-motion";
import { ShoppingCart, Eye } from "lucide-react";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const products = [
  {
    title: "UI Component Kit",
    description: "200+ premium UI components for Figma. Speed up your design workflow.",
    price: 49,
    image: product1,
  },
  {
    title: "Website Template Pack",
    description: "5 professionally designed website templates ready for customization.",
    price: 39,
    image: product2,
  },
  {
    title: "Icon Collection",
    description: "500+ hand-crafted icons in multiple formats. Perfect for any project.",
    price: 29,
    image: product3,
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-24 lg:py-32 section-gradient">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">Shop</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Digital Products
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group card-hover rounded-2xl overflow-hidden bg-background border border-border"
            >
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center">
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4 py-2 rounded-full bg-background/90 text-foreground text-sm font-medium flex items-center gap-2">
                    <Eye size={16} /> Preview
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {product.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold text-foreground">
                    ${product.price}
                  </span>
                  <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                    <ShoppingCart size={16} /> Buy Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          Secure payments powered by Stripe. Instant digital delivery.
        </motion.p>
      </div>
    </section>
  );
};

export default ProductsSection;
