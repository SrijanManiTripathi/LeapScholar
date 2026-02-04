import { useState, useEffect, useCallback } from "react";

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  healedStreak: boolean;
  totalDaysActive: number;
  weeklyProgress: boolean[];
}

const STORAGE_KEY = "dreamganga_streak";
const HEAL_WINDOW_HOURS = 48; // 48-hour heal window

const getTodayDate = (): string => {
  return new Date().toISOString().split("T")[0];
};

const getYesterdayDate = (): string => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split("T")[0];
};

const getDaysBetween = (date1: string, date2: string): number => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const getDefaultStreakData = (): StreakData => ({
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  healedStreak: false,
  totalDaysActive: 0,
  weeklyProgress: [false, false, false, false, false, false, false]
});

export const useStreak = () => {
  const [streakData, setStreakData] = useState<StreakData>(getDefaultStreakData);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load streak data from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        
        // Check if streak needs to be healed or broken
        const today = getTodayDate();
        const yesterday = getYesterdayDate();
        
        if (parsed.lastActiveDate) {
          const daysSinceActive = getDaysBetween(parsed.lastActiveDate, today);
          
          if (parsed.lastActiveDate === today) {
            // Already active today, keep streak
            setStreakData(parsed);
          } else if (parsed.lastActiveDate === yesterday) {
            // Active yesterday, streak is valid
            setStreakData(parsed);
          } else if (daysSinceActive <= 2 && !parsed.healedStreak) {
            // Within heal window (48 hours), heal the streak
            const healedData = {
              ...parsed,
              healedStreak: true
            };
            setStreakData(healedData);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(healedData));
          } else {
            // Streak broken
            const resetData = {
              ...getDefaultStreakData(),
              longestStreak: Math.max(parsed.longestStreak, parsed.currentStreak),
              totalDaysActive: parsed.totalDaysActive
            };
            setStreakData(resetData);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(resetData));
          }
        } else {
          setStreakData(parsed);
        }
      } catch {
        setStreakData(getDefaultStreakData());
      }
    }
    setIsLoaded(true);
  }, []);

  // Record today's activity
  const recordActivity = useCallback(() => {
    const today = getTodayDate();
    const yesterday = getYesterdayDate();
    
    setStreakData(prev => {
      let newStreak = prev.currentStreak;
      let healed = prev.healedStreak;
      
      // Already recorded today
      if (prev.lastActiveDate === today) {
        return prev;
      }
      
      // Check if continuing or starting streak
      if (prev.lastActiveDate === yesterday || prev.healedStreak) {
        newStreak = prev.currentStreak + 1;
        healed = false; // Reset heal status after using it
      } else if (!prev.lastActiveDate) {
        newStreak = 1;
      } else {
        // Streak was broken
        newStreak = 1;
      }

      // Update weekly progress (last 7 days including today)
      const dayOfWeek = new Date().getDay();
      const newWeeklyProgress = [...prev.weeklyProgress];
      newWeeklyProgress[dayOfWeek] = true;
      
      const newData: StreakData = {
        currentStreak: newStreak,
        longestStreak: Math.max(prev.longestStreak, newStreak),
        lastActiveDate: today,
        healedStreak: healed,
        totalDaysActive: prev.totalDaysActive + 1,
        weeklyProgress: newWeeklyProgress
      };
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      return newData;
    });
  }, []);

  // Check if user was active today
  const isActiveToday = streakData.lastActiveDate === getTodayDate();
  
  // Check if streak needs healing (missed yesterday but within window)
  const needsHealing = !isActiveToday && 
    streakData.lastActiveDate && 
    getDaysBetween(streakData.lastActiveDate, getTodayDate()) <= 2 &&
    !streakData.healedStreak;

  // Reset streak (for testing/admin)
  const resetStreak = useCallback(() => {
    const resetData = getDefaultStreakData();
    setStreakData(resetData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resetData));
  }, []);

  return {
    ...streakData,
    isLoaded,
    isActiveToday,
    needsHealing,
    recordActivity,
    resetStreak
  };
};
