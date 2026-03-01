"use client";

import { useMemo } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Card } from "@/components/ui/Card";
import { MoreHorizontal } from "lucide-react";
import { useData } from "@/contexts/DataContext";

// Custom label for Recharts Pie to recreate the absolute styling
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }: any) => {
    const radius = outerRadius + 20; // Reduced from 25 to keep within bounds
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    return (
        <g>
            <circle cx={x} cy={y} r={16} fill="var(--color-background)" stroke="var(--color-border)" strokeWidth={1} />
            <text x={x} y={y} fill="var(--color-text-primary)" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="bold">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        </g>
    );
};

export function AssetsDoughnutChart() {
    const { orders } = useData();

    const { data, totalValue, totalCategories } = useMemo(() => {
        if (!orders.length) return { data: [], totalValue: 0, totalCategories: 0 };

        const categoryMap = new Map();
        let total = 0;

        orders.forEach(order => {
            if (order.order_status === 'Cancelled') return;
            const cat = order.category || 'Other';
            categoryMap.set(cat, (categoryMap.get(cat) || 0) + (order.total_amount_inr || 0));
            total += (order.total_amount_inr || 0);
        });

        // Get top 3 categories
        const sortedCats = Array.from(categoryMap.entries())
            .sort((a, b) => b[1] - a[1]);

        const top3 = sortedCats.slice(0, 3);
        const otherValue = sortedCats.slice(3).reduce((acc, curr) => acc + curr[1], 0);

        const colors = [
            "var(--color-royal-start)", // we'll use defs for the first one still
            "var(--color-accent-orange)",
            "var(--color-accent-pink)",
            "#6B7280" // For others if any
        ];

        const formattedData = top3.map((cat, idx) => ({
            name: cat[0],
            value: cat[1],
            color: colors[idx]
        }));

        if (otherValue > 0) {
            formattedData.push({
                name: "Others",
                value: otherValue,
                color: colors[3]
            });
        }

        return { data: formattedData, totalValue: total, totalCategories: categoryMap.size };
    }, [orders]);

    return (
        <Card className="flex flex-col h-[280px]">
            <div className="flex justify-between items-center">
                <h3 className="font-semibold text-textPrimary">Categories</h3>
                <button className="text-textSecondary hover:text-textPrimary transition-colors" aria-label="More Options">
                    <MoreHorizontal size={16} />
                </button>
            </div>

            <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center mt-2">
                {/* Inner text Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                    <span className="text-xl font-bold text-textPrimary tracking-tight">
                        ₹{(totalValue / 1000).toFixed(1)}k
                    </span>
                    <span className="text-sm font-medium text-textSecondary">{totalCategories} Cats</span>
                </div>

                {/* The Recharts Doughnut */}
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <defs>
                            <linearGradient id="purplePie" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="var(--color-royal-start)" />
                                <stop offset="100%" stopColor="var(--color-royal-end)" />
                            </linearGradient>
                        </defs>
                        <Pie
                            data={data.length > 0 ? data : [{ value: 1, color: '#e5e7eb' }]}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={65}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                            cornerRadius={10}
                            labelLine={false}
                            label={data.length > 0 ? renderCustomizedLabel : false}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? "url(#purplePie)" : entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
