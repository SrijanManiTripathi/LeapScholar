import { motion } from "framer-motion";
import { AlertCircle, Clock, TrendingDown, BookOpen } from "lucide-react";

const problems = [
  {
    icon: AlertCircle,
    emoji: "😰",
    title: "Fear of Speaking",
    description: "Know the words but freeze when it's time to speak.",
  },
  {
    icon: Clock,
    emoji: "⏰",
    title: "No Time for Long Lessons",
    description: "Life is busy. 2-hour classes don't fit your schedule.",
  },
  {
    icon: TrendingDown,
    emoji: "😔",
    title: "Inconsistent Practice",
    description: "Start strong, lose motivation, restart again.",
  },
  {
    icon: BookOpen,
    emoji: "📚",
    title: "Content Overload",
    description: "Too many videos, PDFs, and tips. None stick.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const ProblemSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-wide">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-medium mb-3">Sound familiar?</p>
          <h2 className="text-section-title">Why Most Learners Quit</h2>
        </motion.div>

        {/* Problem Cards */}
        <motion.div
          className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              className="card-elevated group hover:shadow-md transition-shadow duration-300"
              variants={itemVariants}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{problem.emoji}</span>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-foreground">
                    {problem.title}
                  </h3>
                  <p className="text-body text-sm">{problem.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
