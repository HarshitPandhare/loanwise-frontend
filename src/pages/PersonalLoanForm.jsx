import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { formatCurrency } from '@/lib/utils';
import { User, CreditCard, Calculator } from 'lucide-react';

export default function PersonalLoanForm() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [applicantDetails, setApplicantDetails] = useState({
        age: 30,
        employmentType: 'Salaried',
        monthlyIncome: 50000,
        monthlyExpenses: 25000,
        existingEMIs: 5000,
        creditScore: 720,
        employmentStabilityYears: 3,
        residenceType: 'Owned',
        cityType: 'Metro',
        maritalStatus: 'Single',
        dependents: 2,
        qualification: 'Graduate',
        companyType: 'Private',
        workExperience: 5,
        bankRelationship: 'Existing Customer',
    });

    const [loanDetails, setLoanDetails] = useState({
        requestedLoanAmount: 300000,
        preferredTenureYears: 3,
        purpose: 'Medical Emergency',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('http://localhost:8000/check-personal-eligibility', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    applicantDetails,
                    loanDetails,
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            navigate('/personal-loan/result', {
                state: {
                    result,
                    formData: { applicantDetails, loanDetails }
                }
            });
        } catch (error) {
            console.error('Error checking personal loan eligibility:', error);
            
            // Fallback to mock result only if API fails
            const mockResult = {
                eligibilityStatus: 'Eligible',
                riskScore: applicantDetails.creditScore >= 750 ? 85 : applicantDetails.creditScore >= 700 ? 75 : 65,
                approvedLoanAmount: Math.min(applicantDetails.monthlyIncome * 60, loanDetails.requestedLoanAmount),
                interestRate: applicantDetails.creditScore >= 750 ? 10.5 : 11.5,
                recommendedTenureYears: loanDetails.preferredTenureYears,
                estimatedMonthlyEMI: Math.round((Math.min(applicantDetails.monthlyIncome * 60, loanDetails.requestedLoanAmount) * 0.02)),
                totalPayableAmount: Math.round((Math.min(applicantDetails.monthlyIncome * 60, loanDetails.requestedLoanAmount) * 0.02) * loanDetails.preferredTenureYears * 12),
                remarks: 'API unavailable - showing estimated results. Based on your profile, you may be eligible for a personal loan.'
            };
            
            navigate('/personal-loan/result', {
                state: {
                    result: mockResult,
                    formData: { applicantDetails, loanDetails }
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
                            <User className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-primary">Personal Loan Eligibility</span>
                        </div>
                        <h1 className="text-3xl font-bold mb-2">Check Your Personal Loan Eligibility</h1>
                        <p className="text-muted-foreground">Get instant approval for your personal needs</p>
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
                                            onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, age: v })}
                                            min={21}
                                            max={60}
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
                                            min={25000}
                                            max={200000}
                                            step={5000}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Monthly Expenses: {formatCurrency(applicantDetails.monthlyExpenses)}</Label>
                                        <Slider
                                            value={[applicantDetails.monthlyExpenses]}
                                            onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, monthlyExpenses: v })}
                                            min={10000}
                                            max={100000}
                                            step={2500}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Existing EMIs: {formatCurrency(applicantDetails.existingEMIs)}</Label>
                                        <Slider
                                            value={[applicantDetails.existingEMIs]}
                                            onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, existingEMIs: v })}
                                            min={0}
                                            max={50000}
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
                                            max={20}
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

                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label>Marital Status</Label>
                                        <Select value={applicantDetails.maritalStatus} onValueChange={(v) => setApplicantDetails({ ...applicantDetails, maritalStatus: v })}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Single">Single</SelectItem>
                                                <SelectItem value="Married">Married</SelectItem>
                                                <SelectItem value="Divorced">Divorced</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Number of Dependents: {applicantDetails.dependents}</Label>
                                        <Slider
                                            value={[applicantDetails.dependents]}
                                            onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, dependents: v })}
                                            min={0}
                                            max={6}
                                            step={1}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Qualification</Label>
                                        <Select value={applicantDetails.qualification} onValueChange={(v) => setApplicantDetails({ ...applicantDetails, qualification: v })}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Graduate">Graduate</SelectItem>
                                                <SelectItem value="Post Graduate">Post Graduate</SelectItem>
                                                <SelectItem value="Professional">Professional</SelectItem>
                                                <SelectItem value="Others">Others</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label>Company Type</Label>
                                        <Select value={applicantDetails.companyType} onValueChange={(v) => setApplicantDetails({ ...applicantDetails, companyType: v })}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Private">Private</SelectItem>
                                                <SelectItem value="Government">Government</SelectItem>
                                                <SelectItem value="MNC">MNC</SelectItem>
                                                <SelectItem value="PSU">PSU</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Total Work Experience: {applicantDetails.workExperience} years</Label>
                                        <Slider
                                            value={[applicantDetails.workExperience]}
                                            onValueChange={([v]) => setApplicantDetails({ ...applicantDetails, workExperience: v })}
                                            min={0}
                                            max={25}
                                            step={1}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Bank Relationship</Label>
                                        <Select value={applicantDetails.bankRelationship} onValueChange={(v) => setApplicantDetails({ ...applicantDetails, bankRelationship: v })}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Existing Customer">Existing Customer</SelectItem>
                                                <SelectItem value="New Customer">New Customer</SelectItem>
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
                                            min={50000}
                                            max={4000000}
                                            step={25000}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Preferred Tenure: {loanDetails.preferredTenureYears} years</Label>
                                        <Slider
                                            value={[loanDetails.preferredTenureYears]}
                                            onValueChange={([v]) => setLoanDetails({ ...loanDetails, preferredTenureYears: v })}
                                            min={1}
                                            max={5}
                                            step={1}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Purpose of Loan</Label>
                                    <Select value={loanDetails.purpose} onValueChange={(v) => setLoanDetails({ ...loanDetails, purpose: v })}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Medical Emergency">Medical Emergency</SelectItem>
                                            <SelectItem value="Wedding">Wedding</SelectItem>
                                            <SelectItem value="Travel">Travel</SelectItem>
                                            <SelectItem value="Home Renovation">Home Renovation</SelectItem>
                                            <SelectItem value="Debt Consolidation">Debt Consolidation</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </CardContent>
                        </Card>

                        <Button
                            type="submit"
                            className="w-full gradient-primary border-0"
                            size="lg"
                            disabled={loading}
                        >
                            {loading ? 'Checking Eligibility...' : 'Check Personal Loan Eligibility'}
                        </Button>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}