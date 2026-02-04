import { motion } from "framer-motion";
import { ArrowRight, Play, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  return (
    <section className="min-h-[90vh] flex items-center section-padding">
      <div className="container-wide">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content (60%) */}
          <motion.div
            className="lg:col-span-3 space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
                28-Day Habit System
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Build English{" "}
              <span className="gradient-text">Confidence.</span>
              <br />
              Not Just IELTS Scores.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-body-large max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              DREAMGANGA is a 28-day habit system that trains your brain to think, 
              speak, and live in English — daily. Like a river, flowing consistently.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Link to="/dashboard" className="btn-primary group">
                Start DREAMGANGA
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button 
                className="btn-secondary group"
                onClick={() => setIsVideoOpen(true)}
              >
                <Play className="w-4 h-4" />
                See How It Works
              </button>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              className="flex items-center gap-6 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 border-2 border-background flex items-center justify-center text-xs font-medium text-primary"
                  >
                    {["R", "P", "A", "S"][i - 1]}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">2,400+ learners</p>
                <p className="text-muted-foreground">Building confidence daily</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Visual (40%) */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <div className="relative">
              {/* Phone mockup with daily practice */}
              <div className="relative bg-card rounded-3xl shadow-lg border border-border/50 p-6 overflow-hidden">
                {/* Status bar */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs text-muted-foreground">9:41 AM</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-2 rounded-sm bg-foreground/20" />
                    <div className="w-4 h-2 rounded-sm bg-foreground/20" />
                    <div className="w-6 h-3 rounded-sm bg-success" />
                  </div>
                </div>

                {/* App content */}
                <div className="space-y-4">
                  {/* DREAMGANGA Mode Toggle */}
                  <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <div>
                      <p className="font-semibold text-sm">DREAMGANGA Mode</p>
                      <p className="text-xs text-muted-foreground">Active for 12 hours</p>
                    </div>
                    <div className="w-12 h-7 bg-primary rounded-full relative">
                      <motion.div
                        className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm"
                        animate={{ x: [0, 2, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      />
                    </div>
                  </div>

                  {/* Streak */}
                  <div className="flex items-center gap-3 p-3 bg-warning/5 rounded-xl">
                    <span className="text-2xl">🔥</span>
                    <div>
                      <p className="font-semibold text-sm">7 Day Streak</p>
                      <p className="text-xs text-muted-foreground">Keep flowing!</p>
                    </div>
                  </div>

                  {/* Today's task */}
                  <div className="p-4 bg-secondary rounded-xl">
                    <p className="text-xs text-muted-foreground mb-2">TODAY'S TASK</p>
                    <p className="font-medium text-sm mb-3">Describe your morning routine</p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground text-sm">🎙️</span>
                      </div>
                      <div className="flex-1 h-2 bg-primary/20 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          initial={{ width: "0%" }}
                          animate={{ width: "60%" }}
                          transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
                        />
                      </div>
                      <span className="text-xs font-medium">60%</span>
                    </div>
                  </div>

                  {/* Confidence score */}
                  <div className="flex items-center justify-between p-3">
                    <span className="text-sm text-muted-foreground">Confidence Score</span>
                    <span className="font-bold text-lg text-success">82%</span>
                  </div>
                </div>

                {/* Decorative gradient */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
              </div>

              {/* Floating notification */}
              <motion.div
                className="absolute -left-4 top-1/3 bg-card rounded-xl shadow-lg border border-border/50 p-3 max-w-[180px]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                <p className="text-xs font-medium">🌊 Daily flow</p>
                <p className="text-xs text-muted-foreground">Time for your 10-min practice!</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsVideoOpen(false)}
        >
          <motion.div
            className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              className="w-full h-full object-contain"
              controls
              autoPlay
              playsInline
            >
              <source src="/DREAMGANGA VIDEO.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default HeroSection;
