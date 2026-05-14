import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, AlertTriangle, CheckCircle2, Cloud, RefreshCw, Clock, Globe, Zap, Database, Server, Shield, Network } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { api } from '@/lib/api-client';
import type { StatusSummary, CloudService, CloudProvider, ServiceCategory } from '@shared/types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid, Legend } from 'recharts';
import { StatusBadge } from '@/components/StatusBadge';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
const CATEGORY_MAP: Record<ServiceCategory, { icon: any; color: string }> = {
  Compute: { icon: Server, color: '#3b82f6' },
  Storage: { icon: Database, color: '#f59e0b' },
  Database: { icon: Database, color: '#8b5cf6' },
  Networking: { icon: Network, color: '#10b981' },
  Security: { icon: Shield, color: '#f43f5e' },
};
export function DashboardPage() {
  const { data: summary, isLoading: isSumLoading, refetch: refSummary } = useQuery<StatusSummary[]>({
    queryKey: ['status-summary'],
    queryFn: () => api<StatusSummary[]>('/api/status/summary'),
  });
  const { data: services, isLoading: isServLoading, refetch: refServices } = useQuery<CloudService[]>({
    queryKey: ['all-services'],
    queryFn: () => api<CloudService[]>('/api/status/services'),
  });
  const handleRefresh = () => { refSummary(); refServices(); };
  if (isSumLoading || isServLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <RefreshCw className="h-10 w-10 animate-spin text-primary/40" />
      </div>
    );
  }
  const incidents = services?.filter(s => s.status !== 'operational') || [];
  const categories: ServiceCategory[] = ['Compute', 'Database', 'Storage', 'Networking', 'Security'];
  const categoryHealth = categories.map(cat => {
    const subset = services?.filter(s => s.category === cat) || [];
    const healthy = subset.filter(s => s.status === 'operational').length;
    const score = subset.length > 0 ? (healthy / subset.length) * 100 : 100;
    return { name: cat, score, total: subset.length, healthy, degraded: subset.filter(s => s.status === 'degraded').length, outage: subset.filter(s => s.status === 'outage').length, services: subset };
  });
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border/50 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs">
            <Globe className="h-3 w-3" /> Unified Regional Operations
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl">Cirsa Cloud <span className="text-muted-foreground/40">NOC</span></h1>
          <p className="text-muted-foreground text-lg max-w-2xl">Monitoring Azure (WE), AWS (IE), and OCI (AMS).</p>
        </div>
        <Button onClick={handleRefresh} size="lg" className="rounded-full shadow-lg hover:scale-105 transition-transform bg-primary text-primary-foreground font-bold">
          <RefreshCw className="h-4 w-4 mr-2" /> Sync Global Nodes
        </Button>
      </div>
      {/* Category-First Health Grid */}
      <div className="space-y-6">
        <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" /> Service Category Health
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryHealth.map((cat) => {
            const Config = CATEGORY_MAP[cat.name as ServiceCategory];
            return (
              <Card key={cat.name} className="bg-card/40 border-border/50 shadow-soft hover:shadow-glow-lg transition-all duration-300">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Config.icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg font-black">{cat.name}</CardTitle>
                    </div>
                    <span className={cn(
                      "text-sm font-black font-mono px-2 py-0.5 rounded-full",
                      cat.score === 100 ? "text-emerald-500 bg-emerald-500/10" : cat.score > 70 ? "text-amber-500 bg-amber-500/10" : "text-rose-500 bg-rose-500/10"
                    )}>
                      {Math.round(cat.score)}%
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: `${(cat.healthy / cat.total) * 100}%` }} />
                    <div className="bg-amber-500 h-full" style={{ width: `${(cat.degraded / cat.total) * 100}%` }} />
                    <div className="bg-rose-500 h-full" style={{ width: `${(cat.outage / cat.total) * 100}%` }} />
                  </div>
                  <div className="space-y-2">
                    {cat.services.map(s => (
                      <div key={s.id} className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-muted-foreground truncate max-w-[140px]">{s.name}</span>
                        <StatusBadge status={s.status} className="scale-75 origin-right" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      {/* Cross-Regional Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-black uppercase tracking-tight">Regional Performance Metrics</h2>
          <Card className="bg-card/40 border-none shadow-xl p-6">
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryHealth} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} fontVariant="bold" />
                  <YAxis domain={[0, 100]} axisLine={false} tickLine={false} fontSize={10} />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Bar dataKey="score" name="Aggregated Uptime" radius={[8, 8, 0, 0]} barSize={50}>
                    {categoryHealth.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CATEGORY_MAP[entry.name as ServiceCategory].color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <h2 className="text-xl font-black uppercase tracking-tight">Active Degradation Logs</h2>
          <Card className="bg-card/40 border-none shadow-xl overflow-hidden h-[430px] flex flex-col">
            <CardContent className="p-0 overflow-y-auto">
              {incidents.length > 0 ? (
                <div className="divide-y divide-border/30">
                  {incidents.map(inc => (
                    <div key={inc.id} className="p-4 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{inc.provider} • {inc.regionDisplay}</span>
                        <StatusBadge status={inc.status} />
                      </div>
                      <h4 className="font-bold text-sm">{inc.name}</h4>
                      <p className="text-[11px] text-rose-500 font-bold mt-1.5 leading-relaxed">
                        {inc.message || "Root cause analysis in progress..."}
                      </p>
                      <div className="mt-3 flex items-center gap-1 text-[9px] text-muted-foreground/60 font-mono">
                        <Clock className="h-3 w-3" /> {format(new Date(inc.lastUpdated), 'HH:mm:ss')}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center text-muted-foreground">
                  <CheckCircle2 className="h-10 w-10 text-emerald-500/40 mb-4" />
                  <p className="text-sm font-bold">Systems Nominal</p>
                  <p className="text-xs">No active disruptions detected</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}