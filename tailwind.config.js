/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fundo: '#0a0a0f',
        'fundo-card': '#12121a',
        'fundo-elevado': '#1a1a24',
        borda: '#2a2a3a',
        'borda-hover': '#3a3a4a',
        'texto-primario': '#f5f5f7',
        'texto-secundario': '#a1a1aa',
        'texto-terciario': '#71717a',
        primaria: '#6366f1',
        'primaria-hover': '#818cf8',
        'primaria-suave': 'rgba(99, 102, 241, 0.12)',
        sucesso: '#22c55e',
        'sucesso-suave': 'rgba(34, 197, 94, 0.12)',
        alerta: '#f59e0b',
        'alerta-suave': 'rgba(245, 158, 11, 0.12)',
        erro: '#ef4444',
        'erro-suave': 'rgba(239, 68, 68, 0.12)',
        info: '#3b82f6',
        'info-suave': 'rgba(59, 130, 246, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'sm': '0.375rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
      },
      animation: {
        'aparecer': 'aparecer 0.3s ease-out forwards',
        'pulsar': 'pulsar 2s ease-in-out infinite',
        'deslizar': 'deslizar-entrada 0.3s ease-out forwards',
      },
      keyframes: {
        aparecer: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulsar: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'deslizar-entrada': {
          from: { opacity: '0', transform: 'translateX(-10px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
