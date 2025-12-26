import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { formatCurrency } from '@/lib/utils';
import { calculateAffordability } from '@/lib/loanCalculations';
import { Home, Car, GraduationCap, Briefcase, User } from 'lucide-react';

const icons = { personal: User, home: Home, vehicle: Car, education: GraduationCap, business: Briefcase };

export default function WhatCanIAfford() {
  const [income, setIncome] = useState(75000);
  const [expenses, setExpenses] = useState(30000);
  const [comfortableEMI, setComfortableEMI] = useState(20000);

  const affordability = useMemo(() => calculateAffordability(income, expenses, comfortableEMI), [income, expenses, comfortableEMI]);

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />
      <main className="flex-1 container px-4 md:px-6 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">What Can I Afford?</h1>
          <p className="text-muted-foreground">Adjust sliders to see real-time loan affordability</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader><CardTitle>Your Finances</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Monthly Income: {formatCurrency(income)}</Label>
                <Slider value={[income]} onValueChange={([v]) => setIncome(v)} min={10000} max={500000} step={5000} />
              </div>
              <div className="space-y-3">
                <Label>Monthly Expenses: {formatCurrency(expenses)}</Label>
                <Slider value={[expenses]} onValueChange={([v]) => setExpenses(v)} min={0} max={income * 0.8} step={1000} />
              </div>
              <div className="space-y-3">
                <Label>Comfortable EMI: {formatCurrency(comfortableEMI)}</Label>
                <Slider value={[comfortableEMI]} onValueChange={([v]) => setComfortableEMI(v)} min={5000} max={(income - expenses) * 0.5} step={1000} />
              </div>
              <div className="p-4 bg-accent rounded-lg">
                <p className="text-sm text-muted-foreground">Disposable Income</p>
                <p className="text-2xl font-bold text-primary">{formatCurrency(income - expenses)}/month</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Affordable Loan Amounts</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(affordability).map(([type, data]) => {
                const Icon = icons[type];
                return (
                  <div key={type} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{data.name}</p>
                        <p className="text-xs text-muted-foreground">{data.interestRate.toFixed(1)}% • {data.tenure} months</p>
                      </div>
                    </div>
                    <p className="text-lg font-bold text-primary">{formatCurrency(data.affordableAmount)}</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
