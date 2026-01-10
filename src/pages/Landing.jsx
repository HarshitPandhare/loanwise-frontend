import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FeatureCard from '@/components/FeatureCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Calculator, 
  CheckCircle2, 
  Search, 
  Heart, 
  TrendingUp, 
  CreditCard,
  ArrowRight,
  Shield,
  Zap,
  PieChart,
  GraduationCap
} from 'lucide-react';
import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const { isSignedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isSignedIn) navigate("/dashboard", { replace: true });
  }, [isSignedIn]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 gradient-primary opacity-5" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
          
          <div className="container relative px-4 md:px-6 py-16 md:py-24 lg:py-32">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-accent/50 rounded-full px-4 py-1.5 mb-6">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Techfiesta 2024 – FD006</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Understand. Compare.{' '}
                <span className="gradient-text">Apply for the Right Loan.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                First-time borrower? Loanzy helps you understand your eligibility, compare EMIs and interest rates, and find the perfect loan tailored to your financial profile.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/education-loan">
                  <Button size="lg" className="w-full sm:w-auto gradient-primary border-0 hover:opacity-90 animate-pulse-glow">
                    <GraduationCap className="w-5 h-5 mr-2" />
                    Education Loan
                  </Button>
                </Link>
                <Link to="/afford">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    <Calculator className="w-5 h-5 mr-2" />
                    What Can I Afford?
                  </Button>
                </Link>
                <Link to="/eligibility">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Check Eligibility
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-success" />
                  <span>Secure & Private</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-warning" />
                  <span>Instant Results</span>
                </div>
                <div className="flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-secondary" />
                  <span>Dynamic Calculations</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Powerful Tools for <span className="gradient-text">Smart Decisions</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything you need to understand your borrowing capacity and make informed loan decisions.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureCard 
                icon={Search}
                title="Reverse Loan Search"
                description="Tell us your budget, and we'll find loans that fit your monthly payment capacity."
              />
              <FeatureCard 
                icon={Heart}
                title="Financial Health Test"
                description="Get a quick assessment of your financial health and loan readiness score."
              />
              <FeatureCard 
                icon={TrendingUp}
                title="Eligibility Roadmap"
                description="Personalized action plan to improve your loan eligibility and get better rates."
              />
              <FeatureCard 
                icon={CreditCard}
                title="Credit Score Lab"
                description="Understand how your credit score affects your loan options and interest rates."
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How <span className="gradient-text">Loanzy</span> Works
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Three simple steps to find your perfect loan match.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  step: '01',
                  title: 'Share Your Details',
                  description: 'Enter your income, expenses, and basic financial information securely.',
                },
                {
                  step: '02',
                  title: 'Get Instant Analysis',
                  description: 'Our smart algorithm calculates your eligibility and affordability in real-time.',
                },
                {
                  step: '03',
                  title: 'Compare & Choose',
                  description: 'Review personalized loan options and pick the one that fits your needs.',
                },
              ].map((item, index) => (
                <div key={index} className="relative text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary text-primary-foreground font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                  
                  {index < 2 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%]">
                      <ArrowRight className="w-6 h-6 text-muted-foreground/30" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 gradient-primary">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Find Your Perfect Loan?
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Join thousands of first-time borrowers who made smart loan decisions with Loanzy.
            </p>
            <Link to="/signup">
              <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
