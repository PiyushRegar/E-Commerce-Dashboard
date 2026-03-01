"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutGrid,
    BarChart2,
    FileText,
    History,
    Radio,
    User,
    Inbox,
    HelpCircle,
    Settings,
    LogOut,
    Sparkles
} from "lucide-react";

export function Sidebar() {
    const pathname = usePathname();

    const mainLinks = [
        { name: "Overview", href: "/", icon: LayoutGrid },
        { name: "Performance", href: "/performance", icon: BarChart2 },
        { name: "Report builder", href: "#", icon: FileText },
        { name: "History", href: "#", icon: History },
        { name: "Live feed", href: "#", icon: Radio },
    ];

    const generalLinks = [
        { name: "Profile", href: "#", icon: User },
        { name: "Inbox", href: "#", icon: Inbox },
        { name: "Help", href: "#", icon: HelpCircle },
        { name: "Settings", href: "#", icon: Settings },
    ];

    return (
        <aside className="w-64 border-r border-border bg-background flex flex-col h-full overflow-y-auto hidden md:flex">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-royal-gradient flex items-center justify-center text-white">
                    <LayoutGrid size={18} fill="currentColor" />
                </div>
                <span className="font-bold text-lg text-textPrimary tracking-wide">DataPilot</span>
            </div>

            <div className="flex-1 px-4 flex flex-col gap-6">
                {/* Main Section */}
                <div>
                    <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3 px-2">Main</h3>
                    <ul className="space-y-1">
                        {mainLinks.map((link) => {
                            const active = pathname === link.href;
                            return (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${active
                                            ? "bg-royal-gradient text-white shadow-lg shadow-royalStart/20"
                                            : "text-textSecondary hover:text-textPrimary hover:bg-surface"
                                            }`}
                                    >
                                        <link.icon size={18} className={active ? "text-white" : "text-textSecondary"} />
                                        <span className="font-medium text-sm">{link.name}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* General Section */}
                <div>
                    <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3 px-2">General</h3>
                    <ul className="space-y-1">
                        {generalLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-textSecondary hover:text-textPrimary hover:bg-surface"
                                >
                                    <link.icon size={18} />
                                    <span className="font-medium text-sm">{link.name}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Footer Area */}
            <div className="p-4 flex flex-col gap-4">
                {/* Go Pro Card */}
                <div className="bg-royal-gradient p-[1px] rounded-2xl">
                    <div className="bg-surface/80 backdrop-blur-xl rounded-2xl p-4 flex flex-col gap-3 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-royal-gradient opacity-20 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                        <h4 className="font-bold text-lg text-textPrimary flex items-center justify-between">
                            Go Pro <span className="text-textSecondary cursor-pointer hover:text-textPrimary text-sm">✕</span>
                        </h4>
                        <p className="text-xs text-textSecondary leading-relaxed">
                            Use premium features to professionally monitor your business.
                        </p>
                        <button className="flex justify-center items-center gap-2 bg-surface hover:bg-border text-textPrimary transition-colors w-max px-4 py-2 mt-2 rounded-lg text-xs font-medium border border-border">
                            <Sparkles size={14} className="text-royalEnd" /> Try Now
                        </button>
                    </div>
                </div>

                {/* User Profile */}
                <div className="flex items-center justify-between gap-3 px-2 mt-2">
                    <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/profile.jpg" alt="Piyush" className="w-10 h-10 rounded-full object-cover border border-border" />
                        <div className="flex flex-col">
                            <span className="font-semibold text-sm text-textPrimary leading-tight">Piyush</span>
                            <span className="text-xs text-textSecondary">piyush@example.com</span>
                        </div>
                    </div>
                    <button className="text-trendDown hover:text-white transition-colors p-1" aria-label="Log Out">
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
