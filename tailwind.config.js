/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#ff661a",
                "primary-dark": "#e65100",
                "secondary": "#0ab653",
                "background-light": "#f8f6f5",
                "background-dark": "#23160f",
                "text-main": "#181310",
                "text-muted": "#8d6d5e",
                "text-sub": "#8d6d5e",
                "surface-light": "#ffffff",
                "surface-dark": "#2f221c",
                "border-light": "#e7deda",
                "border-dark": "#4a3b32",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"],
                "heading": ["Outfit", "sans-serif"],
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem",
                "full": "9999px"
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/container-queries'),
    ],
}
