import React from 'react';
import { ShieldCheck, ArrowRight, Activity, Zap, Cloud } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
export function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4 overflow-hidden relative">
      <ThemeToggle />
      <div className="absolute inset-0 bg-gradient-mesh opacity-5 dark:opacity-15 pointer-events-none" />
      <div className="text-center space-y-10 relative z-10 animate-fade-in w-full max-w-5xl">
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-3xl bg-gradient-primary flex items-center justify-center shadow-2xl floating">
            <Activity className="w-12 h-12 text-white" />
          </div>
        </div>
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-black uppercase tracking-widest">
            <Zap className="h-3 w-3" /> Version 1.2 Stable
          </div>
          <h1 className="text-6xl md:text-9xl font-display font-black text-balance leading-[0.85] tracking-tighter">
            Cirsa Cloud <span className="text-gradient">NOC</span>
          </h1>
          <p className="text-xl md:text-3xl text-muted-foreground max-w-3xl mx-auto text-pretty font-bold leading-tight">
            High-availability monitoring for AWS, Azure, and OCI cloud infrastructure.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="btn-gradient px-10 h-16 text-xl font-black rounded-full hover:-translate-y-1 transition-all shadow-xl"
          >
            <Link to="/dashboard">
              Access Terminal <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="px-10 h-16 text-xl font-bold rounded-full border-2 hover:bg-muted"
          >
            <Link to="/chat">NOC AI Assistant</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {[
            { label: 'Cloud Providers', val: 'AWS, AZURE, OCI', icon: Cloud },
            { label: 'NOC Regions', val: 'AMS & IRL', icon: Zap },
            { label: 'Update Latency', val: 'Real-time', icon: Activity },
            { label: 'Security Score', val: 'ISO Certified', icon: ShieldCheck }
          ].map((stat, i) => (
            <div key={i} className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-3xl p-6 text-left hover:border-primary/40 transition-colors group">
              <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-lg font-black text-foreground">{stat.val}</p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-black mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <footer className="absolute bottom-8 text-center text-muted-foreground/60 font-black text-[10px] uppercase tracking-[0.3em]">
        <p>© 2025 Cirsa Cloud Infrastructure • Internal Use Only</p>
      </footer>
      <Toaster richColors position="top-right" />
    </div>
  )
}