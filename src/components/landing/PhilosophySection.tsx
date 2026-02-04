import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Droplets, X, Check } from "lucide-react";

const beliefs = [
  {
    text: "English is not a subject; it is a habit.",
    emphasis: "habit"
  },
  {
    text: "Confidence grows through repetition, not perfection.",
    emphasis: "repetition"
  },
  {
    text: "Small daily actions outperform intense last-minute preparation.",
    emphasis: "daily"
  }
];

const rejections = [
  "Long, exhausting lessons",
  "Shame-based streak systems",
  "Test-only thinking without confidence building"
];

const principles = [
  { title: "Behavior before content", icon: "🧠" },
  { title: "Progress over pressure", icon: "📈" },
  { title: "Consistency over intensity", icon: "🌊" }
];

const PhilosophySection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="section-padding bg-background">
      <div className="container-tight">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <Droplets className="w-8 h-8 text-primary" />
          </motion.div>
          <p className="text-primary font-medium mb-3">Our Philosophy</p>
          <h2 className="text-section-title mb-4">The DREAMGANGA Philosophy</h2>
          <p className="text-body-large max-w-xl mx-auto">
            Why we exist and what we fundamentally believe about learning English.
          </p>
        </motion.div>

        {/* Origin of the Name */}
        <motion.div
          className="card-elevated p-8 mb-12 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/30 via-primary to-primary/30" />
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
          
          <div className="relative">
            <p className="text-xs text-primary font-medium tracking-wider uppercase mb-4">
              Origin of the Name
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <motion.div
                className="p-6 rounded-xl bg-secondary/50 border border-border"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
              >
                <span className="text-3xl mb-4 block">✨</span>
                <h4 className="font-semibold text-lg mb-2">"Dream"</h4>
                <p className="text-body text-sm">
                  Global ambition — study abroad, international careers, the confidence to speak anywhere in the world.
                </p>
              </motion.div>
              
              <motion.div
                className="p-6 rounded-xl bg-secondary/50 border border-border"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <span className="text-3xl mb-4 block">🌊</span>
                <h4 className="font-semibold text-lg mb-2">"Ganga"</h4>
                <p className="text-body text-sm">
                  Daily flow, consistency, slow but unstoppable progress — like India's eternal river.
                </p>
              </motion.div>
            </div>
            
            <motion.p
              className="text-center text-lg font-medium italic text-foreground/80"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
            >
              "English confidence is built like a river — through daily flow, not bursts of effort."
            </motion.p>
          </div>
        </motion.div>

        {/* What We Believe */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-center mb-8">What We Believe</h3>
          <div className="space-y-4">
            {beliefs.map((belief, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-xl bg-primary/5 border border-primary/10 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <p className="text-lg font-medium">
                  {belief.text.split(belief.emphasis).map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <motion.span
                          className="relative inline-block gradient-text"
                          initial={{ opacity: 0.5 }}
                          animate={isInView ? { opacity: 1 } : {}}
                          transition={{ delay: 0.8 + index * 0.1 }}
                        >
                          {belief.emphasis}
                          <motion.span
                            className="absolute -bottom-1 left-0 h-0.5 bg-primary rounded-full"
                            initial={{ width: 0 }}
                            animate={isInView ? { width: "100%" } : {}}
                            transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                          />
                        </motion.span>
                      )}
                    </span>
                  ))}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* What We Reject */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-center mb-8">What We Reject</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {rejections.map((rejection, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <X className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground line-through">{rejection}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Design Principles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-center mb-8">Our Design Principles</h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                className="card-elevated text-center p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <span className="text-3xl mb-4 block">{principle.icon}</span>
                <div className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-success" />
                  <p className="font-medium">{principle.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;
