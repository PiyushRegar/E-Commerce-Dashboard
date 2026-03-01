"use client";

import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { Card } from "@/components/ui/Card";
import { useData } from "@/contexts/DataContext";

export function TopPaymentsChart() {
    const { orders } = useData();

    const data = useMemo(() => {
        if (!orders.length) return [];

        const paymentMap = new Map();

        orders.forEach(order => {
            if (order.order_status === 'Cancelled' || !order.payment_method) return;
            // Count of orders for payment methods as transaction volume implies frequency
            if (!paymentMap.has(order.payment_method)) {
                paymentMap.set(order.payment_method, { name: order.payment_method, Count: 0 });
            }
            paymentMap.get(order.payment_method).Count += 1;
        });

        // Top payment methods by count
        return Array.from(paymentMap.values())
            .sort((a, b) => b.Count - a.Count)
            .slice(0, 5);
    }, [orders]);

    return (
        <Card className="flex flex-col h-[380px]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-textPrimary">Top Payment Methods</h3>
            </div>
            <div className="flex-1 w-full h-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={data} margin={{ top: 0, right: 30, left: 30, bottom: 0 }} barSize={16}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: "var(--color-text-secondary)" }} dx={-10} />
                        <Tooltip cursor={{ fill: "var(--color-surface)" }} contentStyle={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)", borderRadius: "8px", color: "var(--color-text-primary)" }} itemStyle={{ fontSize: 13, color: "var(--color-text-primary)" }} formatter={(value: number) => [`${value} Uses`, "Transactions"]} />
                        <Bar dataKey="Count" radius={[0, 6, 6, 0]} animationDuration={1500} isAnimationActive={true}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill="var(--color-accent-orange)" />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
