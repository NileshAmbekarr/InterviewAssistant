import { Clock } from 'lucide-react';

const Timer = ({ timeRemaining, totalTime, isActive, difficulty }) => {
  const percentage = (timeRemaining / totalTime) * 100;
  
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'hard':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getTimerColor = () => {
    if (percentage > 50) return 'text-green-600';
    if (percentage > 25) return 'text-yellow-600';
    return 'text-red-600';
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`flex items-center space-x-3 px-4 py-2 rounded-lg border ${getDifficultyColor(difficulty)}`}>
      {/* Difficulty Badge */}
      <span className="text-xs font-medium uppercase tracking-wide">
        {difficulty}
      </span>
      
      {/* Timer */}
      <div className="flex items-center space-x-2">
        <Clock className={`w-4 h-4 ${getTimerColor()}`} />
        <span className={`font-mono text-lg font-bold ${getTimerColor()}`}>
          {formatTime(timeRemaining)}
        </span>
      </div>
      
      {/* Progress Circle */}
      <div className="relative w-8 h-8">
        <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 32 32">
          <circle
            cx="16"
            cy="16"
            r="14"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="text-gray-200"
          />
          <circle
            cx="16"
            cy="16"
            r="14"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 14}`}
            strokeDashoffset={`${2 * Math.PI * 14 * (1 - percentage / 100)}`}
            className={getTimerColor()}
            style={{
              transition: isActive ? 'stroke-dashoffset 1s linear' : 'none'
            }}
          />
        </svg>
      </div>
    </div>
  );
};

export default Timer;
