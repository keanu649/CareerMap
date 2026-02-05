/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0b14',
                surface: 'rgba(255, 255, 255, 0.05)',
                accent: {
                    DEFAULT: '#6366f1',
                    muted: '#8b5cf6',
                }
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
