import React from "react";

export function Badge({ children, status }: { children: React.ReactNode; status: "success" | "warning" | "default" }) {
    const styles = {
        success: "text-trendUp border-trendUp/30",
        warning: "text-accentOrange border-accentOrange/30",
        default: "text-textSecondary border-border",
    };
    return (
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border bg-transparent ${styles[status]}`}>
            {children}
        </span>
    );
}
