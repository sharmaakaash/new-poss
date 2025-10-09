import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, Check, Zap, TrendingUp, Users } from "lucide-react";
import heroMarketing from "@/assets/hero-marketing.jpg";
import { useState } from "react";
import { submitContactForm } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const HeroSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quickFormData, setQuickFormData] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: "Demo Request",
  });

  const handleQuickFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setQuickFormData({
      ...quickFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleQuickFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitContactForm({
        ...quickFormData,
        message: `Quick contact form submission. Purpose: ${quickFormData.purpose}`,
      });

      toast({
        title: "Success!",
        description: response.message || "Thank you! We'll contact you soon.",
      });

      // Reset form
      setQuickFormData({
        name: "",
        email: "",
        phone: "",
        purpose: "Demo Request",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to submit. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const features = [];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 pt-24">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroMarketing})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-background/20 to-background/60" />
        
        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block mb-4"
            >
              <div className="bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
                ⚡ #1 POS Solution for Modern Businesses
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Transform Your Business with{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Smart POS
              </span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl lg:mx-0 mx-auto leading-relaxed"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              The all-in-one platform trusted by 200,000+ businesses to streamline 
              operations, boost sales, and delight customers.
            </motion.p>

            {/* Feature Pills */}
            <motion.div
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-card/60 backdrop-blur-sm border border-primary/10 rounded-full px-4 py-2"
                >
                  <feature.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{feature.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button variant="hero" size="lg" className="text-lg group">
                Book a Demo
                <motion.span
                  className="ml-2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </Button>
              <Button variant="hero-ghost" size="lg" className="text-lg">
                View Live Demo
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              className="flex items-center gap-6 justify-center lg:justify-start text-sm"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">No Setup Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Free Trial</span>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="bg-card/60 backdrop-blur-sm border border-primary/20 rounded-xl p-10 shadow-glow-primary max-w-xl ml-auto mt-12">
              <h3 className="text-2xl font-bold mb-1">Get Started</h3>
              <p className="text-muted-foreground text-sm mb-4">Quick contact form</p>
              <form className="space-y-3" onSubmit={handleQuickFormSubmit}>
                <div>
                  <input
                    id="hero-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={quickFormData.name}
                    onChange={handleQuickFormChange}
                    required
                    className="w-full px-3 py-2 text-sm bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
                <div>
                  <input
                    id="hero-email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={quickFormData.email}
                    onChange={handleQuickFormChange}
                    required
                    className="w-full px-3 py-2 text-sm bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
                <div>
                  <input
                    id="hero-phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={quickFormData.phone}
                    onChange={handleQuickFormChange}
                    className="w-full px-3 py-2 text-sm bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
                <div>
                  <select
                    id="hero-purpose"
                    name="purpose"
                    value={quickFormData.purpose}
                    onChange={handleQuickFormChange}
                    className="w-full px-3 py-2 text-sm bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  >
                    <option>Demo Request</option>
                    <option>Sales Inquiry</option>
                    <option>Technical Support</option>
                    <option>Partnership</option>
                  </select>
                </div>
                <Button className="w-full" size="default" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="w-6 h-6 text-primary" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
