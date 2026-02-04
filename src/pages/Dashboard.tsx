import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mic, Headphones, BookOpen, MessageSquare, Volume2 } from "lucide-react";
import StreakDisplay from "@/components/dashboard/StreakDisplay";
import TaskCard, { Task } from "@/components/dashboard/TaskCard";
import VoiceRecorder from "@/components/dashboard/VoiceRecorder";
import MotivationCard from "@/components/dashboard/MotivationCard";
import { useStreak } from "@/hooks/useStreak";

const initialTasks: Task[] = [
  {
    id: "1",
    icon: Headphones,
    title: "Listen & Repeat",
    description: "Practice pronunciation with native speakers",
    time: "5 min",
    xp: 15,
    status: "completed",
  },
  {
    id: "2",
    icon: Mic,
    title: "Describe Your Morning",
    description: "Record yourself describing your morning routine",
    time: "8 min",
    xp: 25,
    status: "active",
  },
  {
    id: "3",
    icon: BookOpen,
    title: "Quick Vocabulary Review",
    description: "Learn 5 new words with context",
    time: "3 min",
    xp: 10,
    status: "upcoming",
  },
  {
    id: "4",
    icon: MessageSquare,
    title: "Daily Conversation",
    description: "Practice a real-life scenario",
    time: "10 min",
    xp: 30,
    status: "upcoming",
  },
  {
    id: "5",
    icon: Volume2,
    title: "Shadowing Exercise",
    description: "Mimic native speaker rhythm and tone",
    time: "6 min",
    xp: 20,
    status: "upcoming",
  },
];

const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [showRecorder, setShowRecorder] = useState(false);
  const { currentStreak, recordActivity } = useStreak();

  const activeTask = tasks.find(t => t.id === activeTaskId);
  const completedCount = tasks.filter(t => t.status === "completed").length;
  const totalXP = tasks.filter(t => t.status === "completed").reduce((sum, t) => sum + t.xp, 0);

  const handleStartTask = (taskId: string) => {
    setActiveTaskId(taskId);
    const task = tasks.find(t => t.id === taskId);
    if (task?.icon === Mic) {
      setShowRecorder(true);
    }
  };

  const handleRecordingComplete = (blob: Blob, duration: number) => {
    console.log("Recording completed:", { blob, duration });
    
    // Mark task as completed
    setTasks(prev => prev.map(task => 
      task.id === activeTaskId 
        ? { ...task, status: "completed" as const }
        : task.status === "upcoming" && prev.find(t => t.id === activeTaskId)?.status === "active"
        ? { ...task, status: task.id === prev.find(t => t.status === "upcoming")?.id ? "active" as const : task.status }
        : task
    ));

    // Update streak
    recordActivity();
    
    // Reset recorder state
    setShowRecorder(false);
    setActiveTaskId(null);
    
    // Move to next task
    const currentIndex = tasks.findIndex(t => t.id === activeTaskId);
    const nextTask = tasks[currentIndex + 1];
    if (nextTask && nextTask.status === "upcoming") {
      setTasks(prev => prev.map(task =>
        task.id === nextTask.id ? { ...task, status: "active" as const } : task
      ));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="container-wide py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="font-semibold">Your Daily DREAMGANGA</h1>
                <p className="text-sm text-muted-foreground">Day 7 of 28</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Today's XP</p>
                <p className="font-bold text-primary">{totalXP} XP</p>
              </div>
              <div className="streak-badge">
                <span className="text-lg">🔥</span>
                <span>{currentStreak}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-wide py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Tasks */}
          <div className="lg:col-span-2 space-y-6">
            {/* Voice Recorder Modal/Overlay */}
            {showRecorder && activeTask && (
              <motion.div
                className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className="w-full max-w-md"
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                >
                  <div className="mb-4 text-center">
                    <h2 className="text-xl font-semibold">{activeTask.title}</h2>
                    <p className="text-sm text-muted-foreground">{activeTask.description}</p>
                  </div>
                  <VoiceRecorder 
                    onRecordingComplete={handleRecordingComplete}
                    maxDuration={180}
                  />
                  <button
                    onClick={() => {
                      setShowRecorder(false);
                      setActiveTaskId(null);
                    }}
                    className="w-full mt-4 btn-secondary py-3"
                  >
                    Cancel
                  </button>
                </motion.div>
              </motion.div>
            )}

            {/* Progress Overview */}
            <motion.div
              className="card-elevated p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Progress</p>
                  <p className="text-2xl font-bold">{completedCount} of {tasks.length} tasks</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Momentum</p>
                  <p className="font-semibold text-success">Building Strong 📈</p>
                </div>
              </div>
              
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-success rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedCount / tasks.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>

            {/* Tasks List */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wide">
                Today's Tasks
              </h2>
              <div className="space-y-3">
                {tasks.map((task, index) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    index={index}
                    onStart={handleStartTask}
                  />
                ))}
              </div>
            </div>

            {/* Micro-detail quote */}
            <motion.p
              className="text-center text-sm italic text-muted-foreground py-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              "Today's progress is small — but like a river, it compounds."
            </motion.p>
          </div>

          {/* Right Column - Streak & Motivation */}
          <div className="space-y-6">
            <StreakDisplay />
            <MotivationCard streak={currentStreak} confidenceScore={82} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
