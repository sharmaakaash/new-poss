import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Owner, Bloom Boutique",
      content: "This POS system transformed our retail operations. Sales tracking is effortless, and our customers love the quick checkout process. Best investment we've made!",
      rating: 5,
      avatar: "SJ",
    },
    {
      name: "Michael Chen",
      role: "Manager, Urban Eats Restaurant",
      content: "The restaurant-specific features are incredible. Order management has never been smoother, and the kitchen display system eliminated so many errors.",
      rating: 5,
      avatar: "MC",
    },
    {
      name: "Emily Rodriguez",
      role: "CEO, FreshMart Groceries",
      content: "Inventory management used to be our biggest headache. Now it's automated and accurate. The analytics help us make smarter purchasing decisions.",
      rating: 5,
      avatar: "ER",
    },
    {
      name: "David Thompson",
      role: "Owner, Café Corner",
      content: "Setup was incredibly easy, and the support team is always there when we need them. The system pays for itself with the time it saves us.",
      rating: 5,
      avatar: "DT",
    },
    {
      name: "Lisa Martinez",
      role: "Director, StyleHub Fashion",
      content: "The multi-location support is perfect for our chain. We can monitor all stores in real-time and the reporting is comprehensive yet easy to understand.",
      rating: 5,
      avatar: "LM",
    },
    {
      name: "James Wilson",
      role: "Owner, Tech Haven",
      content: "Being able to integrate with our existing tools was crucial. This POS system connected seamlessly with everything we use. Highly recommended!",
      rating: 5,
      avatar: "JW",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/95" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Clients{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">Say</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from businesses that have transformed their operations
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2 h-full">
                    <div className="bg-card/60 backdrop-blur-sm border border-primary/10 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
                      <Quote className="w-10 h-10 text-primary/30 mb-4" />
                      
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                        ))}
                      </div>

                      <p className="text-foreground/90 leading-relaxed mb-6 flex-grow">
                        "{testimonial.content}"
                      </p>

                      <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/50">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center font-bold text-primary">
                          {testimonial.avatar}
                        </div>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12" />
            <CarouselNext className="hidden md:flex -right-12" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
