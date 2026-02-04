import { motion } from "framer-motion";
import { Flame, Heart, Trophy, Calendar } from "lucide-react";
import { useStreak } from "@/hooks/useStreak";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const StreakDisplay = () => {
  const { 
    currentStreak, 
    longestStreak, 
    healedStreak, 
    weeklyProgress,
    isActiveToday,
    needsHealing,
    recordActivity 
  } = useStreak();

  return (
    <div className="space-y-4">
      {/* Main Streak Card */}
      <motion.div
        className="card-elevated p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <motion.div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                currentStreak > 0 ? "bg-warning/10" : "bg-muted"
              }`}
              animate={currentStreak > 0 ? { 
                scale: [1, 1.05, 1],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Flame className={`w-7 h-7 ${currentStreak > 0 ? "text-warning" : "text-muted-foreground"}`} />
            </motion.div>
            <div>
              <p className="text-sm text-muted-foreground">Current Streak</p>
              <p className="text-3xl font-bold">{currentStreak} days</p>
            </div>
          </div>

          {/* Streak Status Badge */}
          {healedStreak && (
            <motion.div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 text-success text-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Heart className="w-4 h-4" />
              <span>Healed!</span>
            </motion.div>
          )}
          
          {needsHealing && (
            <motion.div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-warning/10 text-warning text-sm cursor-pointer"
              onClick={recordActivity}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart className="w-4 h-4" />
              <span>Heal Now</span>
            </motion.div>
          )}
        </div>

        {/* Weekly Progress */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-3">This Week</p>
          <div className="flex justify-between">
            {weekDays.map((day, index) => {
              const isCompleted = weeklyProgress[index];
              const isToday = new Date().getDay() === index;
              
              return (
                <motion.div
                  key={day}
                  className="flex flex-col items-center gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <motion.div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium ${
                      isCompleted
                        ? "bg-success/20 text-success"
                        : isToday
                        ? "bg-primary/20 text-primary border-2 border-dashed border-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {isCompleted ? "✓" : day.charAt(0)}
                  </motion.div>
                  <span className={`text-xs ${isToday ? "font-medium" : "text-muted-foreground"}`}>
                    {day}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Best Streak</p>
              <p className="font-semibold">{longestStreak} days</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today</p>
              <p className="font-semibold">{isActiveToday ? "Done!" : "Pending"}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Motivation Quote */}
      <motion.div
        className="p-4 rounded-xl bg-primary/5 border border-primary/10 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-sm italic text-foreground/80">
          "Today's progress is small — but like a river, it compounds."
        </p>
      </motion.div>
    </div>
  );
};

export default StreakDisplay;
