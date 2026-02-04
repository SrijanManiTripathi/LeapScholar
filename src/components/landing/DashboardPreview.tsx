import { motion } from "framer-motion";
import { Mic, BookOpen, Headphones, CheckCircle2, Circle, Play } from "lucide-react";
import { Link } from "react-router-dom";

const tasks = [
  {
    id: 1,
    icon: Headphones,
    title: "Listen & Repeat",
    time: "5 min",
    xp: "+15 XP",
    status: "completed",
  },
  {
    id: 2,
    icon: Mic,
    title: "Describe Your Morning",
    time: "8 min",
    xp: "+25 XP",
    status: "active",
  },
  {
    id: 3,
    icon: BookOpen,
    title: "Quick Vocabulary Review",
    time: "3 min",
    xp: "+10 XP",
    status: "upcoming",
  },
];

const DashboardPreview = () => {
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
          <p className="text-primary font-medium mb-3">Your daily command center</p>
          <h2 className="text-section-title">Your Daily DREAMGANGA</h2>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="card-elevated p-8 relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 relative">
              {/* Sprint Progress */}
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      className="text-secondary"
                    />
                    <motion.circle
                      cx="32"
                      cy="32"
                      r="28"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      className="text-primary"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: "0 176" }}
                      whileInView={{ strokeDasharray: "44 176" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold">7</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Day 7 of 28</p>
                  <p className="font-semibold">Sprint Progress</p>
                </div>
              </div>

              {/* Streak Badge */}
              <div className="streak-badge">
                <span className="text-lg">🔥</span>
                <span>7 Day Streak</span>
              </div>

              {/* Momentum Status */}
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Momentum</p>
                <p className="font-semibold text-success">Building Strong 📈</p>
              </div>
            </div>

            {/* Today's Tasks */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-4">
                TODAY'S TASKS
              </h3>
              <div className="space-y-3">
                {tasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                      task.status === "completed"
                        ? "task-completed"
                        : task.status === "active"
                        ? "task-active"
                        : "task-upcoming"
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        task.status === "completed"
                          ? "bg-success/20"
                          : task.status === "active"
                          ? "bg-primary/20"
                          : "bg-muted"
                      }`}
                    >
                      {task.status === "completed" ? (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      ) : (
                        <task.icon
                          className={`w-5 h-5 ${
                            task.status === "active" ? "text-primary" : "text-muted-foreground"
                          }`}
                        />
                      )}
                    </div>

                    <div className="flex-1">
                      <p
                        className={`font-medium ${
                          task.status === "completed"
                            ? "text-muted-foreground line-through"
                            : ""
                        }`}
                      >
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{task.time}</span>
                        <span>•</span>
                        <span className="text-primary font-medium">{task.xp}</span>
                      </div>
                    </div>

                    {task.status === "active" && (
                      <motion.button
                        className="btn-primary py-2 px-4 text-sm"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Play className="w-4 h-4" />
                        Start
                      </motion.button>
                    )}

                    {task.status === "upcoming" && (
                      <Circle className="w-5 h-5 text-muted-foreground/30" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Micro-detail quote */}
            <motion.p
              className="text-center text-sm italic text-muted-foreground mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              "Today's progress is small — but like a river, it compounds."
            </motion.p>

            {/* Primary Action */}
            <Link to="/dashboard">
              <motion.button
                className="w-full btn-primary py-4 text-lg"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <Mic className="w-5 h-5" />
                Try the Dashboard
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;
