import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DeviceMockup from "./DeviceMockup";

import restaurantDesktop from "@/assets/resturant-desktop.png";
import restaurantMobile from "@/assets/resturant.jpeg";
import vendorDesktop from "@/assets/vendor-desktop.jpg";
import vendorMobile from "@/assets/vendor.jpeg";
import retailDesktop from "@/assets/retail-desktop.jpg";
import retailMobile from "@/assets/retail.jpeg";
import payrollDesktop from "@/assets/payroll-desktop.jpg";
import payrollMobile from "@/assets/payroll.jpeg";

interface TabContent {
  id: string;
  label: string;
  desktopImage: string;
  mobileImage: string;
}

const tabs: TabContent[] = [
  {
    id: "restaurant",
    label: "Restaurant POS",
    desktopImage: restaurantDesktop,
    mobileImage: restaurantMobile,
  },
  {
    id: "vendor",
    label: "Vendors POS",
    desktopImage: vendorDesktop,
    mobileImage: vendorMobile,
  },
  {
    id: "retail",
    label: "Retail POS",
    desktopImage: retailDesktop,
    mobileImage: retailMobile,
  },
  {
    id: "payroll",
    label: "Payroll",
    desktopImage: payrollDesktop,
    mobileImage: payrollMobile,
  },
];

const ProductShowcase = () => {
  const [activeTab, setActiveTab] = useState("restaurant");

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            See Our Platform in Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore how our POS system adapts to different business needs
          </p>
        </motion.div>

        {/* Device Mockups */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="mb-12"
          >
            {/* Desktop Mockup - Hidden on mobile */}
            <div className="hidden lg:block max-w-2xl mx-auto">
              <DeviceMockup
                type="desktop"
                image={currentTab.desktopImage}
                delay={0}
              />
            </div>

            {/* Mobile Mockup - Visible only on mobile/tablet */}
            <div className="lg:hidden flex justify-center">
              <DeviceMockup
                type="mobile"
                image={currentTab.mobileImage}
                delay={0}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Tab Navigation - Below frames */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full max-w-2xl"
          >
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto gap-2 bg-card/50 p-2">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300 py-3 px-4 rounded-md text-sm md:text-base"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;
