import { motion } from "framer-motion";
import { Sparkles, Target, TrendingUp, Award } from "lucide-react";
import { useMemo } from "react";

const motivationalQuotes = [
  {
    quote: "Every word you speak is a step toward your dream.",
    author: "DREAMGANGA",
    icon: Sparkles
  },
  {
    quote: "Fluency isn't a gift — it's a habit.",
    author: "DREAMGANGA",
    icon: Target
  },
  {
    quote: "Small steps today, giant leaps tomorrow.",
    author: "DREAMGANGA",
    icon: TrendingUp
  },
  {
    quote: "Your accent is unique. Your confidence should match.",
    author: "DREAMGANGA",
    icon: Award
  },
  {
    quote: "The river doesn't stop. Neither do you.",
    author: "DREAMGANGA",
    icon: Sparkles
  }
];

interface MotivationCardProps {
  streak?: number;
  confidenceScore?: number;
}

const MotivationCard = ({ streak = 0, confidenceScore = 0 }: MotivationCardProps) => {
  // Pick a random quote based on the day
  const dailyQuote = useMemo(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return motivationalQuotes[dayOfYear % motivationalQuotes.length];
  }, []);

  const Icon = dailyQuote.icon;

  // Calculate momentum message based on streak and confidence
  const getMomentumMessage = () => {
    if (streak >= 7 && confidenceScore >= 80) {
      return { text: "You're on fire! 🔥", color: "text-warning" };
    }
    if (streak >= 3) {
      return { text: "Building momentum 📈", color: "text-success" };
    }
    if (streak >= 1) {
      return { text: "Good start! Keep going 💪", color: "text-primary" };
    }
    return { text: "Start today, shine tomorrow ✨", color: "text-muted-foreground" };
  };

  const momentum = getMomentumMessage();

  return (
    <motion.div
      className="card-elevated p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Daily Motivation</p>
            <p className={`text-sm font-medium ${momentum.color}`}>{momentum.text}</p>
          </div>
        </div>

        {/* Quote */}
        <motion.blockquote
          className="text-lg font-medium leading-relaxed mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          "{dailyQuote.quote}"
        </motion.blockquote>

        <p className="text-sm text-muted-foreground">— {dailyQuote.author}</p>

        {/* Progress Encouragement */}
        {streak > 0 && (
          <motion.div
            className="mt-6 pt-4 border-t border-border"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Your commitment</span>
              <span className="font-semibold text-primary">{streak} days strong</span>
            </div>
            <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (streak / 28) * 100)}%` }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-right">
              {28 - streak} days to complete the 28-day sprint
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default MotivationCard;
