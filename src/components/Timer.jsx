import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';

export const Timer = ({ duration, onTimeUp, isActive }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  
  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (!isActive) return;
    
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isActive, onTimeUp]);

  const percentage = ((duration - timeLeft) / duration) * 100;
  const isWarning = timeLeft <= 5;
  const isCritical = timeLeft <= 3;

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-muted-foreground">Time Remaining</span>
        <span 
          className={`text-2xl font-bold transition-colors ${
            isCritical ? 'text-destructive animate-pulse' : 
            isWarning ? 'text-warning' : 
            'text-foreground'
          }`}
        >
          {timeLeft}s
        </span>
      </div>
      <Progress 
        value={percentage} 
        className={`h-2 transition-all ${
          isCritical ? 'bg-destructive/20' : 
          isWarning ? 'bg-warning/20' : 
          'bg-muted'
        }`}
      />
    </div>
  );
};
