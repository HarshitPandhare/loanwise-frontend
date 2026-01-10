import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";
import ScrollToTop from "./components/ScrollToTop";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import EligibilityFormBusiness from "@/pages/EligibilityFormBusiness";
import EligibilityResultBusiness from "@/pages/EligibilityResultBusiness";
import VehicleLoan from "@/pages/VehicleLoan";
import VehicleLoanResult from "@/pages/VehicleLoanResult";

import EligibilityForm from "./pages/EligibilityForm";
import EligibilityResult from "./pages/EligibilityResult";
import WhatCanIAfford from "./pages/WhatCanIAfford";
import CompareLoan from "./pages/CompareLoan";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/eligibility"
            element={
              <ProtectedRoute>
                <EligibilityForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/eligibility/business"
            element={
              <ProtectedRoute>
                <EligibilityFormBusiness />
              </ProtectedRoute>
            }
          />
          <Route
            path="/eligibility/business/result"
            element={
              <ProtectedRoute>
                <EligibilityResultBusiness />
              </ProtectedRoute>
            }
          />
          <Route
            path="/eligibility/vehicle"
            element={
              <ProtectedRoute>
                <VehicleLoan />
              </ProtectedRoute>
            }
          />

          <Route
            path="/eligibility/vehicle/result"
            element={
              <ProtectedRoute>
                <VehicleLoanResult />
              </ProtectedRoute>
            }
          />

          <Route
            path="/eligibility/result"
            element={
              <ProtectedRoute>
                <EligibilityResult />
              </ProtectedRoute>
            }
          />
          <Route
            path="/afford"
            element={
              <ProtectedRoute>
                <WhatCanIAfford />
              </ProtectedRoute>
            }
          />
          <Route
            path="/compare"
            element={
              <ProtectedRoute>
                <CompareLoan />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;