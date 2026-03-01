import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { KPIGrid } from "@/components/features/dashboard/KPIGrid";
import { ActivityBarChart } from "@/components/features/charts/ActivityBarChart";
import { RevenueAreaChart } from "@/components/features/charts/RevenueAreaChart";
import { AssetsDoughnutChart } from "@/components/features/charts/AssetsDoughnutChart";
import { ActivityTable } from "@/components/features/dashboard/ActivityTable";

export default function Page() {
    return (
        <DashboardLayout>
            <div className="w-full flex flex-col gap-6 pb-12">

                {/* Row 1: KPI Grid */}
                <section>
                    <KPIGrid />
                </section>

                {/* Row 2: Charts Matrix */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
                    {/* Bar Chart - spans 5 cols */}
                    <div className="lg:col-span-5">
                        <ActivityBarChart />
                    </div>

                    {/* Area Chart - spans 4 cols */}
                    <div className="lg:col-span-4">
                        <RevenueAreaChart />
                    </div>

                    {/* Doughnut Chart - spans 3 cols */}
                    <div className="lg:col-span-3">
                        <AssetsDoughnutChart />
                    </div>
                </section>

                {/* Row 3: Data Table */}
                <section>
                    <ActivityTable />
                </section>

            </div>
        </DashboardLayout>
    );
}
