"use client";

import { useMemo } from "react";
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "@/components/ui/Card";
import { MoreHorizontal } from "lucide-react";
import { useData } from "@/contexts/DataContext";

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-accentPink text-white text-xs font-bold px-3 py-1.5 rounded-full relative shadow-[0_0_15px_rgba(236,72,153,0.5)]">
                ₹{payload[0].value.toLocaleString('en-IN')}
                <div className="absolute w-2 h-2 bg-accentPink rotate-45 -bottom-1 left-1/2 -translate-x-1/2" />
            </div>
        );
    }
    return null;
};

export function RevenueAreaChart() {
    const { orders } = useData();

    const data = useMemo(() => {
        if (!orders.length) return [];

        const dateMap = new Map();

        orders.forEach(order => {
            if (order.order_status === 'Cancelled') return;
            const dateStr = new Date(order.order_date).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' });
            if (!dateMap.has(dateStr)) {
                dateMap.set(dateStr, { name: dateStr, value: 0 });
            }
            dateMap.get(dateStr).value += order.total_amount_inr || 0;
        });

        // Convert map to array and optionally sort by date if not already sorted
        return Array.from(dateMap.values());
    }, [orders]);

    return (
        <Card className="flex flex-col h-[280px]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-textPrimary">Revenue Highlights</h3>
                <button className="text-textSecondary hover:text-textPrimary transition-colors" aria-label="More Options">
                    <MoreHorizontal size={16} />
                </button>
            </div>
            <div className="flex-1 w-full h-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 20, right: 0, left: 10, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-accent-pink)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--color-accent-pink)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-text-secondary)" }} dy={10} />
                        <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: "3 3", stroke: "var(--color-border)" }} />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="var(--color-accent-pink)"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorValue)"
                            activeDot={{ r: 6, fill: "var(--color-background)", stroke: "var(--color-accent-pink)", strokeWidth: 3 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
