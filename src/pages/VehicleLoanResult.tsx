
import { useLocation, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, Car, ArrowLeft, AlertCircle, TrendingUp, Info } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

export default function VehicleLoanResult() {
    const { state } = useLocation();

    if (!state) return (
        <div className="min-h-screen flex flex-col bg-muted/20 items-center justify-center">
            <Card>
                <CardContent className="p-8 text-center">
                    <p className="mb-4">No eligibility data found. Please submit the form first.</p>
                    <Link to="/eligibility/vehicle">
                        <Button className="w-full">Go to Calculator</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );

    const {
        eligibilityStatus,
        status,
        reasons,
        summary,
        financials,
        limitsApplied
    } = state;

    const finalStatus = eligibilityStatus || status;
    const isApproved = finalStatus !== "Rejected";

    return (
        <div className="min-h-screen flex flex-col bg-muted/20">
            <Header />

            <main className="flex-1 container px-4 py-8 max-w-4xl mx-auto">

                <div className="mb-6">
                    <Link to="/eligibility/vehicle" className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        Back to Calculator
                    </Link>
                </div>

                <Card className={`border-t-4 shadow-xl overflow-hidden ${isApproved ? "border-t-green-500" : "border-t-red-500"}`}>
                    <div className={`h-2 w-full ${isApproved ? "bg-gradient-to-r from-green-400 to-emerald-600" : "bg-gradient-to-r from-red-500 to-orange-600"}`}></div>

                    <CardHeader className="text-center pb-6 pt-8">
                        <div className="flex justify-center mb-4">
                            <div className={`h-24 w-24 rounded-full flex items-center justify-center shadow-inner ${isApproved ? "bg-green-100" : "bg-red-100"}`}>
                                {isApproved ? <CheckCircle2 className="h-12 w-12 text-green-600" /> : <XCircle className="h-12 w-12 text-red-600" />}
                            </div>
                        </div>

                        <CardTitle className={`text-4xl font-extrabold tracking-tight ${isApproved ? "text-green-700" : "text-red-700"}`}>
                            {finalStatus}
                        </CardTitle>

                        {isApproved && summary && (
                            <div className="flex justify-center gap-2 mt-4">
                                <Badge variant="secondary" className="px-3 py-1 text-sm font-normal">{summary.category}</Badge>
                                <Badge variant="outline" className="px-3 py-1 text-sm font-normal">{summary.condition}</Badge>
                            </div>
                        )}

                        {!isApproved && (
                            <CardDescription className="text-lg mt-2 font-medium text-red-600/80">
                                Unfortunately, we cannot process your loan at this time.
                            </CardDescription>
                        )}
                    </CardHeader>

                    <CardContent className="p-6 md:p-10 bg-white/50">
                        {isApproved ? (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                                {/* Key Metrics */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100 text-center shadow-sm">
                                        <p className="text-sm font-semibold text-blue-600/80 uppercase tracking-wide mb-2">Approved Amount</p>
                                        <p className="text-4xl font-black text-blue-700">₹{financials.approvedLoanAmount?.toLocaleString()}</p>
                                    </div>
                                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-100 text-center shadow-sm">
                                        <p className="text-sm font-semibold text-emerald-600/80 uppercase tracking-wide mb-2">Monthly EMI</p>
                                        <p className="text-4xl font-black text-emerald-700">₹{financials.monthlyEMI?.toLocaleString()}</p>
                                    </div>
                                </div>

                                {/* Details Grid */}
                                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-6 text-slate-800">
                                        <Car className="h-5 w-5 text-slate-500" /> Loan Configuration
                                    </h3>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4">
                                        <div>
                                            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Interest Rate</p>
                                            <p className="text-xl font-bold text-slate-700">{summary.interestRate}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Tenure</p>
                                            <p className="text-xl font-bold text-slate-700">{summary.tenureYears} / {summary.maxTenureAllowed} Years</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Asset Value</p>
                                            <p className="text-xl font-bold text-slate-700">₹{financials.vehiclePrice?.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Total Interest</p>
                                            <p className="text-xl font-bold text-slate-700">₹{financials.totalInterest?.toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Limits Info (Transparent Explainability) */}
                                <div className="bg-yellow-50/50 rounded-xl p-4 border border-yellow-100 flex items-start gap-3">
                                    <Info className="h-5 w-5 text-yellow-600 mt-0.5 shrink-0" />
                                    <div className="text-sm text-yellow-800">
                                        <strong>Why this amount?</strong> Your approved amount is summarized based on the lowest of your requested amount, the asset LTV limit (₹{limitsApplied.ltvLimit.toLocaleString()}), and your income-based repayment capacity (₹{limitsApplied.repaymentLimit.toLocaleString()}).
                                    </div>
                                </div>

                            </div>
                        ) : (
                            <div className="bg-red-50 text-red-900 p-6 rounded-xl border border-red-100 animate-in shake duration-500">
                                <h4 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                                    <AlertCircle className="h-5 w-5" />
                                    Rejection Analysis
                                </h4>
                                <ul className="space-y-2">
                                    {reasons && reasons.map((reason: string, i: number) => (
                                        <li key={i} className="flex items-start gap-2 text-sm md:text-base opacity-90">
                                            <span className="block h-1.5 w-1.5 rounded-full bg-red-500 mt-2 shrink-0"></span>
                                            {reason}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-6 pt-4 border-t border-red-200">
                                    <p className="text-sm font-medium flex items-center gap-2">
                                        <TrendingUp className="h-4 w-4" /> Tip: Try increasing your downpayment or pointing to a lower tenure.
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="mt-10 flex justify-center">
                            <Link to="/eligibility/vehicle">
                                <Button size="lg" className="min-w-[200px] shadow-lg hover:shadow-xl transition-all">
                                    Check Another Loan
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </main>

            <Footer />
        </div>
    );
}
