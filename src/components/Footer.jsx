import { Link } from 'react-router-dom';
// import img from "../../public/favicon.ico"

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <img src="../../public/favicon.ico" alt='logo'/>
              </div>
              <span className="font-bold text-xl gradient-text">Loanzy</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Smart loan eligibility and recommendation system for first-time borrowers.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/eligibility" className="hover:text-foreground transition-colors">Check Eligibility</Link></li>
              <li><Link to="/afford" className="hover:text-foreground transition-colors">What Can I Afford?</Link></li>
              <li><Link to="/compare" className="hover:text-foreground transition-colors">Compare Loans</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Loan Types</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Personal Loan</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Home Loan</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Vehicle Loan</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Education Loan</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Help Center</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Terms of Service</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Loanzy. Built for Techfiesta – FD006
          </p>
          <p className="text-sm text-muted-foreground mt-2 md:mt-0">
            Made with ❤️ for first-time borrowers
          </p>
        </div>
      </div>
    </footer>
  );
}
