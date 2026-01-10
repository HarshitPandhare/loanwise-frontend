import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { useApi } from "@/lib/api";
import { useToast } from "@/components/ui/use-toast"; // Adjust path if needed
import { useNavigate, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, CheckCircle2 } from "lucide-react";

export default function Profile() {
    const { user: clerkUser } = useUser();
    const { getProfile, updateProfile } = useApi();
    const { toast } = useToast();
    const navigate = useNavigate();
    const location = useLocation();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        age: "",
        phone: "",
        address: "",
        employmentStatus: "",
        email: "",
        monthlyIncome: "",
        incomeSource: "",
        existingEMI: "",
        creditScore: ""
    });

    const requiredFields = [
        'fullName',
        'age',
        'phone',
        'address',
        'employmentStatus',
        'email',
        'monthlyIncome',
        'incomeSource'
    ];

    useEffect(() => {
        if (clerkUser) {
            loadProfile();
        }
    }, [clerkUser]);

    const loadProfile = async () => {
        try {
            setLoading(true);
            const data = await getProfile();

            setFormData({
                fullName: data.fullName || clerkUser?.fullName || "",
                email: data.email || clerkUser?.primaryEmailAddress?.emailAddress || "",
                age: data.age || "",
                phone: data.phone || "",
                address: data.address || "",
                employmentStatus: data.employmentStatus || "",
                monthlyIncome: data.monthlyIncome || "",
                incomeSource: data.incomeSource || "",
                existingEMI: data.existingEMI || "",
                creditScore: data.creditScore || ""
            });
        } catch (error) {
            console.error("Failed to load profile", error);
            toast({
                title: "Error",
                description: "Failed to load profile data",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const [errors, setErrors] = useState({});

    // Field-specific validation logic
    const validateProfile = (data) => {
        const newErrors = {};

        // Full Name
        if (!data.fullName || data.fullName.trim().length < 2) {
            newErrors.fullName = "Full name must be at least 2 characters.";
        }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !emailRegex.test(data.email)) {
            newErrors.email = "Please enter a valid email address.";
        }

        // Age
        const ageNum = Number(data.age);
        if (!data.age || isNaN(ageNum) || ageNum < 18 || ageNum > 70) {
            newErrors.age = "Age must be between 18 and 70.";
        }

        // Phone
        const phoneRegex = /^\d{10}$/;
        if (!data.phone || !phoneRegex.test(data.phone)) {
            newErrors.phone = "Phone number must be exactly 10 digits.";
        }

        // Address
        if (!data.address || data.address.trim().length < 5) {
            newErrors.address = "Address must be at least 5 characters.";
        }

        // Employment Status
        if (!data.employmentStatus) {
            newErrors.employmentStatus = "Employment status is required.";
        }

        // Monthly Income
        const incomeNum = Number(data.monthlyIncome);
        if (!data.monthlyIncome || isNaN(incomeNum) || incomeNum <= 0) {
            newErrors.monthlyIncome = "Monthly income must be greater than 0.";
        } else if (incomeNum > 1000000) {
            newErrors.monthlyIncome = "Please enter a realistic monthly income.";
        }

        // Income Source
        if (!data.incomeSource || data.incomeSource.trim() === "") {
            newErrors.incomeSource = "Income source is required.";
        }

        // Existing EMI (Optional)
        if (data.existingEMI) {
            const emiNum = Number(data.existingEMI);
            if (isNaN(emiNum) || emiNum < 0) {
                newErrors.existingEMI = "EMI cannot be negative.";
            }
        }

        // Credit Score (Optional)
        if (data.creditScore) {
            const scoreNum = Number(data.creditScore);
            if (isNaN(scoreNum) || scoreNum < 300 || scoreNum > 900) {
                newErrors.creditScore = "Credit score must be between 300 and 900.";
            }
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Run validation
        const newErrors = validateProfile(formData);

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            toast({
                title: "Validation Error",
                description: "Please check the form for errors.",
                variant: "destructive",
            });
            // Scroll to the first error? Optionally for better UX
            const firstErrorField = Object.keys(newErrors)[0];
            const element = document.getElementById(firstErrorField);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                element.focus();
            }
            return;
        }

        // Clear errors if valid
        setErrors({});
        setSaving(true);

        // Numeric conversion
        const payload = {
            ...formData,
            age: Number(formData.age),
            monthlyIncome: Number(formData.monthlyIncome),
            existingEMI: Number(formData.existingEMI) || 0,
            creditScore: Number(formData.creditScore) || 0,
        };

        try {
            const updatedUser = await updateProfile(payload);

            if (updatedUser.isComplete) {
                toast({
                    title: "Profile Complete!",
                    description: "Your financial profile is now fully verified.",
                    className: "bg-green-50 border-green-200 text-green-900",
                });

                const params = new URLSearchParams(location.search);
                const redirectPath = params.get("redirect") || "/dashboard";
                navigate(redirectPath);
            } else {
                toast({
                    title: "Profile Saved",
                    description: "Please complete all required fields to unlock features.",
                });
            }
        } catch (error) {
            console.error("Save error", error);
            toast({
                title: "Error",
                description: "Failed to save profile",
                variant: "destructive",
            });
        } finally {
            setSaving(false);
        }
    };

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
            <main className="flex-1 container max-w-4xl px-4 py-8 mx-auto">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold tracking-tight">Financial Profile</h1>
                    <p className="text-muted-foreground mt-2">
                        Complete your profile to get personalized loan recommendations.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <Card className="border-0 shadow-sm mb-6">
                        <CardHeader className="pb-4 border-b">
                            <CardTitle>Personal Information</CardTitle>
                            <CardDescription>Your basic identity details.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid md:grid-cols-2 gap-6 pt-6">
                            <div className="space-y-2">
                                <Label htmlFor="fullName">Full Name <span className="text-red-500">*</span></Label>
                                <Input
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className={errors.fullName ? "border-red-500 bg-red-50/50" : ""}
                                />
                                {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
                                <Input
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={true}
                                    className={errors.email ? "border-red-500 bg-red-50/50" : "bg-muted text-muted-foreground"}
                                />
                                {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="age">Age <span className="text-red-500">*</span></Label>
                                <Input
                                    id="age"
                                    name="age"
                                    type="number"
                                    value={formData.age}
                                    onChange={handleChange}
                                    className={errors.age ? "border-red-500 bg-red-50/50" : ""}
                                />
                                {errors.age && <p className="text-xs text-red-500">{errors.age}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number <span className="text-red-500">*</span></Label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="10-digit number"
                                    maxLength={10}
                                    className={errors.phone ? "border-red-500 bg-red-50/50" : ""}
                                />
                                {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="address">Address <span className="text-red-500">*</span></Label>
                                <Input
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className={errors.address ? "border-red-500 bg-red-50/50" : ""}
                                />
                                {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm mb-6">
                        <CardHeader className="pb-4 border-b">
                            <CardTitle>Financial Details</CardTitle>
                            <CardDescription>Income and employment information for eligibility checks.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid md:grid-cols-2 gap-6 pt-6">
                            <div className="space-y-2">
                                <Label htmlFor="employmentStatus">Employment Status <span className="text-red-500">*</span></Label>
                                <div className={errors.employmentStatus ? "rounded-md border border-red-500 bg-red-50/50" : ""}>
                                    <Select
                                        value={formData.employmentStatus}
                                        onValueChange={(val) => {
                                            handleSelectChange('employmentStatus', val);
                                            // clear error on change
                                            if (errors.employmentStatus) {
                                                setErrors(prev => ({ ...prev, employmentStatus: null }));
                                            }
                                        }}
                                    >
                                        <SelectTrigger id="employmentStatus" className={errors.employmentStatus ? "border-0 bg-transparent focus:ring-0" : ""}>
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Salaried">Salaried</SelectItem>
                                            <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                                            <SelectItem value="Unemployed">Unemployed</SelectItem>
                                            <SelectItem value="Student">Student</SelectItem>
                                            <SelectItem value="Retired">Retired</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {errors.employmentStatus && <p className="text-xs text-red-500">{errors.employmentStatus}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="monthlyIncome">Monthly Income (₹) <span className="text-red-500">*</span></Label>
                                <Input
                                    id="monthlyIncome"
                                    name="monthlyIncome"
                                    type="number"
                                    value={formData.monthlyIncome}
                                    onChange={handleChange}
                                    className={errors.monthlyIncome ? "border-red-500 bg-red-50/50" : ""}
                                />
                                {errors.monthlyIncome && <p className="text-xs text-red-500">{errors.monthlyIncome}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="incomeSource">Income Source <span className="text-red-500">*</span></Label>
                                <Input
                                    id="incomeSource"
                                    name="incomeSource"
                                    placeholder="e.g. Salary, Business, Freelance"
                                    value={formData.incomeSource}
                                    onChange={handleChange}
                                    className={errors.incomeSource ? "border-red-500 bg-red-50/50" : ""}
                                />
                                {errors.incomeSource && <p className="text-xs text-red-500">{errors.incomeSource}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm mb-8">
                        <CardHeader className="pb-4 border-b">
                            <CardTitle>Additional Information</CardTitle>
                            <CardDescription>Optional details to improve accuracy.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid md:grid-cols-2 gap-6 pt-6">
                            <div className="space-y-2">
                                <Label htmlFor="existingEMI">Existing Monthly EMI (₹)</Label>
                                <Input
                                    id="existingEMI"
                                    name="existingEMI"
                                    type="number"
                                    value={formData.existingEMI}
                                    onChange={handleChange}
                                    className={errors.existingEMI ? "border-red-500 bg-red-50/50" : ""}
                                />
                                {errors.existingEMI && <p className="text-xs text-red-500">{errors.existingEMI}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="creditScore">Credit Score</Label>
                                <Input
                                    id="creditScore"
                                    name="creditScore"
                                    type="number"
                                    placeholder="300 - 900"
                                    value={formData.creditScore}
                                    onChange={handleChange}
                                    className={errors.creditScore ? "border-red-500 bg-red-50/50" : ""}
                                />
                                {errors.creditScore && <p className="text-xs text-red-500">{errors.creditScore}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-4 pb-12">
                        <Button size="lg" type="submit" disabled={saving} >
                            {saving ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
                                </>
                            ) : (
                                <>
                                    <CheckCircle2 className="mr-2 h-5 w-5" /> Save Profile
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </main>
            <Footer />
        </div>
    );
}
