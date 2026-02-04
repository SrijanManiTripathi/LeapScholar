import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const FinalCTA = () => {
  return (
    <section className="section-padding">
      <div className="container-tight">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Icon */}
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-8"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <Sparkles className="w-8 h-8 text-primary" />
          </motion.div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Ready to Speak English
            <br />
            <span className="gradient-text">Without Fear?</span>
          </h2>

          {/* Subheadline */}
          <p className="text-body-large max-w-md mx-auto mb-10">
            Join the 28-day habit sprint. Build confidence that flows like a river.
          </p>

          {/* CTA Button */}
          <Link to="/dashboard">
            <motion.button
              className="btn-primary text-lg py-4 px-10 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start DREAMGANGA
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </Link>

          {/* No commitment text */}
          <p className="text-xs text-muted-foreground mt-6">
            Free to start • No credit card required
          </p>

          {/* Tagline */}
          <motion.p
            className="text-sm italic text-muted-foreground mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            Build habits, not just scores.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
