import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { Link } from 'react-router-dom';

export default function LoanCard({ 
  icon: Icon, 
  title, 
  description, 
  interestRange, 
  maxAmount,
  loanType,
  href,
  className 
}) {
  const getLoanRoute = (type) => {
    switch(type) {
      case 'personal': return '/personal-loan';
      case 'home': return '/home-loan';
      case 'vehicle': return '/vehicle-loan';
      case 'education': return '/education-loan';
      case 'business': return '/business-loan';
      default: return `/eligibility?type=${type}`;
    }
  };
  
  const linkTo = href || getLoanRoute(loanType);
  
  return (
    <Card className={cn("hover-lift border-border/50 group", className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center group-hover:gradient-primary transition-all duration-300">
            <Icon className="w-6 h-6 text-accent-foreground group-hover:text-primary-foreground transition-colors duration-300" />
          </div>
          <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded-full">
            {interestRange}% p.a.
          </span>
        </div>
        
        <h3 className="font-semibold text-lg mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">Up to</p>
            <p className="font-semibold text-primary">{formatCurrency(maxAmount)}</p>
          </div>
          <Link to={linkTo}>
          <Link
            to={
              loanType === "business"
                ? "/eligibility/business"
                : `/eligibility?type=${loanType}`
            }
          >
            <Button size="sm" variant="ghost" className="group/btn">
              Apply
              <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
