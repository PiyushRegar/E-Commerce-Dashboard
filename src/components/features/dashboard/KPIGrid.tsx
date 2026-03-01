"use client";

import { ArrowUp, ArrowDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useData } from "@/contexts/DataContext";

export function KPIGrid() {
    const { orders, allOrders, loading, startDate, endDate } = useData();

    if (loading) {
        return <div className="text-textSecondary text-sm p-4">Loading stats...</div>;
    }

    // Filter out cancelled orders for revenue logic
    const activeOrders = orders.filter(o => o.order_status !== 'Cancelled');

    // Revenue
    const totalRevenue = activeOrders.reduce((acc, curr) => acc + (curr.total_amount_inr || 0), 0);
    // Number of Orders
    const totalOrders = activeOrders.length;
    // Average Order Value
    const aov = totalOrders > 0 ? (totalRevenue / totalOrders) : 0;
    // Repeat Customers
    const repeatCount = activeOrders.filter(o => o.is_repeat_customer).length;
    const repeatPercentage = totalOrders > 0 ? Math.round((repeatCount / totalOrders) * 100) : 0;

    // --- Trend Calculation (Previous Period) ---
    let prevRevenue = 0;
    let prevOrders = 0;
    let prevAov = 0;
    let prevRepeatCount = 0;

    // Default to a generic label if no dates are selected
    let trendLabel = "All time data";
    let showTrend = false;

    if (startDate && endDate) {
        showTrend = true;

        // Turn YYYY-MM-DD back into local times to construct the previous window
        const sTime = new Date(`${startDate}T00:00:00`).getTime();
        const eTime = new Date(`${endDate}T23:59:59.999`).getTime();
        const duration = eTime - sTime;

        // Previous period exactly identical length, immediately prior
        const prevEnd = sTime - 1;
        const prevStart = sTime - duration - 1;

        const prevActiveOrders = allOrders.filter(o => {
            if (o.order_status === 'Cancelled') return false;
            if (!o.order_date) return false;

            const t = new Date(o.order_date).getTime();
            return t >= prevStart && t <= prevEnd;
        });

        prevRevenue = prevActiveOrders.reduce((acc, curr) => acc + (curr.total_amount_inr || 0), 0);
        prevOrders = prevActiveOrders.length;
        prevAov = prevOrders > 0 ? (prevRevenue / prevOrders) : 0;
        prevRepeatCount = prevActiveOrders.filter(o => o.is_repeat_customer).length;
    }

    // Helper to calculate % change
    const calcPerc = (current: number, previous: number) => {
        if (!showTrend) return { trend: "up", value: trendLabel };
        if (previous === 0) return { trend: "up", value: current > 0 ? "+100% vs prev" : "No change" };

        const change = ((current - previous) / previous) * 100;
        const sign = change > 0 ? "+" : "";
        return {
            trend: change >= 0 ? "up" : "down",
            value: `${sign}${change.toFixed(1)}% vs prev`
        };
    };

    const revTrend = calcPerc(totalRevenue, prevRevenue);
    const ordTrend = calcPerc(totalOrders, prevOrders);
    const aovTrend = calcPerc(aov, prevAov);

    // Repeat customers difference (absolute percentage point change)
    const getRepTrend = () => {
        if (!showTrend) return { trend: "up", value: trendLabel };
        const prevRepPerc = prevOrders > 0 ? Math.round((prevRepeatCount / prevOrders) * 100) : 0;
        const diff = repeatPercentage - prevRepPerc;
        const sign = diff > 0 ? "+" : "";
        return {
            trend: diff >= 0 ? "up" : "down",
            value: `${sign}${diff}% vs prev`
        };
    };
    const repTrend = getRepTrend();

    // Formatting currency
    const formatINR = (val: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);
    };

    const kpis = [
        {
            title: "Total Revenue",
            value: formatINR(totalRevenue),
            suffix: "",
            trend: revTrend.trend,
            trendValue: revTrend.value,
        },
        {
            title: "Total Orders",
            value: totalOrders.toString(),
            subInfo: "Active Orders",
            trend: ordTrend.trend,
            trendValue: ordTrend.value,
        },
        {
            title: "Average Order Value",
            value: formatINR(aov),
            trend: aovTrend.trend,
            trendValue: aovTrend.value,
        },
        {
            title: "Repeat Customers",
            value: `${repeatPercentage}%`,
            subInfo: `${repeatCount} total`,
            trend: repTrend.trend,
            trendValue: repTrend.value,
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {kpis.map((kpi, idx) => (
                <Card key={idx} className="flex flex-col justify-between min-h-[140px]">
                    <h3 className="text-[13px] font-semibold text-textPrimary tracking-wide">{kpi.title}</h3>

                    <div className="flex flex-col mt-2">
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold tracking-tight text-textPrimary">{kpi.value}</span>
                            {kpi.suffix && <span className="text-sm font-medium text-textSecondary">{kpi.suffix}</span>}
                            {kpi.subInfo && <span className="text-xs font-medium text-textSecondary border-l border-border pl-2 border-l-2">{kpi.subInfo}</span>}
                        </div>
                    </div>

                    <div className="flex items-center mt-3">
                        <div className="flex items-center gap-1.5 text-xs font-medium">
                            {kpi.trend === "up" ? (
                                <>
                                    <ArrowUp size={12} className="text-trendUp" />
                                    <span className="text-trendUp">{kpi.trendValue}</span>
                                </>
                            ) : (
                                <>
                                    <ArrowDown size={12} className="text-trendDown" />
                                    <span className="text-trendDown">{kpi.trendValue}</span>
                                </>
                            )}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
}
