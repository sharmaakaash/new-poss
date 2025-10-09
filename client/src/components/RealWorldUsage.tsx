import { motion } from "framer-motion";
import usageCafe from "@/assets/usage-cafe.jpg";
import usageRetail from "@/assets/usage-retail.jpg";
import usageRestaurant from "@/assets/usage-restaurant.jpg";
import usageGrocery from "@/assets/usage-grocery.jpg";

const usageCases = [
  {
    image: usageCafe,
    title: "Coffee Shops",
    category: "Hospitality",
  },
  {
    image: usageRetail,
    title: "Retail Stores",
    category: "Fashion & Apparel",
  },
  {
    image: usageRestaurant,
    title: "Restaurants",
    category: "Fine Dining",
  },
  {
    image: usageGrocery,
    title: "Grocery Stores",
    category: "Convenience",
  },
];

const RealWorldUsage = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trusted by Businesses Everywhere
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how businesses like yours are thriving with our POS system
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {usageCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-[4/5] cursor-pointer"
            >
              {/* Image */}
              <motion.img
                src={useCase.image}
                alt={useCase.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="text-sm text-primary font-medium mb-1">
                  {useCase.category}
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  {useCase.title}
                </h3>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-xl transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Join thousands of successful businesses
          </p>
          <motion.button
            className="bg-gradient-primary text-foreground font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-glow-primary transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default RealWorldUsage;
