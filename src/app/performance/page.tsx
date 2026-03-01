import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { TopLocationsChart } from "@/components/features/charts/TopLocationsChart";
import { TopPaymentsChart } from "@/components/features/charts/TopPaymentsChart";

export default function PerformancePage() {
    return (
        <DashboardLayout>
            <div className="w-full flex flex-col gap-6 pb-12">
                <div className="flex flex-col mt-4">
                    <h1 className="text-2xl font-bold text-textPrimary tracking-tight">Performance Insights</h1>
                    <p className="text-sm text-textSecondary mt-1">Dive deeper into business performance across regions and payment methods.</p>
                </div>

                {/* Charts Matrix */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mt-4">
                    <TopLocationsChart />
                    <TopPaymentsChart />
                </section>
            </div>
        </DashboardLayout>
    );
}
