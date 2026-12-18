import { cn } from '../utils/cn.js';

export default function Pill({ 
  children, 
  active = false, 
  size = 'md',
  className,
  ...props 
}) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const activeClasses = {
    indigo: 'bg-indigo-600 text-white',
    emerald: 'bg-emerald-600 text-white',
    amber: 'bg-amber-500 text-white',
    slate: 'bg-slate-200 text-slate-800',
  };

  return (
    <button
      className={cn(
        'rounded-full font-medium transition-colors',
        sizeClasses[size],
        active ? activeClasses['indigo'] : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}