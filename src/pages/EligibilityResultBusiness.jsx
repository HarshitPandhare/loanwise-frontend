import { useLocation, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function EligibilityResultBusiness() {
  const { state } = useLocation();

  if (!state) return <p>No eligibility data found</p>;

  const {
    eligibilityStatus,
    riskScore,
    approvedLoanAmount,
    interestRate,
    tenureYears,
    monthlyEMI,
    remarks,
  } = state;

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />

      <main className="flex-1 container px-4 py-8 max-w-2xl">
        <Card>
          <CardContent className="p-8 text-center">
            {eligibilityStatus !== 'Rejected' ? (
              <>
                <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
                <h1 className="text-2xl font-bold">{eligibilityStatus}</h1>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <Result label="Approved Amount" value={formatCurrency(approvedLoanAmount)} />
                  <Result label="Monthly EMI" value={formatCurrency(monthlyEMI)} />
                  <Result label="Interest Rate" value={`${interestRate}%`} />
                  <Result label="Risk Score" value={`${riskScore}/100`} />
                </div>

                <p className="mt-4 text-muted-foreground">{remarks}</p>
              </>
            ) : (
              <>
                <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
                <h1 className="text-xl font-bold text-destructive">Not Eligible</h1>
                <p className="text-muted-foreground mt-2">{remarks}</p>
              </>
            )}
          </CardContent>
        </Card>

        <Link to="/eligibility/business">
          <Button className="w-full mt-6">Recalculate</Button>
        </Link>
      </main>

      <Footer />
    </div>
  );
}

function Result({ label, value }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-lg font-bold">{value}</p>
    </div>
  );
}
