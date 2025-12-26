import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function FeatureCard({ icon: Icon, title, description, className }) {
  return (
    <Card className={cn("hover-lift border-border/50 bg-card/50", className)}>
      <CardContent className="p-6">
        <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-primary-foreground" />
        </div>
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
