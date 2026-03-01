"use client";

import { useMemo } from "react";
import { MoreHorizontal, ChevronDown, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useData } from "@/contexts/DataContext";

export function ActivityTable() {
    const { orders } = useData();

    // Get the latest 10 orders reversed (newest first if sorted by date asc originally)
    const recentOrders = useMemo(() => {
        // Assuming orders are sorted by date ascending in Context (from `order('order_date')`)
        // To show newest first, we will reverse and take 10 that have valid IDs
        return [...orders].reverse().slice(0, 10);
    }, [orders]);

    return (
        <Card className="flex flex-col gap-4 overflow-x-auto">
            <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-textPrimary">Recent Orders</h3>
                <button className="flex items-center gap-2 text-xs font-medium text-textSecondary bg-background border border-border px-3 py-1.5 rounded-full hover:text-textPrimary hover:bg-surface transition-colors">
                    <SlidersHorizontal size={12} /> Sort: Default <ChevronDown size={12} />
                </button>
            </div>

            <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                    <tr className="border-b border-border">
                        <th className="pb-3 text-xs font-semibold text-textSecondary">Customer Name</th>
                        <th className="pb-3 text-xs font-semibold text-textSecondary">Product / Category</th>
                        <th className="pb-3 text-xs font-semibold text-textSecondary">Order Date</th>
                        <th className="pb-3 text-xs font-semibold text-textSecondary">Amount</th>
                        <th className="pb-3 text-xs font-semibold text-textSecondary">Status</th>
                        <th className="pb-3 text-xs font-semibold text-textSecondary text-right px-4">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {recentOrders.map((order, idx) => (
                        <tr key={order.id || idx} className="border-b border-border/50 last:border-0 hover:bg-background/20 transition-colors group">
                            <td className="py-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-full bg-royalStart/20 flex items-center justify-center text-[10px] text-royalStart font-bold border border-royalStart/30">
                                        {order.customer_name ? order.customer_name.charAt(0).toUpperCase() : 'U'}
                                    </div>
                                    <span className="font-medium text-textPrimary text-[13px]">{order.customer_name || "Unknown"}</span>
                                </div>
                            </td>
                            <td className="py-3 text-[13px] text-textSecondary">
                                <div className="flex flex-col">
                                    <span className="text-textPrimary line-clamp-1">{order.product_name}</span>
                                    <span className="text-[11px]">{order.category}</span>
                                </div>
                            </td>
                            <td className="py-3 text-[13px] text-textSecondary">
                                {new Date(order.order_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </td>
                            <td className="py-3 text-[13px] font-medium text-textPrimary">
                                ₹{order.total_amount_inr?.toLocaleString('en-IN')}
                            </td>
                            <td className="py-3">
                                <Badge status={order.order_status === "Delivered" ? "success" : order.order_status === "Cancelled" ? "warning" : "default"}>
                                    {order.order_status}
                                </Badge>
                            </td>
                            <td className="py-3 text-right px-4">
                                <div className="flex items-center justify-end gap-2 text-textSecondary group-hover:text-textPrimary transition-colors">
                                    <button aria-label="More Actions" className="p-1"><MoreHorizontal size={16} /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {recentOrders.length === 0 && (
                        <tr>
                            <td colSpan={6} className="py-6 text-center text-sm text-textSecondary">
                                No recent orders found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </Card>
    );
}
