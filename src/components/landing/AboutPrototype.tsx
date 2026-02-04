import { motion } from "framer-motion";
import { Lightbulb, Layers, Heart, Palette, ChevronDown } from "lucide-react";
import { useState } from "react";

const details = [
  {
    icon: Lightbulb,
    title: "Product Strategy",
    content: "Behavior-first design focusing on habit formation over content consumption.",
  },
  {
    icon: Layers,
    title: "UX Flow",
    content: "Minimal friction, clear progress indicators, and fail-safe recovery systems.",
  },
  {
    icon: Heart,
    title: "Engagement Logic",
    content: "Streak healing, micro-rewards, and confidence-based progression.",
  },
  {
    icon: Palette,
    title: "Visual Design",
    content: "Clean, modern, and intentional. Every element serves a purpose.",
  },
];

const AboutPrototype = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Glass Card */}
          <div className="card-glass relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

            <div className="relative">
              <p className="text-xs text-primary font-medium tracking-wider uppercase mb-4">
                About This Prototype
              </p>

              <h3 className="text-xl sm:text-2xl font-semibold mb-4 max-w-xl">
                This prototype demonstrates how IELTS prep changes when you design
                for human behavior, not content overload.
              </h3>

              <p className="text-body mb-6">
                DREAMGANGA is built with empathy for Indian learners who've tried everything but
                still freeze when speaking. Like the river it's named after, it flows daily.
              </p>

              {/* Expandable Details */}
              <motion.button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"
              >
                {expanded ? "Show less" : "Explore the thinking"}
                <motion.div
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </motion.button>

              <motion.div
                initial={false}
                animate={{
                  height: expanded ? "auto" : 0,
                  opacity: expanded ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid sm:grid-cols-2 gap-4 pt-6 mt-6 border-t border-border">
                  {details.map((detail, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3 p-4 rounded-xl bg-background/50"
                      initial={{ opacity: 0, y: 10 }}
                      animate={expanded ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <detail.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-1">{detail.title}</p>
                        <p className="text-xs text-muted-foreground">{detail.content}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPrototype;
