import { motion } from "framer-motion";
import headerBg from "@assets/generated_images/abstract_data_flow_visualization_in_deep_blue_and_emerald_green.png";

export function Header() {
  return (
    <div className="relative w-full h-48 md:h-64 overflow-hidden bg-slate-900 rounded-b-3xl shadow-xl">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: `url(${headerBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900/40" />
      
      {/* Content */}
      <div className="relative h-full container mx-auto px-6 flex flex-col justify-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 mb-3 text-xs font-medium tracking-wider text-primary-foreground bg-primary/90 rounded-full uppercase">
            Beta v1.0
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-display tracking-tight">
            Data<span className="text-primary">Flow</span>
          </h1>
          <p className="mt-2 text-slate-200 text-lg max-w-md font-light">
            Transform raw data into actionable insights. Edit, manage, and export to Excel in seconds.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
