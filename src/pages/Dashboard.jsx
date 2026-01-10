import { useState, useEffect } from 'react';
import { useApi } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LoanCard from '@/components/LoanCard';
import ToolCard from '@/components/ToolCard';
import DashboardBanner from '@/components/DashboardBanner';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { Home, Car, GraduationCap, Briefcase, User, Calculator, GitCompare, TrendingUp, CreditCard, Loader2 } from 'lucide-react';

export default function Dashboard() {
  const { getProfile } = useApi();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (error) {
        console.error("Failed to fetch profile", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const calculateMissingFields = (user) => {
    if (!user) return [];
    const required = ['fullName', 'age', 'phone', 'address', 'employmentStatus', 'email', 'monthlyIncome', 'incomeSource'];
    return required.filter(field => !user[field] && user[field] !== 0);
  };

  const missingFields = profile ? calculateMissingFields(profile) : [];

  const monthlyIncome = profile?.monthlyIncome || 0;
  const maxAffordableEMI = Math.round(monthlyIncome * 0.4);

  const loanTypes = [
    { icon: User, title: 'Personal Loan', description: 'For your personal needs', interestRange: '10.5-18', maxAmount: 4000000, loanType: 'personal' },
    { icon: Home, title: 'Home Loan', description: 'Own your dream home', interestRange: '8.5-11', maxAmount: 100000000, loanType: 'home' },
    { icon: Car, title: 'Vehicle Loan', description: 'Drive your new car home', interestRange: '8-14', maxAmount: 5000000, loanType: 'vehicle' },
    { icon: GraduationCap, title: 'Education Loan', description: 'Invest in your future', interestRange: '9-14', maxAmount: 7500000, loanType: 'education' },
    { icon: Briefcase, title: 'Business Loan', description: 'Grow your business', interestRange: '14-24', maxAmount: 5000000, loanType: 'business' },
  ];

  const tools = [
    { icon: Calculator, title: 'What Can I Afford?', description: 'Calculate your borrowing capacity', href: '/afford' },
    { icon: GitCompare, title: 'Compare Loans', description: 'Compare EMI and interest rates', href: '/compare' },
    { icon: TrendingUp, title: 'Eligibility Roadmap', description: 'Improve your loan eligibility', href: '/eligibility' },
    { icon: CreditCard, title: 'Credit Score Lab', description: 'Understand your credit impact', href: '/eligibility' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />
      <main className="flex-1 container px-4 md:px-6 py-8">
        {profile && (
          <DashboardBanner
            isComplete={profile.isComplete}
            missingFields={missingFields}
          />
        )}

        <Card className="mb-8 gradient-primary border-0">
          <CardContent className="p-6 md:p-8">
            <div className="text-primary-foreground">
              <p className="text-sm opacity-80 mb-1">Based on your profile</p>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                You can safely afford EMIs up to {formatCurrency(maxAffordableEMI)}/month
              </h2>
              <p className="opacity-80">
                {monthlyIncome > 0
                  ? "This is calculated as 40% of your estimated monthly income."
                  : "Update your income in Profile to see accurate estimates."}
              </p>
            </div>
          </CardContent>
        </Card>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-6">Loan Categories</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {loanTypes.map((loan, i) => <LoanCard key={i} {...loan} />)}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Financial Tools</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((tool, i) => (
              <ToolCard
                key={i}
                {...tool}
                disabled={!profile?.isComplete}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
