"use client";

import { Search, SlidersHorizontal, Bell } from "lucide-react";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useEffect, useState } from "react";
import { useData } from "@/contexts/DataContext";

export function Header() {
    const [currentTime, setCurrentTime] = useState("");
    const { startDate, endDate, setStartDate, setEndDate } = useData();

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const timeString = new Intl.DateTimeFormat("en-IN", {
                timeZone: "Asia/Kolkata",
                day: "numeric",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true
            }).format(now);
            setCurrentTime(timeString);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header className="flex items-center justify-between w-full p-6 border-b border-border bg-background/80 backdrop-blur-sm z-10 sticky top-0">
            <div className="flex items-center gap-3">
                <span className="text-2xl" role="img" aria-label="waving hand">👋</span>
                <div className="flex flex-col min-w-[200px]">
                    <h2 className="font-semibold text-lg text-textPrimary leading-tight">Hello, Piyush</h2>
                    <span className="text-xs text-textSecondary font-medium">{currentTime || "Loading time..."}</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-4 hidden md:flex">
                    {/* Date Range Picker */}
                    <div className="flex items-center gap-2 bg-surface border border-border rounded-full p-1 pr-3">
                        <input
                            type="date"
                            className="bg-transparent border-none outline-none text-xs text-textPrimary px-2 py-1 focus:ring-0 w-[110px]"
                            value={startDate || ""}
                            onChange={(e) => setStartDate(e.target.value || null)}
                            title="Start Date"
                        />
                        <span className="text-textSecondary text-xs font-medium px-1">to</span>
                        <input
                            type="date"
                            className="bg-transparent border-none outline-none text-xs text-textPrimary px-2 py-1 focus:ring-0 w-[110px]"
                            value={endDate || ""}
                            onChange={(e) => setEndDate(e.target.value || null)}
                            title="End Date"
                        />
                        {(startDate || endDate) && (
                            <button onClick={() => { setStartDate(null); setEndDate(null); }} className="text-xs text-textSecondary hover:text-trendDown px-1" title="Clear Dates">
                                ✕
                            </button>
                        )}
                    </div>

                    {/* Search */}
                    <div className="relative hidden lg:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" size={16} />
                        <input
                            type="text"
                            placeholder="Search"
                            className="bg-transparent border border-border rounded-full py-2 pl-10 pr-4 text-sm text-textPrimary placeholder:text-textSecondary focus:outline-none focus:border-royalStart focus:ring-1 focus:ring-royalStart w-48 transition-all"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button className="p-2 rounded-full border border-border hover:bg-surface text-textSecondary hover:text-textPrimary transition-colors flex items-center justify-center">
                        <SlidersHorizontal size={18} />
                    </button>
                    <ThemeToggle />
                    <button className="p-2 rounded-full border border-border hover:bg-surface text-textSecondary hover:text-textPrimary transition-colors flex items-center justify-center">
                        <Bell size={18} />
                    </button>
                </div>
            </div>
        </header>
    );
}
