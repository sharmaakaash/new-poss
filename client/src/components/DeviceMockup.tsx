import { motion } from "framer-motion";

interface DeviceMockupProps {
  type: "desktop" | "mobile";
  image: string;
  delay?: number;
}

const DeviceMockup = ({ type, image, delay = 0 }: DeviceMockupProps) => {
  if (type === "desktop") {
    return (
      <motion.div
        className="relative group"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay }}
        whileHover={{ scale: 1.02, rotateY: 2 }}
      >
        {/* Desktop Frame */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-card border-2 border-primary/20">
          {/* Screen Bezel */}
          <div className="bg-card border-b border-border p-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-destructive/50" />
              <div className="w-3 h-3 rounded-full bg-accent/50" />
              <div className="w-3 h-3 rounded-full bg-primary/50" />
            </div>
          </div>

          {/* Screen Content */}
          <div className="relative aspect-[16/10] bg-background">
            <motion.img
              src={image}
              alt="Desktop POS Interface"
              className="w-full h-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: delay + 0.2 }}
            />
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/0 via-transparent to-accent/0 opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
          </div>
        </div>

        {/* Laptop Base */}
        <div className="h-4 bg-gradient-to-b from-card to-secondary rounded-b-2xl mx-auto w-[90%]" />
        <div className="h-2 bg-secondary rounded-b-lg mx-auto w-[70%]" />
      </motion.div>
    );
  }

  return (
    <motion.div
      className="relative group mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.05, rotateY: -2 }}
    >
      {/* Mobile Frame */}
      <div className="relative w-[230px] mx-auto sm:w-[240px]">
        {/* Phone Body */}
        <div className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-card border-[6px] border-card sm:border-[8px]">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-card rounded-b-2xl z-10 sm:w-32 sm:h-6" />
          
          {/* Screen */}
          <div className="relative aspect-[9/18] bg-background overflow-hidden sm:aspect-[9/19.5]">
            <motion.img
              src={image}
              alt="Mobile POS Interface"
              className="w-full h-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: delay + 0.2 }}
            />
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-accent/0 opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-muted-foreground/30 rounded-full sm:bottom-2 sm:w-20" />
        </div>

        {/* Side Buttons */}
        <div className="absolute right-0 top-16 w-1 h-8 bg-card rounded-l-sm sm:top-24 sm:h-12" />
        <div className="absolute right-0 top-28 w-1 h-10 bg-card rounded-l-sm sm:top-40 sm:h-16" />
        <div className="absolute left-0 top-24 w-1 h-6 bg-card rounded-r-sm sm:top-32 sm:h-8" />
      </div>
    </motion.div>
  );
};

export default DeviceMockup;
