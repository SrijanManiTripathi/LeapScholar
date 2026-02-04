import { motion } from "framer-motion";
import { TrendingUp, ArrowUp } from "lucide-react";

const weekData = [
  { day: "Mon", score: 68 },
  { day: "Tue", score: 72 },
  { day: "Wed", score: 70 },
  { day: "Thu", score: 76 },
  { day: "Fri", score: 78 },
  { day: "Sat", score: 80 },
  { day: "Sun", score: 82 },
];

const AnalyticsSection = () => {
  const maxScore = Math.max(...weekData.map((d) => d.score));
  const minScore = Math.min(...weekData.map((d) => d.score));
  const range = maxScore - minScore;

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-wide">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium mb-3">Track what matters</p>
          <h2 className="text-section-title">Confidence Analytics</h2>
        </motion.div>

        {/* Analytics Card */}
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="card-elevated p-8">
            {/* Main Score */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Confidence Score
                </p>
                <div className="flex items-baseline gap-3">
                  <motion.span
                    className="text-5xl font-bold"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    82
                  </motion.span>
                  <span className="text-2xl text-muted-foreground">%</span>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-success/10">
                <ArrowUp className="w-4 h-4 text-success" />
                <span className="text-sm font-medium text-success">+4% this week</span>
              </div>
            </div>

            {/* Weekly Chart */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">7-day trend</span>
              </div>

              <div className="flex items-end justify-between gap-2 h-32">
                {weekData.map((data, index) => {
                  const height = ((data.score - minScore) / range) * 60 + 40;
                  const isToday = index === weekData.length - 1;

                  return (
                    <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div
                        className={`w-full rounded-t-md ${
                          isToday ? "bg-primary" : "bg-primary/30"
                        }`}
                        style={{ height: `${height}%` }}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08, duration: 0.4 }}
                      />
                      <span
                        className={`text-xs ${
                          isToday ? "font-medium text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {data.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <p className="text-2xl font-bold">14</p>
                <p className="text-xs text-muted-foreground">Sessions</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">2.3h</p>
                <p className="text-xs text-muted-foreground">Speaking Time</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">89%</p>
                <p className="text-xs text-muted-foreground">Completion</p>
              </div>
            </div>

            {/* Flow message */}
            <motion.p
              className="text-center text-sm italic text-muted-foreground mt-6 pt-6 border-t border-border"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              "Progress flows daily — not in bursts, but in streams."
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AnalyticsSection;
