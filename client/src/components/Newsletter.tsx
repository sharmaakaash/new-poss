import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Newsletter = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-primary opacity-10"
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-card/60 backdrop-blur-sm border border-primary/20 rounded-3xl p-12 text-center shadow-glow-primary">
            <motion.div
              className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Mail className="w-8 h-8 text-primary" />
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated with{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Our Newsletter
              </span>
            </h2>

            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Get the latest tips, trends, and exclusive offers delivered straight to your inbox
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all text-base"
              />
              <Button size="lg" className="px-8">
                Subscribe
              </Button>
            </form>

            <p className="text-sm text-muted-foreground mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
