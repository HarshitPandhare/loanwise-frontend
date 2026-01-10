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
import { Home, User, Calculator } from 'lucide-react';

export default function HomeLoanForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [applicantDetails, setApplicantDetails] = useState({
    age: 32,
    employmentType: 'Salaried',
    monthlyIncome: 75000,
    monthlyExpenses: 30000,
    existingEMIs: 8000,
    creditScore: 750,
    employmentStabilityYears: 5,
    residenceType: 'Rented',
    cityType: 'Metro',
    maritalStatus: 'Married',
    dependents: 1,
    qualification: 'Graduate',
    companyType: 'Private',
    workExperience: 7,
    bankRelationship: 'Existing Customer',
  });

  const [propertyDetails, setPropertyDetails] = useState({
    propertyValue: 5000000,
    propertyType: 'Ready',
    cityType: 'Metro',
  });

  const [loanDetails, setLoanDetails] = useState({
    requestedLoanAmount: 4000000,
    preferredTenureYears: 20,
  });

  const [coApplicantDetails, setCoApplicantDetails] = useState({
    monthlyIncome: 40000,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/check-home-eligibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          applicantDetails,
          propertyDetails,
          loanDetails,
          coApplicantDetails,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      navigate('/home-loan/result', {
        state: {
          result,
          formData: { applicantDetails, propertyDetails, loanDetails, coApplicantDetails }
        }
      });
    } catch (error) {
      console.error('Error checking home loan eligibility:', error);

      // Fallback to mock result only if API fails
      const totalIncome = applicantDetails.monthlyIncome + coApplicantDetails.monthlyIncome;
      const maxLoanByIncome = totalIncome * 60;
      const maxLoanByProperty = propertyDetails.propertyValue * 0.8;
      const approvedAmount = Math.min(loanDetails.requestedLoanAmount, maxLoanByIncome, maxLoanByProperty);

      const mockResult = {
        eligibilityStatus: 'Eligible',
        riskScore: applicantDetails.creditScore >= 750 ? 88 : applicantDetails.creditScore >= 700 ? 78 : 68,
        approvedLoanAmount: approvedAmount,
        interestRate: applicantDetails.creditScore >= 750 ? 8.5 : 8.75,
        recommendedTenureYears: loanDetails.preferredTenureYears,
        estimatedMonthlyEMI: Math.round((approvedAmount * 0.008)),
        totalPayableAmount: Math.round((approvedAmount * 0.008) * loanDetails.preferredTenureYears * 12),
        remarks: 'API unavailable - showing estimated results. Based on your profile and property value, you may be eligible for a home loan.'
      };

      navigate('/home-loan/result', {
        state: {
          result: mockResult,
          formData: { applicantDetails, propertyDetails, loanDetails, coApplicantDetails }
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
              <Home className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Home Loan Eligibility</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Check Your Home Loan Eligibility</h1>
            <p className="text-muted-foreground">Own your dream home with the best rates</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Applicant Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Applicant Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Age: {applicantDetails.age} years</Label>
                    <Slider
                      value={[applicantDetails.age]}
                      onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, age: v })}
                      min={21}
                      max={65}
                      step={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Employment Type</Label>
                    <Select value={applicantDetails.employmentType} onValueChange={(v) => setApplicantDetails({ ...applicantDetails, employmentType: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Salaried">Salaried</SelectItem>
                        <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>City Type</Label>
                    <Select value={applicantDetails.cityType} onValueChange={(v) => setApplicantDetails({ ...applicantDetails, cityType: v })}>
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
                      onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, monthlyIncome: v })}
                      min={30000}
                      max={300000}
                      step={5000}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Monthly Expenses: {formatCurrency(applicantDetails.monthlyExpenses)}</Label>
                    <Slider
                      value={[applicantDetails.monthlyExpenses]}
                      onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, monthlyExpenses: v })}
                      min={15000}
                      max={150000}
                      step={2500}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Existing EMIs: {formatCurrency(applicantDetails.existingEMIs)}</Label>
                    <Slider
                      value={[applicantDetails.existingEMIs]}
                      onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, existingEMIs: v })}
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
                      onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, creditScore: v })}
                      min={300}
                      max={900}
                      step={10}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Employment Stability: {applicantDetails.employmentStabilityYears} years</Label>
                    <Slider
                      value={[applicantDetails.employmentStabilityYears]}
                      onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, employmentStabilityYears: v })}
                      min={1}
                      max={25}
                      step={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Residence Type</Label>
                    <Select value={applicantDetails.residenceType} onValueChange={(v) => setApplicantDetails({ ...applicantDetails, residenceType: v })}>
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

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Home className="w-5 h-5" />
                  Property Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Property Value: {formatCurrency(propertyDetails.propertyValue)}</Label>
                    <Slider
                      value={[propertyDetails.propertyValue]}
                      onValueChange={([v]) => setPropertyDetails({ ...propertyDetails, propertyValue: v })}
                      min={1000000}
                      max={20000000}
                      step={100000}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Property Type</Label>
                    <Select value={propertyDetails.propertyType} onValueChange={(v) => setPropertyDetails({ ...propertyDetails, propertyType: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ready">Ready to Move</SelectItem>
                        <SelectItem value="Under-Construction">Under Construction</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Property Location</Label>
                    <Select value={propertyDetails.cityType} onValueChange={(v) => setPropertyDetails({ ...propertyDetails, cityType: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Metro">Metro City</SelectItem>
                        <SelectItem value="Non-Metro">Non-Metro City</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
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
                      onValueChange={([v]) => setLoanDetails({ ...loanDetails, requestedLoanAmount: v })}
                      min={500000}
                      max={15000000}
                      step={100000}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Tenure: {loanDetails.preferredTenureYears} years</Label>
                    <Slider
                      value={[loanDetails.preferredTenureYears]}
                      onValueChange={([v]) => setLoanDetails({ ...loanDetails, preferredTenureYears: v })}
                      min={10}
                      max={30}
                      step={1}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Co-Applicant Monthly Income: {formatCurrency(coApplicantDetails.monthlyIncome)}</Label>
                  <Slider
                    value={[coApplicantDetails.monthlyIncome]}
                    onValueChange={([v]) => setCoApplicantDetails({ ...coApplicantDetails, monthlyIncome: v })}
                    min={0}
                    max={200000}
                    step={5000}
                  />
                  <p className="text-sm text-muted-foreground">Set to 0 if no co-applicant</p>
                </div>
              </CardContent>
            </Card>

            <Button
              type="submit"
              className="w-full gradient-primary border-0"
              size="lg"
              disabled={loading}
            >
              {loading ? 'Checking Eligibility...' : 'Check Home Loan Eligibility'}
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}