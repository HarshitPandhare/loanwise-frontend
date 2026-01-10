import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { formatCurrency } from '@/lib/utils';
import { Briefcase, User, Calculator, TrendingUp } from 'lucide-react';

export default function BusinessLoanForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [applicantDetails, setApplicantDetails] = useState({
    age: 35,
    employmentType: 'Self-Employed',
    monthlyIncome: 80000,
    monthlyExpenses: 35000,
    existingEMIs: 10000,
    creditScore: 740,
    employmentStabilityYears: 6,
    residenceType: 'Owned',
    cityType: 'Metro',
  });

  const [businessDetails, setBusinessDetails] = useState({
    businessType: 'Proprietorship',
    businessAgeYears: 3,
    annualTurnover: 2400000,
    netProfit: 480000,
  });

  const [loanDetails, setLoanDetails] = useState({
    requestedLoanAmount: 500000,
    preferredTenureYears: 5,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/check-business-eligibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          applicantDetails,
          businessDetails,
          loanDetails,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      navigate('/business-loan/result', { 
        state: { 
          result,
          formData: { applicantDetails, businessDetails, loanDetails }
        } 
      });
    } catch (error) {
      console.error('Error checking business loan eligibility:', error);
      
      // Mock result for testing when API is not available
      const maxLoanByTurnover = businessDetails.annualTurnover * 0.25;
      const approvedAmount = Math.min(loanDetails.requestedLoanAmount, maxLoanByTurnover);
      let interestRate = 13;
      
      if (applicantDetails.creditScore >= 750) interestRate -= 1;
      if (businessDetails.businessAgeYears > 5) interestRate -= 0.5;
      
      const mockResult = {
        eligibilityStatus: 'Eligible',
        riskScore: applicantDetails.creditScore >= 750 ? 80 : applicantDetails.creditScore >= 700 ? 70 : 60,
        approvedLoanAmount: approvedAmount,
        interestRate: interestRate,
        recommendedTenureYears: loanDetails.preferredTenureYears,
        estimatedMonthlyEMI: Math.round((approvedAmount * 0.025)),
        totalPayableAmount: Math.round((approvedAmount * 0.025) * loanDetails.preferredTenureYears * 12),
        remarks: `API unavailable - showing estimated results. Based on your business profile and ${businessDetails.businessAgeYears} years of business experience, you may be eligible for a business loan.`
      };
      
      navigate('/business-loan/result', { 
        state: { 
          result: mockResult,
          formData: { applicantDetails, businessDetails, loanDetails }
        } 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />
      <main className="flex-1 container px-4 md:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-accent/50 rounded-full px-4 py-1.5 mb-4">
              <Briefcase className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Business Loan Eligibility</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Check Your Business Loan Eligibility</h1>
            <p className="text-muted-foreground">Fuel your business growth with the right funding</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Applicant Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Personal Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Age: {applicantDetails.age} years</Label>
                    <Slider 
                      value={[applicantDetails.age]} 
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, age: v})} 
                      min={25} 
                      max={65} 
                      step={1} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Employment Type</Label>
                    <Select value={applicantDetails.employmentType} onValueChange={(v) => setApplicantDetails({...applicantDetails, employmentType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                        <SelectItem value="Salaried">Salaried</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>City Type</Label>
                    <Select value={applicantDetails.cityType} onValueChange={(v) => setApplicantDetails({...applicantDetails, cityType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Metro">Metro</SelectItem>
                        <SelectItem value="Non-Metro">Non-Metro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Monthly Income: {formatCurrency(applicantDetails.monthlyIncome)}</Label>
                    <Slider 
                      value={[applicantDetails.monthlyIncome]} 
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, monthlyIncome: v})} 
                      min={30000} 
                      max={300000} 
                      step={5000} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Monthly Expenses: {formatCurrency(applicantDetails.monthlyExpenses)}</Label>
                    <Slider 
                      value={[applicantDetails.monthlyExpenses]} 
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, monthlyExpenses: v})} 
                      min={15000} 
                      max={150000} 
                      step={2500} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Existing EMIs: {formatCurrency(applicantDetails.existingEMIs)}</Label>
                    <Slider 
                      value={[applicantDetails.existingEMIs]} 
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, existingEMIs: v})} 
                      min={0} 
                      max={75000} 
                      step={1000} 
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Credit Score: {applicantDetails.creditScore}</Label>
                    <Slider 
                      value={[applicantDetails.creditScore]} 
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, creditScore: v})} 
                      min={300} 
                      max={900} 
                      step={10} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Employment Stability: {applicantDetails.employmentStabilityYears} years</Label>
                    <Slider 
                      value={[applicantDetails.employmentStabilityYears]} 
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, employmentStabilityYears: v})} 
                      min={1} 
                      max={25} 
                      step={1} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Residence Type</Label>
                    <Select value={applicantDetails.residenceType} onValueChange={(v) => setApplicantDetails({...applicantDetails, residenceType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Owned">Owned</SelectItem>
                        <SelectItem value="Rented">Rented</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Business Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Business Type</Label>
                    <Select value={businessDetails.businessType} onValueChange={(v) => setBusinessDetails({...businessDetails, businessType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Proprietorship">Proprietorship</SelectItem>
                        <SelectItem value="Partnership">Partnership</SelectItem>
                        <SelectItem value="Private Ltd">Private Limited</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Business Age: {businessDetails.businessAgeYears} years</Label>
                    <Slider 
                      value={[businessDetails.businessAgeYears]} 
                      onValueChange={([v]) => setBusinessDetails({...businessDetails, businessAgeYears: v})} 
                      min={1} 
                      max={25} 
                      step={1} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Annual Turnover: {formatCurrency(businessDetails.annualTurnover)}</Label>
                    <Slider 
                      value={[businessDetails.annualTurnover]} 
                      onValueChange={([v]) => setBusinessDetails({...businessDetails, annualTurnover: v})} 
                      min={500000} 
                      max={10000000} 
                      step={100000} 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Net Profit: {formatCurrency(businessDetails.netProfit)}</Label>
                  <Slider 
                    value={[businessDetails.netProfit]} 
                    onValueChange={([v]) => setBusinessDetails({...businessDetails, netProfit: v})} 
                    min={50000} 
                    max={2000000} 
                    step={25000} 
                  />
                </div>
              </CardContent>
            </Card>

            {/* Loan Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Loan Requirements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Requested Loan Amount: {formatCurrency(loanDetails.requestedLoanAmount)}</Label>
                    <Slider 
                      value={[loanDetails.requestedLoanAmount]} 
                      onValueChange={([v]) => setLoanDetails({...loanDetails, requestedLoanAmount: v})} 
                      min={100000} 
                      max={5000000} 
                      step={50000} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Tenure: {loanDetails.preferredTenureYears} years</Label>
                    <Slider 
                      value={[loanDetails.preferredTenureYears]} 
                      onValueChange={([v]) => setLoanDetails({...loanDetails, preferredTenureYears: v})} 
                      min={1} 
                      max={10} 
                      step={1} 
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              type="submit" 
              className="w-full gradient-primary border-0" 
              size="lg"
              disabled={loading}
            >
              {loading ? 'Checking Eligibility...' : 'Check Business Loan Eligibility'}
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}