import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

export default function ToolCard({ icon: Icon, title, description, href, className, disabled }) {
  const CardWrapper = disabled ? 'div' : Link;
  const wrapperProps = disabled ? {} : { to: href };

  return (
    <Card className={cn(
      "border-border/50 bg-gradient-to-br from-card to-accent/20 transition-all",
      !disabled && "hover-lift",
      disabled && "opacity-75 cursor-not-allowed grayscale-[0.5]",
      className
    )}>
      <CardContent className="p-6 relative">
        {disabled && (
          <div className="absolute top-2 right-2">
            <div className="flex items-center gap-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
              <Lock className="w-3 h-3" /> Locked
            </div>
          </div>
        )}
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>

        {disabled ? (
          <Link to={`/profile?redirect=${href}`}>
            <Button variant="link" className="p-0 h-auto text-red-500 hover:text-red-600">
              Complete Profile to Unlock <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        ) : (
          <Link to={href}>
            <Button variant="link" className="p-0 h-auto text-primary">
              Try Now <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
