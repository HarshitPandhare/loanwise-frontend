import { AlertTriangle, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function DashboardBanner({ isComplete, missingFields }) {
    if (isComplete) return null;

    return (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6 flex items-start sm:items-center justify-between gap-4">
            <div className="flex gap-4">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-full h-fit">
                    <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                    <h3 className="font-semibold text-red-900 dark:text-red-200">
                        Your profile is incomplete
                    </h3>
                    <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                        Complete your financial profile to unlock loan recommendations.
                        {missingFields && missingFields.length > 0 && (
                            <span className="block mt-1 text-xs opacity-90">
                                Missing: {missingFields.join(", ")}
                            </span>
                        )}
                    </p>
                </div>
            </div>
            <Button asChild variant="outline" className="border-red-200 hover:bg-red-50 text-red-700 hover:text-red-800 whitespace-nowrap shrink-0">
                <Link to="/profile">
                    Complete Profile <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
            </Button>
        </div>
    );
}
