import React, { useState, useEffect } from 'react'
import { Toaster as Sonner, toast } from "sonner"
type ToasterProps = React.ComponentProps<typeof Sonner>
const Toaster = ({ ...props }: ToasterProps) => {
  const [sonnerTheme, setSonnerTheme] = useState<'light' | 'dark'>('light')
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDark = document.documentElement.classList.contains('dark');
    setSonnerTheme(isDark ? 'dark' : 'light');
  }, [])
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const observer = new MutationObserver(() => {
        const isDark = document.documentElement.classList.contains('dark');
        setSonnerTheme(isDark ? 'dark' : 'light');
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      return () => observer.disconnect();
    } catch (e) {
      console.error('Sonner theme observer failed', e);
    }
  }, [])
  return (
    <Sonner
      theme={sonnerTheme as any}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  )
}
export { Toaster, toast }