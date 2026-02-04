import { motion } from "framer-motion";
import { Mic, Square, Pause, Play, RotateCcw, Check } from "lucide-react";
import { useVoiceRecorder } from "@/hooks/useVoiceRecorder";

interface VoiceRecorderProps {
  onRecordingComplete?: (blob: Blob, duration: number) => void;
  maxDuration?: number;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const VoiceRecorder = ({ onRecordingComplete, maxDuration = 180 }: VoiceRecorderProps) => {
  const {
    isRecording,
    isPaused,
    duration,
    audioBlob,
    audioUrl,
    error,
    audioLevel,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    resetRecording
  } = useVoiceRecorder();

  const handleStop = () => {
    stopRecording();
    if (audioBlob && onRecordingComplete) {
      onRecordingComplete(audioBlob, duration);
    }
  };

  const handleSubmit = () => {
    if (audioBlob && onRecordingComplete) {
      onRecordingComplete(audioBlob, duration);
    }
  };

  // Auto-stop at max duration
  if (isRecording && duration >= maxDuration) {
    handleStop();
  }

  if (error) {
    return (
      <div className="card-elevated p-6 text-center">
        <p className="text-destructive mb-4">{error}</p>
        <button 
          onClick={resetRecording}
          className="btn-secondary"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Recording completed - show preview
  if (audioUrl && !isRecording) {
    return (
      <div className="card-elevated p-6 space-y-6">
        <div className="text-center">
          <motion.div
            className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            <Check className="w-8 h-8 text-success" />
          </motion.div>
          <p className="font-medium mb-1">Recording Complete!</p>
          <p className="text-sm text-muted-foreground">{formatTime(duration)}</p>
        </div>

        {/* Audio Preview */}
        <div className="bg-secondary rounded-xl p-4">
          <audio 
            src={audioUrl} 
            controls 
            className="w-full h-10"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={resetRecording}
            className="flex-1 btn-secondary py-3"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Re-record
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 btn-primary py-3"
          >
            <Check className="w-4 h-4 mr-2" />
            Submit
          </button>
        </div>
      </div>
    );
  }

  // Recording state
  return (
    <div className="card-elevated p-6 space-y-6">
      {/* Timer & Level Indicator */}
      <div className="text-center">
        <motion.div
          className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 relative ${
            isRecording ? "bg-primary/10" : "bg-secondary"
          }`}
          animate={isRecording && !isPaused ? { 
            scale: [1, 1.05 + (audioLevel / 500), 1],
          } : {}}
          transition={{ duration: 0.2, repeat: Infinity }}
        >
          {/* Audio level ring */}
          {isRecording && !isPaused && (
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-primary/30"
              style={{
                transform: `scale(${1 + audioLevel / 100})`
              }}
            />
          )}
          
          <Mic className={`w-10 h-10 ${isRecording ? "text-primary" : "text-muted-foreground"}`} />
        </motion.div>

        <p className="text-3xl font-bold font-mono">
          {formatTime(duration)}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          {isRecording 
            ? isPaused 
              ? "Paused" 
              : "Recording..." 
            : "Ready to record"
          }
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Max: {formatTime(maxDuration)}
        </p>
      </div>

      {/* Audio Level Bars */}
      {isRecording && !isPaused && (
        <div className="flex items-end justify-center gap-1 h-8">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1.5 bg-primary rounded-full"
              animate={{
                height: Math.max(4, (audioLevel / 100) * 32 * Math.random())
              }}
              transition={{ duration: 0.1 }}
            />
          ))}
        </div>
      )}

      {/* Controls */}
      <div className="flex justify-center gap-4">
        {!isRecording ? (
          <motion.button
            onClick={startRecording}
            className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mic className="w-7 h-7" />
          </motion.button>
        ) : (
          <>
            {/* Pause/Resume */}
            <motion.button
              onClick={isPaused ? resumeRecording : pauseRecording}
              className="w-14 h-14 rounded-full bg-secondary text-foreground flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isPaused ? (
                <Play className="w-6 h-6" />
              ) : (
                <Pause className="w-6 h-6" />
              )}
            </motion.button>

            {/* Stop */}
            <motion.button
              onClick={handleStop}
              className="w-16 h-16 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Square className="w-6 h-6" />
            </motion.button>
          </>
        )}
      </div>

      {/* Tips */}
      <p className="text-center text-xs text-muted-foreground">
        {isRecording 
          ? "Speak clearly and at a natural pace" 
          : "Tap the mic to start recording"
        }
      </p>
    </div>
  );
};

export default VoiceRecorder;
