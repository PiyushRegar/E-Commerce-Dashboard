"use client";

import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "@/components/ui/Card";
import { useData } from "@/contexts/DataContext";

export function ActivityBarChart() {
    const { orders } = useData();

    // Process orders into daily revenue (Earning) and perhaps units sold (count as Spent just to keep dual bars, or plot different things)
    // To stick to the "Activity" theme, let's plot "Revenue" and "Total Cost" (assuming 60% margin or similar for demonstration)
    const data = useMemo(() => {
        if (!orders.length) return [];

        // Group by day of week
        const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
        const dayMap = new Map();

        orders.forEach(order => {
            if (order.order_status === 'Cancelled') return;
            const d = new Date(order.order_date);
            const dayName = days[d.getDay()];

            if (!dayMap.has(dayName)) {
                dayMap.set(dayName, { name: dayName, Revenue: 0, Cost: 0 });
            }
            const curr = dayMap.get(dayName);
            curr.Revenue += order.total_amount_inr || 0;
            curr.Cost += (order.total_amount_inr || 0) * 0.4; // Estimating a cost metric
        });

        // Sort by the defined order above (using a preset array or just using the Map iteration)
        // Let's reorder them nicely starting from Monday
        const orderedDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
        return orderedDays.map(d => dayMap.get(d) || { name: d, Revenue: 0, Cost: 0 });
    }, [orders]);

    return (
        <Card className="flex flex-col h-[280px]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-textPrimary">Daily Highlights</h3>
                <div className="flex gap-4 text-xs font-medium">
                    <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-royalEnd block"></span><span className="text-textSecondary">Revenue</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-accentOrange block"></span><span className="text-textSecondary">Cost</span></div>
                </div>
            </div>
            <div className="flex-1 w-full h-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 0, right: 0, left: -10, bottom: 0 }} barGap={2} barSize={8}>
                        <defs>
                            <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--color-royal-end)" stopOpacity={1} />
                                <stop offset="100%" stopColor="var(--color-royal-start)" stopOpacity={1} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-text-secondary)" }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-text-secondary)" }} tickFormatter={(val) => `₹${(val / 1000).toFixed(1)}k`} />
                        <Tooltip cursor={{ fill: "var(--color-background)" }} contentStyle={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)", borderRadius: "8px", color: "var(--color-text-primary)" }} itemStyle={{ fontSize: 12, color: "var(--color-text-primary)" }} formatter={(value: number) => `₹${value.toFixed(0)}`} />
                        <Bar dataKey="Revenue" fill="url(#purpleGradient)" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Cost" fill="var(--color-accent-orange)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
