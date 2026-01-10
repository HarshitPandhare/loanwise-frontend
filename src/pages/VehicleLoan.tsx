
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Car, Bike, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// --- Validation Schema ---
const formSchema = z.object({
    vehicleCategory: z.enum(["Two-Wheeler", "Four-Wheeler", "Commercial"], {
        required_error: "Please select a vehicle category",
    }),
    vehicleCondition: z.enum(["New", "Used"], {
        required_error: "Please select vehicle condition",
    }),
    vehiclePrice: z.coerce.number().min(20000, "Price must be at least ₹20,000"), // Lowered min for two-wheelers
    downpayment: z.coerce.number().min(0, "Downpayment cannot be negative"),
    age: z.coerce.number().min(18, "Must be at least 18").max(70, "Must be under 70"),
    income: z.coerce.number().min(10000, "Income must be at least ₹10,000"),
    existingEMIs: z.coerce.number().min(0, "Cannot be negative"),
    creditScore: z.coerce.number().min(300).max(900, "Enter valid credit score (300-900)"),
    preferredTenureYears: z.coerce.number().min(1).max(7, "Tenure must be between 1-7 years"),
});

export default function VehicleLoan() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            vehicleCategory: "Four-Wheeler",
            vehicleCondition: "New",
            vehiclePrice: 0,
            downpayment: 0,
            age: 25,
            income: 0,
            existingEMIs: 0,
            creditScore: 750,
            preferredTenureYears: 5,
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setLoading(true);
        try {
            const response = await fetch("http://localhost:8000/api/check-vehicle-eligibility", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    vehicleDetails: {
                        category: values.vehicleCategory,
                        condition: values.vehicleCondition,
                        price: values.vehiclePrice,
                    },
                    applicantDetails: {
                        age: values.age,
                        income: values.income,
                        existingEMIs: values.existingEMIs,
                        creditScore: values.creditScore,
                        downpayment: values.downpayment,
                    },
                    loanRequest: {
                        preferredTenureYears: values.preferredTenureYears,
                    },
                }),
            });
            const data = await response.json();
            // Navigate to result page with data
            navigate("/eligibility/vehicle/result", { state: data });

        } catch (error) {
            console.error("Error checking eligibility:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex flex-col bg-muted/20">
            <Header />
            <main className="flex-1 container mx-auto py-10 px-4 max-w-4xl">
                <div className="flex flex-col mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Vehicle Loan Eligibility
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Check your eligibility across vehicle categories instantly.
                    </p>
                </div>

                <Card className="border-t-4 border-t-blue-600 shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Car className="h-5 w-5 text-blue-600" />
                            Loan Details
                        </CardTitle>
                        <CardDescription>
                            Enter vehicle and applicant details to get a quote.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                                {/* Vehicle Category & Type */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="vehicleCategory"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Vehicle Category</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select type" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="Two-Wheeler">
                                                            <div className="flex items-center gap-2"><Bike className="h-4 w-4" /> Two-Wheeler</div>
                                                        </SelectItem>
                                                        <SelectItem value="Four-Wheeler">
                                                            <div className="flex items-center gap-2"><Car className="h-4 w-4" /> Four-Wheeler</div>
                                                        </SelectItem>
                                                        <SelectItem value="Commercial">
                                                            <div className="flex items-center gap-2"><Truck className="h-4 w-4" /> Commercial</div>
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="vehicleCondition"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Condition</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select condition" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="New">New Vehicle</SelectItem>
                                                        <SelectItem value="Used">Used Vehicle</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="preferredTenureYears"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Preferred Tenure (Years)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="hidden md:block"></div>
                                </div>


                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="vehiclePrice"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Vehicle Price (₹)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="downpayment"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Downpayment (₹)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="income"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Annual Income (₹)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="existingEMIs"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Monthly EMIs (₹)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="age"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Age</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="creditScore"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Credit Score</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg" disabled={loading}>
                                    {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                                    Check Eligibility
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </main>
            <Footer />
        </div>
    );
}
