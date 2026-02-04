import { motion } from "framer-motion";
import { Bell, Heart, TrendingUp } from "lucide-react";
import { useRef } from "react";

const features = [
  {
    icon: Bell,
    title: "DREAMGANGA Mode ON",
    description: "Your brain switches to English all day.",
    visual: "toggle",
  },
  {
    icon: Heart,
    title: "Fail-Safe Learning",
    description: "Miss a day. Recover. No shame.",
    visual: "streak",
  },
  {
    icon: TrendingUp,
    title: "Confidence-First Metrics",
    description: "We measure fluency, not just scores.",
    visual: "graph",
  },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  return (
    <motion.div
      className="min-w-[300px] sm:min-w-[340px] snap-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
    >
      <div className="card-elevated h-full">
        {/* Visual */}
        <div className="mb-6 h-32 bg-secondary/50 rounded-xl flex items-center justify-center overflow-hidden">
          {feature.visual === "toggle" && <ToggleVisual />}
          {feature.visual === "streak" && <StreakVisual />}
          {feature.visual === "graph" && <GraphVisual />}
        </div>

        {/* Content */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <feature.icon className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold text-lg">{feature.title}</h3>
        </div>
        <p className="text-body">{feature.description}</p>
      </div>
    </motion.div>
  );
};

const ToggleVisual = () => (
  <div className="flex flex-col items-center gap-3">
    <motion.div
      className="w-16 h-9 bg-primary rounded-full relative cursor-pointer"
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        className="absolute right-1.5 top-1.5 w-6 h-6 bg-white rounded-full shadow-sm"
        animate={{ x: [0, 2, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      />
    </motion.div>
    <div className="flex gap-2">
      {["🔔", "📱", "💬"].map((emoji, i) => (
        <motion.span
          key={i}
          className="text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + i * 0.2, repeat: Infinity, repeatDelay: 3 }}
        >
          {emoji}
        </motion.span>
      ))}
    </div>
  </div>
);

const StreakVisual = () => (
  <div className="flex items-center gap-2">
    {[1, 2, 3, 4, 5, 6, 7].map((day, i) => (
      <motion.div
        key={day}
        className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${
          day === 4
            ? "bg-warning/20 text-warning border-2 border-dashed border-warning"
            : day < 4
            ? "bg-success/20 text-success"
            : "bg-primary/20 text-primary"
        }`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: i * 0.1 }}
      >
        {day === 4 ? "↺" : "✓"}
      </motion.div>
    ))}
  </div>
);

const GraphVisual = () => (
  <div className="flex items-end gap-2 h-20">
    {[40, 55, 50, 65, 70, 75, 82].map((height, i) => (
      <motion.div
        key={i}
        className="w-6 bg-primary/20 rounded-t-md relative overflow-hidden"
        style={{ height: `${height}%` }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: i * 0.1, duration: 0.4 }}
      >
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-md"
          initial={{ height: "0%" }}
          animate={{ height: "100%" }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
        />
      </motion.div>
    ))}
  </div>
);

const FeaturesSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="section-padding overflow-hidden">
      <div className="container-wide">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium mb-3">What makes us different</p>
          <h2 className="text-section-title">The DREAMGANGA System</h2>
        </motion.div>

        {/* Horizontal Scroll Cards */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>

        {/* Scroll indicator for mobile */}
        <div className="flex justify-center gap-2 mt-6 sm:hidden">
          {features.map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-primary/20"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
