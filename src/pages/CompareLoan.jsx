import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency } from '@/lib/utils';
import { compareLoanOptions } from '@/lib/loanCalculations';

export default function CompareLoan() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [loanType, setLoanType] = useState('personal');

  const options = useMemo(() => compareLoanOptions(loanAmount, loanType).slice(0, 9), [loanAmount, loanType]);

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />
      <main className="flex-1 container px-4 md:px-6 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Compare Loan Options</h1>
          <p className="text-muted-foreground">See how tenure and interest rates affect your EMI</p>
        </div>

        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label>Loan Amount: {formatCurrency(loanAmount)}</Label>
                <Slider value={[loanAmount]} onValueChange={([v]) => setLoanAmount(v)} min={50000} max={5000000} step={50000} />
              </div>
              <div className="space-y-3">
                <Label>Loan Type</Label>
                <Select value={loanType} onValueChange={setLoanType}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="personal">Personal Loan</SelectItem>
                    <SelectItem value="home">Home Loan</SelectItem>
                    <SelectItem value="vehicle">Vehicle Loan</SelectItem>
                    <SelectItem value="education">Education Loan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Comparison Results</CardTitle></CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lender</TableHead>
                  <TableHead>Tenure</TableHead>
                  <TableHead>Interest</TableHead>
                  <TableHead>EMI</TableHead>
                  <TableHead>Total Interest</TableHead>
                  <TableHead>Total Payment</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {options.map((opt, i) => (
                  <TableRow key={i} className={i === 0 ? 'bg-success/10' : ''}>
                    <TableCell className="font-medium">{opt.lender}</TableCell>
                    <TableCell>{opt.tenure} months</TableCell>
                    <TableCell>{opt.interestRate.toFixed(1)}%</TableCell>
                    <TableCell className="font-semibold text-primary">{formatCurrency(opt.emi)}</TableCell>
                    <TableCell>{formatCurrency(opt.totalInterest)}</TableCell>
                    <TableCell>{formatCurrency(opt.totalPayment)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
