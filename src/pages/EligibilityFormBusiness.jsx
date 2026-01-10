import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApi } from "@/lib/api";

export default function EligibilityFormBusiness() {
  const navigate = useNavigate();
  const { fetchWithAuth } = useApi();

  const [formData, setFormData] = useState({
    age: 35,
    creditScore: 700,
    existingEMIs: 0,
    yearsInBusiness: 3,
    annualTurnover: 3000000,
    profitMargin: 15,
    requestedAmount: 1000000,
    preferredTenureYears: 5,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      businessDetails: {
        yearsInBusiness: formData.yearsInBusiness,
        annualTurnover: formData.annualTurnover,
        profitMargin: formData.profitMargin,
      },
      applicantDetails: {
        age: formData.age,
        creditScore: formData.creditScore,
        existingEMIs: formData.existingEMIs,
      },
      loanRequest: {
        requestedAmount: formData.requestedAmount,
        preferredTenureYears: formData.preferredTenureYears,
      },
    };

    try {
      const response = await fetchWithAuth(
        "http://localhost:8000/api/check-business-eligibility",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      // ✅ Redirect to Business Result Page
      navigate("/eligibility/business/result", {
        state: response,
      });
    } catch (error) {
      console.error("Eligibility check failed", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />

      <main className="flex-1 container px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Business Loan Eligibility</CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <InputField
                label="Age"
                value={formData.age}
                onChange={(v) => setFormData({ ...formData, age: v })}
              />

              <InputField
                label="Credit Score"
                value={formData.creditScore}
                onChange={(v) => setFormData({ ...formData, creditScore: v })}
              />

              <InputField
                label="Existing EMIs"
                value={formData.existingEMIs}
                onChange={(v) => setFormData({ ...formData, existingEMIs: v })}
              />

              <InputField
                label="Years in Business"
                value={formData.yearsInBusiness}
                onChange={(v) =>
                  setFormData({ ...formData, yearsInBusiness: v })
                }
              />

              <InputField
                label="Annual Turnover"
                value={formData.annualTurnover}
                onChange={(v) =>
                  setFormData({ ...formData, annualTurnover: v })
                }
              />

              <InputField
                label="Profit Margin (%)"
                value={formData.profitMargin}
                onChange={(v) => setFormData({ ...formData, profitMargin: v })}
              />

              <InputField
                label="Requested Loan Amount"
                value={formData.requestedAmount}
                onChange={(v) =>
                  setFormData({ ...formData, requestedAmount: v })
                }
              />

              <InputField
                label="Tenure (Years)"
                value={formData.preferredTenureYears}
                onChange={(v) =>
                  setFormData({ ...formData, preferredTenureYears: v })
                }
              />

              {/* ✅ Correct Button */}
              <Button type="submit" className="w-full">
                Check Eligibility
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <div>
      <Label>{label}</Label>
      <Input
        type="number"
        value={value}
        onChange={(e) => onChange(+e.target.value)}
      />
    </div>
  );
}
