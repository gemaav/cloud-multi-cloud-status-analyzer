import { useEffect, useMemo, useState } from 'react'
import { ShieldCheck, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
export function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4 overflow-hidden relative">
      <ThemeToggle />
      <div className="absolute inset-0 bg-gradient-mesh opacity-10 dark:opacity-20 pointer-events-none" />
      <div className="text-center space-y-8 relative z-10 animate-fade-in w-full max-w-4xl">
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-primary flex items-center justify-center shadow-glow floating">
            <ShieldCheck className="w-10 h-10 text-white" />
          </div>
        </div>
        <div className="space-y-4">
          <h1 className="text-5xl md:text-8xl font-display font-black text-balance leading-tight tracking-tighter">
            CirsaCloud <span className="text-gradient">Status</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-pretty font-medium">
            Professional multi-cloud monitoring and real-time incident response dashboard.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="btn-gradient px-8 h-14 text-lg font-bold hover:-translate-y-1 transition-all duration-300"
          >
            <Link to="/">
              Open Dashboard <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="px-8 h-14 text-lg font-semibold border-2 hover:bg-muted"
          >
            <Link to="/chat">Ask Assistant</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {[
            { label: 'Uptime', val: '99.9%' },
            { label: 'Providers', val: 'Multi' },
            { label: 'Latency', val: 'Low' },
            { label: 'Response', val: 'Live' }
          ].map((stat, i) => (
            <div key={i} className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-2xl p-4">
              <p className="text-2xl font-black text-foreground">{stat.val}</p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <footer className="absolute bottom-8 text-center text-muted-foreground/80 font-mono text-xs uppercase tracking-widest">
        <p>© 2025 CirsaCloud Infrastructure Management</p>
      </footer>
      <Toaster richColors closeButton />
    </div>
  )
}