import { motion } from "framer-motion";
import { CheckCircle2, Circle, Play, Clock, Zap, LucideIcon } from "lucide-react";

export interface Task {
  id: string;
  icon: LucideIcon;
  title: string;
  description?: string;
  time: string;
  xp: number;
  status: "completed" | "active" | "upcoming";
}

interface TaskCardProps {
  task: Task;
  onStart?: (taskId: string) => void;
  index?: number;
}

const TaskCard = ({ task, onStart, index = 0 }: TaskCardProps) => {
  const Icon = task.icon;
  
  return (
    <motion.div
      className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
        task.status === "completed"
          ? "task-completed"
          : task.status === "active"
          ? "task-active"
          : "task-upcoming"
      }`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: task.status === "active" ? 1.01 : 1 }}
    >
      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
          task.status === "completed"
            ? "bg-success/20"
            : task.status === "active"
            ? "bg-primary/20"
            : "bg-muted"
        }`}
      >
        {task.status === "completed" ? (
          <CheckCircle2 className="w-6 h-6 text-success" />
        ) : (
          <Icon
            className={`w-6 h-6 ${
              task.status === "active" ? "text-primary" : "text-muted-foreground"
            }`}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className={`font-medium ${
            task.status === "completed"
              ? "text-muted-foreground line-through"
              : ""
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {task.description}
          </p>
        )}
        <div className="flex items-center gap-3 mt-1">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {task.time}
          </span>
          <span className="flex items-center gap-1 text-xs text-primary font-medium">
            <Zap className="w-3 h-3" />
            +{task.xp} XP
          </span>
        </div>
      </div>

      {/* Action */}
      {task.status === "active" && onStart && (
        <motion.button
          onClick={() => onStart(task.id)}
          className="btn-primary py-2 px-4 text-sm flex-shrink-0"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Play className="w-4 h-4" />
          Start
        </motion.button>
      )}

      {task.status === "upcoming" && (
        <Circle className="w-5 h-5 text-muted-foreground/30 flex-shrink-0" />
      )}

      {task.status === "completed" && (
        <span className="text-xs text-success font-medium flex-shrink-0">Done!</span>
      )}
    </motion.div>
  );
};

export default TaskCard;
