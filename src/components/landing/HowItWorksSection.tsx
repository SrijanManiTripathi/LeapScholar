import { motion } from "framer-motion";
import { Mic, Headphones, BarChart3, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Mic,
    title: "Daily Micro Task",
    description: "10–15 minutes. That's it. Short, focused, and fits your day.",
    time: "10–15 min",
  },
  {
    number: "02",
    icon: Headphones,
    title: "Speak, Listen, Record",
    description: "Real practice, not passive learning. Your voice matters here.",
    time: "Active",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Track Confidence Growth",
    description: "Watch your fluency improve week over week. Data you can feel.",
    time: "Weekly",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-wide">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium mb-3">Simple by design</p>
          <h2 className="text-section-title">How DREAMGANGA Works</h2>
        </motion.div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute left-8 top-12 bottom-12 w-px bg-border hidden sm:block" />

            <div className="space-y-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <div className="flex gap-6 items-start">
                    {/* Step number and icon */}
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-center">
                        <step.icon className="w-7 h-7 text-primary" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-mono text-muted-foreground">
                          {step.number}
                        </span>
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                          {step.time}
                        </span>
                      </div>
                      <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
                      <p className="text-body max-w-md">{step.description}</p>
                    </div>

                    {/* Checkmark for completed feel */}
                    <div className="hidden sm:flex items-center pt-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.15 }}
                      >
                        <CheckCircle2 className="w-6 h-6 text-success" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
