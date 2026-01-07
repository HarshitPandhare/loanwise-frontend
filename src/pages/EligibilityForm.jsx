import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { formatCurrency } from '@/lib/utils';
import { useApi } from "@/lib/api";

export default function EligibilityForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const loanType = searchParams.get('type') || 'personal';

  const [formData, setFormData] = useState({
    age: 30,
    monthlyIncome: 50000,
    employmentType: 'salaried',
    existingEMIs: 0,
    creditScore: 700,
    loanType,
    desiredTenure: 36,
  });

  const { fetchWithAuth } = useApi();

  const handleSubmit = async (formData) => {
    const response = await fetchWithAuth("http://localhost:8000/api/check-eligibility", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    // ... rest of your code
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />
      <main className="flex-1 container px-4 md:px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Check Your Loan Eligibility</h1>
            <p className="text-muted-foreground">Fill in your details for instant eligibility calculation</p>
          </div>

          <Card>
            <CardHeader><CardTitle>Your Financial Details</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Age: {formData.age} years</Label>
                    <Slider value={[formData.age]} onValueChange={([v]) => setFormData({...formData, age: v})} min={18} max={65} step={1} />
                  </div>
                  <div className="space-y-2">
                    <Label>Monthly Income: {formatCurrency(formData.monthlyIncome)}</Label>
                    <Slider value={[formData.monthlyIncome]} onValueChange={([v]) => setFormData({...formData, monthlyIncome: v})} min={10000} max={500000} step={5000} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Employment Type</Label>
                    <Select value={formData.employmentType} onValueChange={(v) => setFormData({...formData, employmentType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="salaried">Salaried</SelectItem>
                        <SelectItem value="self-employed">Self Employed</SelectItem>
                        <SelectItem value="business">Business Owner</SelectItem>
                        <SelectItem value="freelancer">Freelancer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Loan Type</Label>
                    <Select value={formData.loanType} onValueChange={(v) => setFormData({...formData, loanType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">Personal Loan</SelectItem>
                        <SelectItem value="home">Home Loan</SelectItem>
                        <SelectItem value="vehicle">Vehicle Loan</SelectItem>
                        <SelectItem value="education">Education Loan</SelectItem>
                        <SelectItem value="business">Business Loan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Existing EMIs: {formatCurrency(formData.existingEMIs)}</Label>
                    <Slider value={[formData.existingEMIs]} onValueChange={([v]) => setFormData({...formData, existingEMIs: v})} min={0} max={100000} step={1000} />
                  </div>
                  <div className="space-y-2">
                    <Label>Credit Score: {formData.creditScore}</Label>
                    <Slider value={[formData.creditScore]} onValueChange={([v]) => setFormData({...formData, creditScore: v})} min={300} max={900} step={10} />
                  </div>
                </div>

                <Button type="submit" className="w-full gradient-primary border-0" size="lg">Check Eligibility</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
