/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                engineering: {
                    50: '#f4f7fa',
                    100: '#e8eef4',
                    200: '#d1dee9',
                    300: '#adc4d8',
                    400: '#81a3c2',
                    500: '#5f84a8',
                    600: '#4a6a8d',
                    700: '#3c5673',
                    800: '#34495e', // Charcoal/Steel
                    900: '#2c3e50',
                    950: '#1a252f',
                },
                blueprint: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9', // Blueprint Blue
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                },
                accent: {
                    orange: '#f39c12', // Safety/Construction highlight
                    cyan: '#00d2ff', // Technical highlight
                }
            },
            fontFamily: {
                sans: ['"Inter"', 'system-ui', 'sans-serif'],
                display: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
                mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
            },
            backgroundImage: {
                'drafting-grid': "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
                'blueprint-grid': "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
            },
            boxShadow: {
                'technical': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
            }
        },
    },
    plugins: [],
}
