/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#06b6d4', // cyan
                border: '#333333', // dark gray border
                dark: {
                    bg: '#0a0a0a',
                    card: '#111111',
                    hover: '#1a1a1a',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
