import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  { traditional: "Content dump", dreamganga: "Habit system" },
  { traditional: "Scores focus", dreamganga: "Confidence focus" },
  { traditional: "Shame on failure", dreamganga: "Recovery built-in" },
  { traditional: "Long lessons", dreamganga: "Daily micro-tasks" },
  { traditional: "Passive watching", dreamganga: "Active speaking" },
];

const ComparisonSection = () => {
  return (
    <section className="section-padding">
      <div className="container-wide">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium mb-3">The difference</p>
          <h2 className="text-section-title">This Isn't Another IELTS App</h2>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 gap-4 sm:gap-8">
            {/* Traditional Header */}
            <div className="text-center pb-4">
              <p className="text-sm text-muted-foreground mb-1">Traditional IELTS Apps</p>
              <p className="font-medium text-muted-foreground/70">The old way</p>
            </div>

            {/* DREAMGANGA Header */}
            <div className="text-center pb-4">
              <p className="text-sm text-primary mb-1">DREAMGANGA</p>
              <p className="font-semibold">The flowing way</p>
            </div>

            {/* Comparison Rows */}
            {comparisons.map((item, index) => (
              <motion.div
                key={index}
                className="contents"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Traditional */}
                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border/30">
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <X className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                  <span className="text-sm text-muted-foreground">{item.traditional}</span>
                </div>

                {/* DREAMGANGA */}
                <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{item.dreamganga}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonSection;
