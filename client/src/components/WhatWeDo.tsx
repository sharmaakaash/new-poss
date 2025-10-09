import { motion } from "framer-motion";
import { ShoppingCart, Users, FileText, Package, CreditCard, TrendingUp } from "lucide-react";
import retailDesktop from "@/assets/retail-desktop.jpg";
import restaurantDesktop from "@/assets/restaurant-desktop.jpg";
import payrollDesktop from "@/assets/payroll-desktop.jpg";
import vendorDesktop from "@/assets/vendor-desktop.jpg";

const WhatWeDo = () => {
  const features = [
    {
      icon: ShoppingCart,
      title: "Retail Billing",
      description: "Fast and efficient billing system for retail stores with inventory tracking",
      image: retailDesktop,
    },
    {
      icon: CreditCard,
      title: "Payment Processing",
      description: "Accept all payment methods with secure transaction processing",
      image: restaurantDesktop,
    },
    {
      icon: Users,
      title: "Payroll Management",
      description: "Automated payroll system with attendance tracking and salary management",
      image: payrollDesktop,
    },
    {
      icon: FileText,
      title: "Invoice & Reports",
      description: "Generate professional invoices and comprehensive business reports",
      image: vendorDesktop,
    },
    {
      icon: Package,
      title: "Inventory Control",
      description: "Real-time inventory tracking with automated alerts and reordering",
      image: retailDesktop,
    },
    {
      icon: TrendingUp,
      title: "Analytics Dashboard",
      description: "Data-driven insights to help you make better business decisions",
      image: restaurantDesktop,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <motion.div
        className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What We <span className="bg-gradient-primary bg-clip-text text-transparent">Provide</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive POS solutions designed to streamline every aspect of your business operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card/60 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
                <div className="relative w-full h-48 mb-6 rounded-lg overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
