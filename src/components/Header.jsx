import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <img src="../../public/favicon.ico" alt="logo" />
          </div>
          <span className="font-bold text-xl gradient-text">Loanzy</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <Link to="/eligibility" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Check Eligibility
          </Link>
          <Link to="/afford" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            What Can I Afford?
          </Link>
          <Link to="/compare" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Compare Loans
          </Link>
          <SignedIn>
            <Link to="/profile" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Profile
            </Link>
          </SignedIn>
        </nav>

        {/* Right Side — Clerk Auth Controls */}
        <div className="hidden md:flex items-center space-x-3">

          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </SignInButton>
          </SignedOut>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="flex flex-col p-4 space-y-3">

            <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              Dashboard
            </Link>

            <Link to="/eligibility" onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              Check Eligibility
            </Link>

            <Link to="/afford" onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              What Can I Afford?
            </Link>

            <Link to="/compare" onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              Compare Loans
            </Link>

            <SignedIn>
              <Link to="/profile" onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
                Profile
              </Link>
            </SignedIn>

            <div className="flex space-x-3 pt-3 border-t border-border">

              <SignedIn>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>

              <SignedOut>
                <SignInButton mode="modal">
                  <Button className="w-full">Sign In</Button>
                </SignInButton>
              </SignedOut>

            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
