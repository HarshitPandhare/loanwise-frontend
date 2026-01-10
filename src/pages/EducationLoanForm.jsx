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
import { Checkbox } from '@/components/ui/checkbox';
import { formatCurrency } from '@/lib/utils';
import { GraduationCap, User, CreditCard, Calculator } from 'lucide-react';

export default function EducationLoanForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [studentDetails, setStudentDetails] = useState({
    age: 22,
    nationality: 'Indian',
    maritalStatus: 'Single',
    courseType: 'UG',
    courseName: '',
    courseDurationYears: 4,
    modeOfStudy: 'Full-time',
    institutionType: 'Private',
    academicScorePercent: 75,
    entranceExamQualified: false,
    currentBacklogs: 0,
  });

  const [loanDetails, setLoanDetails] = useState({
    requestedLoanAmount: 500000,
    courseFeeTotal: 400000,
    livingExpenseMonthly: 15000,
    studyLocation: 'India',
    preferredTenureYears: 10,
    moratoriumRequired: true,
  });

  const [coApplicantDetails, setCoApplicantDetails] = useState({
    relation: 'Father',
    age: 45,
    employmentType: 'Salaried',
    monthlyIncome: 50000,
    monthlyExpenses: 25000,
    existingEMIs: 5000,
    creditScore: 720,
    employmentStabilityYears: 8,
    residenceType: 'Owned',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/check-education-eligibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studentDetails,
          loanDetails,
          coApplicantDetails,
        }),
      });

      const result = await response.json();
      
      // Navigate to results page with the data
      navigate('/education-loan/result', { 
        state: { 
          result,
          formData: { studentDetails, loanDetails, coApplicantDetails }
        } 
      });
    } catch (error) {
      console.error('Error checking education loan eligibility:', error);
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
              <GraduationCap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Education Loan Eligibility</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Check Your Education Loan Eligibility</h1>
            <p className="text-muted-foreground">Complete assessment for education loan approval</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Student Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Student Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Age: {studentDetails.age} years</Label>
                    <Slider 
                      value={[studentDetails.age]} 
                      onValueChange={([v]) => setStudentDetails({...studentDetails, age: v})} 
                      min={18} 
                      max={35} 
                      step={1} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Nationality</Label>
                    <Select value={studentDetails.nationality} onValueChange={(v) => setStudentDetails({...studentDetails, nationality: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Indian">Indian</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Marital Status</Label>
                    <Select value={studentDetails.maritalStatus} onValueChange={(v) => setStudentDetails({...studentDetails, maritalStatus: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Single">Single</SelectItem>
                        <SelectItem value="Married">Married</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Course Type</Label>
                    <Select value={studentDetails.courseType} onValueChange={(v) => setStudentDetails({...studentDetails, courseType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="UG">Undergraduate (UG)</SelectItem>
                        <SelectItem value="PG">Postgraduate (PG)</SelectItem>
                        <SelectItem value="PhD">PhD</SelectItem>
                        <SelectItem value="Diploma">Diploma</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Course Name</Label>
                    <Input 
                      value={studentDetails.courseName} 
                      onChange={(e) => setStudentDetails({...studentDetails, courseName: e.target.value})}
                      placeholder="e.g., B.Tech Computer Science"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Course Duration: {studentDetails.courseDurationYears} years</Label>
                    <Slider 
                      value={[studentDetails.courseDurationYears]} 
                      onValueChange={([v]) => setStudentDetails({...studentDetails, courseDurationYears: v})} 
                      min={1} 
                      max={8} 
                      step={1} 
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Institution Type</Label>
                    <Select value={studentDetails.institutionType} onValueChange={(v) => setStudentDetails({...studentDetails, institutionType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Govt">Government</SelectItem>
                        <SelectItem value="Private">Private</SelectItem>
                        <SelectItem value="Abroad">Abroad</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Academic Score: {studentDetails.academicScorePercent}%</Label>
                    <Slider 
                      value={[studentDetails.academicScorePercent]} 
                      onValueChange={([v]) => setStudentDetails({...studentDetails, academicScorePercent: v})} 
                      min={40} 
                      max={100} 
                      step={1} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Current Backlogs: {studentDetails.currentBacklogs}</Label>
                    <Slider 
                      value={[studentDetails.currentBacklogs]} 
                      onValueChange={([v]) => setStudentDetails({...studentDetails, currentBacklogs: v})} 
                      min={0} 
                      max={5} 
                      step={1} 
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="entranceExam" 
                    checked={studentDetails.entranceExamQualified}
                    onCheckedChange={(checked) => setStudentDetails({...studentDetails, entranceExamQualified: checked})}
                  />
                  <Label htmlFor="entranceExam">Qualified entrance exam (JEE, NEET, CAT, etc.)</Label>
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
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Requested Loan Amount: {formatCurrency(loanDetails.requestedLoanAmount)}</Label>
                    <Slider 
                      value={[loanDetails.requestedLoanAmount]} 
                      onValueChange={([v]) => setLoanDetails({...loanDetails, requestedLoanAmount: v})} 
                      min={100000} 
                      max={2500000} 
                      step={25000} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Total Course Fee: {formatCurrency(loanDetails.courseFeeTotal)}</Label>
                    <Slider 
                      value={[loanDetails.courseFeeTotal]} 
                      onValueChange={([v]) => setLoanDetails({...loanDetails, courseFeeTotal: v})} 
                      min={50000} 
                      max={2000000} 
                      step={25000} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Monthly Living Expense: {formatCurrency(loanDetails.livingExpenseMonthly)}</Label>
                    <Slider 
                      value={[loanDetails.livingExpenseMonthly]} 
                      onValueChange={([v]) => setLoanDetails({...loanDetails, livingExpenseMonthly: v})} 
                      min={5000} 
                      max={50000} 
                      step={1000} 
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Study Location</Label>
                    <Select value={loanDetails.studyLocation} onValueChange={(v) => setLoanDetails({...loanDetails, studyLocation: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="India">India</SelectItem>
                        <SelectItem value="Abroad">Abroad</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Tenure: {loanDetails.preferredTenureYears} years</Label>
                    <Slider 
                      value={[loanDetails.preferredTenureYears]} 
                      onValueChange={([v]) => setLoanDetails({...loanDetails, preferredTenureYears: v})} 
                      min={5} 
                      max={20} 
                      step={1} 
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="moratorium" 
                    checked={loanDetails.moratoriumRequired}
                    onCheckedChange={(checked) => setLoanDetails({...loanDetails, moratoriumRequired: checked})}
                  />
                  <Label htmlFor="moratorium">Moratorium period required (repayment after course completion)</Label>
                </div>
              </CardContent>
            </Card>

            {/* Co-Applicant Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Co-Applicant Details (Parent/Guardian)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Relation</Label>
                    <Select value={coApplicantDetails.relation} onValueChange={(v) => setCoApplicantDetails({...coApplicantDetails, relation: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Father">Father</SelectItem>
                        <SelectItem value="Mother">Mother</SelectItem>
                        <SelectItem value="Guardian">Guardian</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Age: {coApplicantDetails.age} years</Label>
                    <Slider 
                      value={[coApplicantDetails.age]} 
                      onValueChange={([v]) => setCoApplicantDetails({...coApplicantDetails, age: v})} 
                      min={25} 
                      max={65} 
                      step={1} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Employment Type</Label>
                    <Select value={coApplicantDetails.employmentType} onValueChange={(v) => setCoApplicantDetails({...coApplicantDetails, employmentType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Salaried">Salaried</SelectItem>
                        <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Monthly Income: {formatCurrency(coApplicantDetails.monthlyIncome)}</Label>
                    <Slider 
                      value={[coApplicantDetails.monthlyIncome]} 
                      onValueChange={([v]) => setCoApplicantDetails({...coApplicantDetails, monthlyIncome: v})} 
                      min={15000} 
                      max={200000} 
                      step={5000} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Monthly Expenses: {formatCurrency(coApplicantDetails.monthlyExpenses)}</Label>
                    <Slider 
                      value={[coApplicantDetails.monthlyExpenses]} 
                      onValueChange={([v]) => setCoApplicantDetails({...coApplicantDetails, monthlyExpenses: v})} 
                      min={5000} 
                      max={100000} 
                      step={2500} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Existing EMIs: {formatCurrency(coApplicantDetails.existingEMIs)}</Label>
                    <Slider 
                      value={[coApplicantDetails.existingEMIs]} 
                      onValueChange={([v]) => setCoApplicantDetails({...coApplicantDetails, existingEMIs: v})} 
                      min={0} 
                      max={50000} 
                      step={1000} 
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Credit Score: {coApplicantDetails.creditScore}</Label>
                    <Slider 
                      value={[coApplicantDetails.creditScore]} 
                      onValueChange={([v]) => setCoApplicantDetails({...coApplicantDetails, creditScore: v})} 
                      min={300} 
                      max={900} 
                      step={10} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Employment Stability: {coApplicantDetails.employmentStabilityYears} years</Label>
                    <Slider 
                      value={[coApplicantDetails.employmentStabilityYears]} 
                      onValueChange={([v]) => setCoApplicantDetails({...coApplicantDetails, employmentStabilityYears: v})} 
                      min={0} 
                      max={20} 
                      step={1} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Residence Type</Label>
                    <Select value={coApplicantDetails.residenceType} onValueChange={(v) => setCoApplicantDetails({...coApplicantDetails, residenceType: v})}>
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

            <Button 
              type="submit" 
              className="w-full gradient-primary border-0" 
              size="lg"
              disabled={loading}
            >
              {loading ? 'Checking Eligibility...' : 'Check Education Loan Eligibility'}
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}