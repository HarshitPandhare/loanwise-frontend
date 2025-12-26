import { useSearchParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EligibilityProgress from '@/components/EligibilityProgress';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { calculateEligibleAmount, calculateEMI, checkEligibility } from '@/lib/loanCalculations';
import { CheckCircle2, XCircle, ArrowRight, Lightbulb } from 'lucide-react';

export default function EligibilityResult() {
  const [searchParams] = useSearchParams();
  const inputs = {
    age: parseInt(searchParams.get('age')) || 30,
    monthlyIncome: parseInt(searchParams.get('monthlyIncome')) || 50000,
    employmentType: searchParams.get('employmentType') || 'salaried',
    existingEMIs: parseInt(searchParams.get('existingEMIs')) || 0,
    creditScore: parseInt(searchParams.get('creditScore')) || 700,
    loanType: searchParams.get('loanType') || 'personal',
    desiredTenure: parseInt(searchParams.get('desiredTenure')) || 36,
  };

  const eligibility = checkEligibility(inputs);
  const loanDetails = calculateEligibleAmount(inputs);
  const emi = calculateEMI(loanDetails?.eligibleAmount || 0, loanDetails?.interestRate || 12, loanDetails?.tenure || 36);

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />
      <main className="flex-1 container px-4 md:px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className={`mb-6 ${eligibility.isEligible ? 'border-success' : 'border-destructive'}`}>
            <CardContent className="p-8 text-center">
              {eligibility.isEligible ? (
                <>
                  <CheckCircle2 className="w-16 h-16 text-success mx-auto mb-4" />
                  <h1 className="text-3xl font-bold text-success mb-2">You're Eligible!</h1>
                  <p className="text-muted-foreground mb-6">Based on your profile, here's what you can get:</p>
                  <div className="grid sm:grid-cols-3 gap-4 text-left">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Eligible Amount</p>
                      <p className="text-2xl font-bold text-primary">{formatCurrency(loanDetails?.eligibleAmount || 0)}</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">EMI (est.)</p>
                      <p className="text-2xl font-bold text-primary">{formatCurrency(emi)}/mo</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Interest Rate</p>
                      <p className="text-2xl font-bold text-primary">{loanDetails?.interestRate?.toFixed(1)}%</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
                  <h1 className="text-3xl font-bold text-destructive mb-2">Not Eligible Yet</h1>
                  <p className="text-muted-foreground mb-6">Don't worry! Here's how to improve:</p>
                  <EligibilityProgress score={eligibility.eligibilityScore} className="mb-6" />
                  <div className="space-y-3 text-left">
                    {eligibility.reasons.map((r, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                        <Lightbulb className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium">{r.issue}</p>
                          <p className="text-sm text-muted-foreground">{r.suggestion}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/compare" className="flex-1"><Button className="w-full" variant="outline">Compare Loans</Button></Link>
            <Link to="/eligibility" className="flex-1"><Button className="w-full gradient-primary border-0">Recalculate <ArrowRight className="ml-2 w-4 h-4" /></Button></Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
