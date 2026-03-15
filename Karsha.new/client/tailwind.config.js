/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                prime: '#2E7D32', // Green for agriculture
                secondary: '#81C784',
                accent: '#FFEB3B', // Yellow for sun/crops
                dark: '#1B5E20'
            },
            textColor: {
                // Override emerald text colors to black/white for maximum contrast
                'emerald-50': '#000000',
                'emerald-100': '#000000',
                'emerald-200': '#000000',
                'emerald-300': '#000000',
                'emerald-400': '#000000',
                'emerald-500': '#000000',
                'emerald-600': '#000000',
                'emerald-700': '#000000',
                'emerald-800': '#000000',
                'emerald-900': '#000000',
            }
        },
    },
    plugins: [],
}
