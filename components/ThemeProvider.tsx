'use client'

// Theme initialization now happens in a blocking inline script in
// app/layout.tsx (before first paint) and theme switching is handled by
// the useTheme hook. This provider is kept as a passthrough so existing
// imports and the component tree remain unchanged.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
