import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { formatCurrency } from '@/lib/utils';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Briefcase, 
  Calculator,
  TrendingUp,
  Clock,
  IndianRupee,
  ArrowLeft,
  FileText
} from 'lucide-react';

export default function BusinessLoanResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const { result, formData } = location.state || {};

  useEffect(() => {
    if (!result) {
      navigate('/business-loan');
    }
  }, [result, navigate]);

  if (!result) {
    return null;
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Eligible':
        return <CheckCircle2 className="w-6 h-6 text-green-500" />;
      case 'Conditionally Eligible':
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
      default:
        return <XCircle className="w-6 h-6 text-red-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Eligible':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Conditionally Eligible':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-red-100 text-red-800 border-red-200';
    }
  };

  const getRiskScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 65) return 'text-blue-600';
    if (score >= 55) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />
      <main className="flex-1 container px-4 md:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate('/business-loan')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Form
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Business Loan Eligibility Result</h1>
              <p className="text-muted-foreground">Based on your provided information</p>
            </div>
          </div>

          {/* Main Result Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  {getStatusIcon(result.eligibilityStatus)}
                  <span>Eligibility Status</span>
                </CardTitle>
                <Badge className={`${getStatusColor(result.eligibilityStatus)} px-3 py-1`}>
                  {result.eligibilityStatus}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Assessment Summary</p>
                  <p className="font-medium">{result.remarks}</p>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Risk Score</span>
                      <span className={`font-bold ${getRiskScoreColor(result.riskScore)}`}>
                        {result.riskScore}/100
                      </span>
                    </div>
                    <Progress value={result.riskScore} className="h-2" />
                  </div>
                  <div className="flex items-center justify-center p-4 bg-primary/5 rounded-lg">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Interest Rate</p>
                      <p className="text-2xl font-bold text-primary">{result.interestRate}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Loan Details Grid */}
          {result.eligibilityStatus !== 'Not Eligible' && (
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Approved Amount */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <IndianRupee className="w-5 h-5" />
                    Loan Amount
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Approved Amount</p>
                      <p className="text-3xl font-bold text-primary">
                        {formatCurrency(result.approvedLoanAmount)}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Requested</p>
                        <p className="font-medium">{formatCurrency(formData?.loanDetails?.requestedLoanAmount || 0)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Annual Turnover</p>
                        <p className="font-medium">{formatCurrency(formData?.businessDetails?.annualTurnover || 0)}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* EMI Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="w-5 h-5" />
                    EMI Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Monthly EMI</p>
                      <p className="text-3xl font-bold text-primary">
                        {formatCurrency(result.estimatedMonthlyEMI)}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Tenure</p>
                        <p className="font-medium">{result.recommendedTenureYears} years</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total Payable</p>
                        <p className="font-medium">{formatCurrency(result.totalPayableAmount)}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Application Summary */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Application Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    Business Profile
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Business Type:</span>
                      <span>{formData?.businessDetails?.businessType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Business Age:</span>
                      <span>{formData?.businessDetails?.businessAgeYears} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Annual Turnover:</span>
                      <span>{formatCurrency(formData?.businessDetails?.annualTurnover || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Net Profit:</span>
                      <span>{formatCurrency(formData?.businessDetails?.netProfit || 0)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Financial Profile
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly Income:</span>
                      <span>{formatCurrency(formData?.applicantDetails?.monthlyIncome || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly Expenses:</span>
                      <span>{formatCurrency(formData?.applicantDetails?.monthlyExpenses || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Existing EMIs:</span>
                      <span>{formatCurrency(formData?.applicantDetails?.existingEMIs || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Credit Score:</span>
                      <span>{formData?.applicantDetails?.creditScore}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Applicant Profile
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Age:</span>
                      <span>{formData?.applicantDetails?.age} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Employment:</span>
                      <span>{formData?.applicantDetails?.employmentType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Experience:</span>
                      <span>{formData?.applicantDetails?.employmentStabilityYears} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Residence:</span>
                      <span>{formData?.applicantDetails?.residenceType}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          {result.eligibilityStatus !== 'Not Eligible' && (
            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">Documents Required</h4>
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• Business registration documents</li>
                        <li>• Financial statements (2-3 years)</li>
                        <li>• Income tax returns</li>
                        <li>• Bank statements (6 months)</li>
                        <li>• GST returns & compliance</li>
                      </ul>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">Application Process</h4>
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• Submit online application</li>
                        <li>• Business & financial verification</li>
                        <li>• Site visit & assessment</li>
                        <li>• Credit evaluation & approval</li>
                        <li>• Typical processing: 10-21 days</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 pt-4">
                    <Button className="gradient-primary border-0">
                      Apply Now
                    </Button>
                    <Button variant="outline" onClick={() => navigate('/business-loan')}>
                      Check Another Application
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Rejection Guidance */}
          {result.eligibilityStatus === 'Not Eligible' && (
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-600">Improvement Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    While you're not currently eligible, here are some ways to improve your application:
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>Operate business for at least 2 years</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>Improve credit score above 650</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>Increase annual turnover and profitability</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>Maintain proper financial records and tax compliance</span>
                    </li>
                  </ul>
                  <Button variant="outline" onClick={() => navigate('/business-loan')} className="mt-4">
                    Try Again with Updated Information
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}