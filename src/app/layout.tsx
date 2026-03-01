import type { Metadata } from "next";
import { Inter } from "next/font/google"; // or whatever font needed
import "../styles/globals.css";
import { ThemeProvider } from "./providers";
import { DataProvider } from "@/contexts/DataContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Modern Purchase Dashboard",
    description: "Enterprise grade purchase data dashboard",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem={false}
                    disableTransitionOnChange
                >
                    <DataProvider>
                        {children}
                    </DataProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
