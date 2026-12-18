import { cn } from '../utils/cn.js';

export default function ProgressRing({ 
  progress = 0, 
  size = 48, 
  strokeWidth = 4,
  color = 'indigo',
  className 
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const colorClasses = {
    indigo: 'text-indigo-600 fill-indigo-100',
    emerald: 'text-emerald-600 fill-emerald-100',
    amber: 'text-amber-600 fill-amber-100',
    rose: 'text-rose-600 fill-rose-100',
  };

  const colorClass = colorClasses[color] || colorClasses.indigo;

  return (
    <div className={cn('relative inline-block', className)}>
      <svg width={size} height={size} className='rotate-[-90deg]'>
        {/* Background circle */}
        <circle
          cx='50%'
          cy='50%'
          r={radius}
          className='fill-transparent stroke-slate-200'
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx='50%'
          cy='50%'
          r={radius}
          className={cn('fill-transparent', colorClass)}
          strokeWidth={strokeWidth}
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
        />
      </svg>
      {/* Center text */}
      <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
        <span className={cn('text-sm font-medium', `text-${color}-600`)}>
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
}