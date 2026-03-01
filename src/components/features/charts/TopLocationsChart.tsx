"use client";

import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { Card } from "@/components/ui/Card";
import { useData } from "@/contexts/DataContext";

export function TopLocationsChart() {
    const { orders } = useData();

    const data = useMemo(() => {
        if (!orders.length) return [];

        const locationMap = new Map();

        orders.forEach(order => {
            if (order.order_status === 'Cancelled' || !order.city) return;
            // Let's use Revenue as it means more for performance
            if (!locationMap.has(order.city)) {
                locationMap.set(order.city, { name: order.city, Revenue: 0 });
            }
            locationMap.get(order.city).Revenue += order.total_amount_inr || 0;
        });

        // Top 5 locations by Revenue
        return Array.from(locationMap.values())
            .sort((a, b) => b.Revenue - a.Revenue)
            .slice(0, 5);
    }, [orders]);

    return (
        <Card className="flex flex-col h-[380px]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-textPrimary">Top Locations by Revenue</h3>
            </div>
            <div className="flex-1 w-full h-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={data} margin={{ top: 0, right: 30, left: 30, bottom: 0 }} barSize={16}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: "var(--color-text-secondary)" }} dx={-10} />
                        <Tooltip cursor={{ fill: "var(--color-surface)" }} contentStyle={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)", borderRadius: "8px", color: "var(--color-text-primary)" }} itemStyle={{ fontSize: 13, color: "var(--color-text-primary)" }} formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                        <Bar dataKey="Revenue" radius={[0, 6, 6, 0]} animationDuration={1500} isAnimationActive={true}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill="var(--color-royal-end)" />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
