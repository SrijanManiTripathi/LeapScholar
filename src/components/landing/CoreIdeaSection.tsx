import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CoreIdeaSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref}>
      <div className="container-tight">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            It's not about{" "}
            <span className="text-muted-foreground line-through decoration-2">
              more content
            </span>
            .
            <br />
            <span className="relative inline-block mt-2">
              It's about{" "}
              <motion.span
                className="gradient-text relative"
                initial={{ opacity: 0.5 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                daily flow
                <motion.span
                  className="absolute -bottom-2 left-0 h-1 bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "100%" } : {}}
                  transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                />
              </motion.span>
              .
            </span>
          </h2>
          <motion.p
            className="text-body-large max-w-lg mx-auto mt-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1, duration: 0.5 }}
          >
            Like the Ganga, confidence flows from consistent daily practice — not occasional floods of effort.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CoreIdeaSection;
