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
import { Car, User, Calculator } from 'lucide-react';

export default function VehicleLoanForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [applicantDetails, setApplicantDetails] = useState({
    age: 28,
    employmentType: 'Salaried',
    monthlyIncome: 60000,
    monthlyExpenses: 25000,
    existingEMIs: 5000,
    creditScore: 720,
    employmentStabilityYears: 4,
    residenceType: 'Owned',
    cityType: 'Metro',
  });

  const [vehicleDetails, setVehicleDetails] = useState({
    vehicleType: 'Four-Wheeler',
    vehicleCost: 800000,
    newOrUsed: 'New',
  });

  const [loanDetails, setLoanDetails] = useState({
    preferredTenureYears: 5,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/check-vehicle-eligibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          applicantDetails,
          vehicleDetails,
          loanDetails,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      navigate('/vehicle-loan/result', { 
        state: { 
          result,
          formData: { applicantDetails, vehicleDetails, loanDetails }
        } 
      });
    } catch (error) {
      console.error('Error checking vehicle loan eligibility:', error);
      
      // Mock result for testing when API is not available
      const ltvPercentage = vehicleDetails.newOrUsed === 'New' ? 0.9 : 0.7;
      const approvedAmount = vehicleDetails.vehicleCost * ltvPercentage;
      const interestRate = vehicleDetails.newOrUsed === 'Used' ? 10.75 : 9.25;
      
      const mockResult = {
        eligibilityStatus: 'Eligible',
        riskScore: applicantDetails.creditScore >= 750 ? 82 : applicantDetails.creditScore >= 700 ? 72 : 62,
        approvedLoanAmount: approvedAmount,
        interestRate: applicantDetails.creditScore >= 750 ? interestRate - 0.5 : interestRate,
        recommendedTenureYears: loanDetails.preferredTenureYears,
        estimatedMonthlyEMI: Math.round((approvedAmount * 0.02)),
        totalPayableAmount: Math.round((approvedAmount * 0.02) * loanDetails.preferredTenureYears * 12),
        remarks: `API unavailable - showing estimated results. Based on your profile, you may be eligible for a ${vehicleDetails.vehicleType.toLowerCase()} loan.`
      };
      
      navigate('/vehicle-loan/result', { 
        state: { 
          result: mockResult,
          formData: { applicantDetails, vehicleDetails, loanDetails }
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
              <Car className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Vehicle Loan Eligibility</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Check Your Vehicle Loan Eligibility</h1>
            <p className="text-muted-foreground">Drive your dream vehicle home today</p>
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
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, age: v})} 
                      min={21} 
                      max={65} 
                      step={1} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Employment Type</Label>
                    <Select value={applicantDetails.employmentType} onValueChange={(v) => setApplicantDetails({...applicantDetails, employmentType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Salaried">Salaried</SelectItem>
                        <SelectItem value="Self-Employed">Self-Employed</SelectItem>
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
                      min={25000} 
                      max={250000} 
                      step={5000} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Monthly Expenses: {formatCurrency(applicantDetails.monthlyExpenses)}</Label>
                    <Slider 
                      value={[applicantDetails.monthlyExpenses]} 
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, monthlyExpenses: v})} 
                      min={10000} 
                      max={100000} 
                      step={2500} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Existing EMIs: {formatCurrency(applicantDetails.existingEMIs)}</Label>
                    <Slider 
                      value={[applicantDetails.existingEMIs]} 
                      onValueChange={([v]) => setApplicantDetails({...applicantDetails, existingEMIs: v})} 
                      min={0} 
                      max={60000} 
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
                      max={20} 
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

            {/* Vehicle Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="w-5 h-5" />
                  Vehicle Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Vehicle Type</Label>
                    <Select value={vehicleDetails.vehicleType} onValueChange={(v) => setVehicleDetails({...vehicleDetails, vehicleType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Two-Wheeler">Two-Wheeler</SelectItem>
                        <SelectItem value="Four-Wheeler">Four-Wheeler</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Vehicle Condition</Label>
                    <Select value={vehicleDetails.newOrUsed} onValueChange={(v) => setVehicleDetails({...vehicleDetails, newOrUsed: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New">New Vehicle</SelectItem>
                        <SelectItem value="Used">Used Vehicle</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Vehicle Cost: {formatCurrency(vehicleDetails.vehicleCost)}</Label>
                    <Slider 
                      value={[vehicleDetails.vehicleCost]} 
                      onValueChange={([v]) => setVehicleDetails({...vehicleDetails, vehicleCost: v})} 
                      min={50000} 
                      max={5000000} 
                      step={25000} 
                    />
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
                <div className="space-y-2">
                  <Label>Preferred Tenure: {loanDetails.preferredTenureYears} years</Label>
                  <Slider 
                    value={[loanDetails.preferredTenureYears]} 
                    onValueChange={([v]) => setLoanDetails({...loanDetails, preferredTenureYears: v})} 
                    min={1} 
                    max={7} 
                    step={1} 
                  />
                </div>
              </CardContent>
            </Card>

            <Button 
              type="submit" 
              className="w-full gradient-primary border-0" 
              size="lg"
              disabled={loading}
            >
              {loading ? 'Checking Eligibility...' : 'Check Vehicle Loan Eligibility'}
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}