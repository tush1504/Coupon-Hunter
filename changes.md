Here are all four light-theme files. They're saved in \`light-theme-files/\` in your session directory, and the full contents are below.All four are still there from before. Here's each one in full:

\---

\#\#\# 1\. \`src/app/globals.css\`

\`\`\`css  
@tailwind base;  
@tailwind components;  
@tailwind utilities;

:root {  
  /\* ── Backgrounds ─────────────────────────────────────────── \*/  
  \--bg-base:        \#FFF8F4;               /\* warm off-white — hint of orange \*/  
  \--bg-surface:     \#FFFFFF;  
  \--bg-glass:       rgba(255, 255, 255, 0.75);  
  \--bg-glass-hover: rgba(255, 255, 255, 0.95);

  /\* ── Brand ───────────────────────────────────────────────── \*/  
  \--orange:         \#F97316;  
  \--orange-muted:   rgba(249, 115, 22, 0.10);  
  \--purple:         \#7C3AED;  
  \--purple-muted:   rgba(124, 58, 237, 0.10);  
  \--cyan:           \#0891B2;  
  \--cyan-muted:     rgba(8, 145, 178, 0.10);

  /\* ── Semantic ────────────────────────────────────────────── \*/  
  \--savings:        \#059669;               /\* emerald-600 — better contrast on white \*/  
  \--savings-muted:  rgba(5, 150, 105, 0.10);  
  \--warning:        \#D97706;  
  \--danger:         \#DC2626;

  /\* ── Gradients ───────────────────────────────────────────── \*/  
  \--grad-brand:     linear-gradient(135deg, \#F97316 0%, \#7C3AED 100%);  
  \--grad-savings:   linear-gradient(135deg, \#059669 0%, \#0891B2 100%);  
  \--grad-surface:   linear-gradient(180deg, \#FFFFFF 0%, \#FFF8F4 100%);

  /\* ── Typography ──────────────────────────────────────────── \*/  
  \--text-primary:   \#111827;  
  \--text-secondary: \#4B5563;  
  \--text-muted:     \#9CA3AF;

  /\* ── Borders ─────────────────────────────────────────────── \*/  
  \--border:         rgba(0, 0, 0, 0.08);  
  \--border-active:  rgba(0, 0, 0, 0.18);

  /\* ── Effects ─────────────────────────────────────────────── \*/  
  \--blur-glass:     blur(12px);  
  \--blur-heavy:     blur(32px);

  /\* ── Radii ───────────────────────────────────────────────── \*/  
  \--radius-sm:      0.5rem;  
  \--radius-md:      0.75rem;  
  \--radius-lg:      1rem;  
  \--radius-xl:      1.5rem;  
  \--radius-full:    9999px;

  /\* ── Shadows (real shadows look great on light) ─────────── \*/  
  \--shadow-card:     0 2px 16px rgba(0, 0, 0, 0.07);  
  \--glow-orange:     0 0 20px rgba(249, 115, 22, 0.20);  
  \--glow-purple:     0 0 20px rgba(124, 58, 237, 0.20);  
  \--glow-savings:    0 0 20px rgba(5, 150, 105, 0.20);  
  \--glow-card-hover: 0 8px 32px rgba(249, 115, 22, 0.12),  
                     0 0 0 1px rgba(249, 115, 22, 0.15);

  /\* ── Easing ──────────────────────────────────────────────── \*/  
  \--ease-spring:    cubic-bezier(0.34, 1.56, 0.64, 1);  
  \--ease-smooth:    cubic-bezier(0.4, 0, 0.2, 1);  
  \--ease-out:       cubic-bezier(0, 0, 0.2, 1);

  \--duration-fast:  150ms;  
  \--duration-base:  250ms;  
  \--duration-slow:  400ms;  
}

html, body {  
  background-color: var(--bg-base);  
  color: var(--text-primary);  
  font-family: var(--font-geist-sans), sans-serif;  
  background-image: url('/noise.svg');  
  background-repeat: repeat;  
  min-height: 100vh;  
}

/\* ── Glass card (light version: white frosted panel) ──────────── \*/  
.glass {  
  background: var(--bg-glass);  
  backdrop-filter: var(--blur-glass);  
  \-webkit-backdrop-filter: var(--blur-glass);  
  border: 1px solid var(--border);  
  border-radius: var(--radius-lg);  
  box-shadow: var(--shadow-card);  
  transition: background 200ms ease, border-color 200ms ease, box-shadow 200ms ease;  
}  
.glass:hover {  
  background: var(--bg-glass-hover);  
  border-color: var(--border-active);  
  box-shadow: 0 6px 28px rgba(0, 0, 0, 0.10);  
}

/\* ── Gradient text ────────────────────────────────────────────── \*/  
.text-gradient {  
  background: var(--grad-brand);  
  \-webkit-background-clip: text;  
  \-webkit-text-fill-color: transparent;  
  background-clip: text;  
}

.text-savings { color: var(--savings); }

/\* ── Shimmer skeleton (light version) ────────────────────────── \*/  
@keyframes shimmer {  
  0%   { background-position: \-200% 0; }  
  100% { background-position:  200% 0; }  
}  
.shimmer {  
  background: linear-gradient(  
    90deg,  
    \#F3F4F6 25%,  
    \#E5E7EB 50%,  
    \#F3F4F6 75%  
  );  
  background-size: 200% 100%;  
  animation: shimmer 1.5s infinite;  
}

.scrollbar-hide::-webkit-scrollbar { display: none; }  
.scrollbar-hide { \-ms-overflow-style: none; scrollbar-width: none; }  
\`\`\`

\---

\#\#\# 2\. \`tailwind.config.js\` (project root)

\`\`\`js  
/\*\* @type {import('tailwindcss').Config} \*/  
module.exports \= {  
  darkMode: \['class'\],  
  content: \[  
    './src/pages/\*\*/\*.{js,jsx,mdx}',  
    './src/components/\*\*/\*.{js,jsx,mdx}',  
    './src/app/\*\*/\*.{js,jsx,mdx}',  
  \],  
  theme: {  
    extend: {  
      colors: {  
        orange:  '\#F97316',  
        purple:  '\#7C3AED',  
        cyan:    '\#0891B2',  
        savings: '\#059669',  
        surface: '\#FFFFFF',  
        base:    '\#FFF8F4',  
      },  
      fontFamily: {  
        sans: \['var(--font-geist-sans)', 'sans-serif'\],  
        mono: \['var(--font-geist-mono)', 'monospace'\],  
      },  
      animation: {  
        shimmer:      'shimmer 1.5s infinite',  
        'fade-up':    'fade-up 0.4s ease-out forwards',  
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',  
      },  
      keyframes: {  
        shimmer: {  
          '0%':   { backgroundPosition: '-200% 0' },  
          '100%': { backgroundPosition:  '200% 0' },  
        },  
        'fade-up': {  
          from: { opacity: '0', transform: 'translateY(16px)' },  
          to:   { opacity: '1', transform: 'translateY(0)' },  
        },  
        'glow-pulse': {  
          '0%, 100%': { boxShadow: '0 0 12px rgba(249,115,22,0.15)' },  
          '50%':      { boxShadow: '0 0 28px rgba(249,115,22,0.35)' },  
        },  
      },  
    },  
  },  
  plugins: \[\],  
};  
\`\`\`

\---

\#\#\# 3\. \`src/app/layout.jsx\`

\`\`\`jsx  
import { GeistSans } from 'geist/font/sans';  
import { GeistMono } from 'geist/font/mono';  
import './globals.css';  
import { Providers } from '@/components/layout/Providers';  
import { Navbar } from '@/components/layout/Navbar';

export const metadata \= {  
  title: 'Swiggy Coupon Hunt — Cheapest meals near you',  
  description: 'Find the cheapest Swiggy deal near you with real personalised coupons.',  
  openGraph: { title: 'Swiggy Coupon Hunt', images: \['/og-image.png'\] },  
};

export default function RootLayout({ children }) {  
  return (  
    \<html lang="en" suppressHydrationWarning\>  
      \<body className={\`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased\`}\>  
        \<Providers\>  
          \<Navbar /\>  
          {children}  
        \</Providers\>  
      \</body\>  
    \</html\>  
  );  
}  
\`\`\`

\---

\#\#\# 4\. \`src/components/layout/Providers.jsx\`

\`\`\`jsx  
'use client';  
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';  
import { ThemeProvider } from 'next-themes';  
import { Toaster } from 'react-hot-toast';  
import { useState } from 'react';

export function Providers({ children }) {  
  const \[queryClient\] \= useState(() \=\> new QueryClient({  
    defaultOptions: {  
      queries: { staleTime: 5 \* 60 \* 1000, retry: 2, refetchOnWindowFocus: false },  
    },  
  }));  
  return (  
    \<QueryClientProvider client={queryClient}\>  
      \<ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light"\>  
        {children}  
        \<Toaster  
          position="bottom-center"  
          toastOptions={{  
            style: {  
              background: '\#FFFFFF',  
              color: '\#111827',  
              border: '1px solid rgba(0,0,0,0.08)',  
              borderRadius: '0.75rem',  
              boxShadow: '0 4px 16px rgba(0,0,0,0.10)',  
            },  
          }}  
        /\>  
      \</ThemeProvider\>  
    \</QueryClientProvider\>  
  );  
}  
\`\`\`

\---

\*\*Where they go:\*\*

| File | Path in \`deal-finder/\` |  
|------|------------------------|  
| \`globals.css\` | \`src/app/globals.css\` |  
| \`tailwind.config.js\` | \`tailwind.config.js\` (root) |  
| \`layout.jsx\` | \`src/app/layout.jsx\` |  
| \`Providers.jsx\` | \`src/components/layout/Providers.jsx\` |

All four are replacements. Everything else uses \`var(--\*)\` variables, so the rest of the app picks up the new palette automatically.

One thing to watch: a few components hardcode white text (e.g. the blurred "Login to unlock" overlays and \`text-white\` on gradient buttons). On gradient backgrounds that's still correct, but if you spot any white-on-light text after switching, let me know and I'll hunt them down.  
