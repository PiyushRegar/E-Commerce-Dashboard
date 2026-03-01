import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--color-background)",
                surface: "var(--color-surface)",
                textPrimary: "var(--color-text-primary)",
                textSecondary: "var(--color-text-secondary)",
                border: "var(--color-border)",
                royalStart: "var(--color-royal-start)",
                royalEnd: "var(--color-royal-end)",
                accentOrange: "var(--color-accent-orange)",
                accentPink: "var(--color-accent-pink)",
                trendUp: "var(--color-trend-up)",
                trendUpBg: "var(--color-trend-up-bg)",
                trendDown: "var(--color-trend-down)",
                trendDownBg: "var(--color-trend-down-bg)",
            },
            backgroundImage: {
                'royal-gradient': 'linear-gradient(to right, var(--color-royal-start), var(--color-royal-end))',
            }
        },
    },
    plugins: [],
};
export default config;
