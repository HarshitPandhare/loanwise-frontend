import { cn } from '@/lib/utils';

export default function EligibilityProgress({ score, className }) {
  const getColor = () => {
    if (score >= 80) return 'bg-success';
    if (score >= 60) return 'bg-secondary';
    if (score >= 40) return 'bg-warning';
    return 'bg-destructive';
  };

  const getMessage = () => {
    if (score >= 80) return 'Excellent Eligibility';
    if (score >= 60) return 'Good Eligibility';
    if (score >= 40) return 'Fair Eligibility';
    return 'Needs Improvement';
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium">{getMessage()}</span>
        <span className="text-sm font-bold">{score}%</span>
      </div>
      <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-500", getColor())}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}
