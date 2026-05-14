import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Activity, 
  CheckCircle2, 
  Globe, 
  RefreshCw, 
  Clock, 
  Server, 
  Database, 
  Shield, 
  Network, 
  LucideIcon, 
  Zap, 
  TrendingUp 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api-client';
import type { StatusSummary, CloudService, ServiceCategory } from '@shared/types';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell, 
  CartesianGrid,
  LineChart,
  Line
} from 'recharts';
import { StatusBadge } from '@/components/StatusBadge';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
const CATEGORY_MAP: Record<ServiceCategory, { icon: LucideIcon; color: string }> = {
  Compute: { icon: Server, color: '#3b82f6' },
  Storage: { icon: Database, color: '#f59e0b' },
  Database: { icon: Database, color: '#8b5cf6' },
  Networking: { icon: Network, color: '#10b981' },
  Security: { icon: Shield, color: '#f43f5e' },
};
const PROVIDER_COLORS: Record<string, string> = {
  aws: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
  azure: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
  oci: 'text-red-500 bg-red-500/10 border-red-500/20',
};
export function DashboardPage() {
  const { data: summary, isLoading: isSumLoading, isFetching: isSumFetching, refetch: refSummary } = useQuery<StatusSummary[]>({
    queryKey: ['status-summary'],
    queryFn: () => api<StatusSummary[]>('/api/status/summary'),
  });
  const { data: services, isLoading: isServLoading, isFetching: isServFetching, refetch: refServices } = useQuery<CloudService[]>({
    queryKey: ['all-services'],
    queryFn: () => api<CloudService[]>('/api/status/services'),
  });
  const isRefreshing = isSumFetching || isServFetching;
  const handleRefresh = () => {
    refSummary();
    refServices();
  };
  const categoryHealth = useMemo(() => {
    if (!services) return [];
    const categories: ServiceCategory[] = ['Compute', 'Database', 'Storage', 'Networking', 'Security'];
    return categories.map(cat => {
      const subset = services.filter(s => s.category === cat);
      const healthy = subset.filter(s => s.status === 'operational').length;
      const score = subset.length > 0 ? (healthy / subset.length) * 100 : 100;
      return {
        name: cat,
        score,
        total: subset.length,
        healthy,
        degraded: subset.filter(s => s.status === 'degraded').length,
        outage: subset.filter(s => s.status === 'outage').length,
        services: subset.slice(0, 3)
      };
    });
  }, [services]);
  const incidents = useMemo(() => {
    return services?.filter(s => s.status !== 'operational') || [];
  }, [services]);
  if (isSumLoading || isServLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <RefreshCw className="h-10 w-10 animate-spin text-primary/40" />
      </div>
    );
  }
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border/50 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs">
            <Zap className="h-3 w-3 fill-primary animate-pulse" /> Unified Monitoring Grid
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl flex items-center gap-4">
            Cirsa Cloud <span className="text-muted-foreground/40">NOC</span>
            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-mono ml-2">
              {services?.length || 0} TOTAL NODES
            </Badge>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">Regional integrity for WE (Azure), IE (AWS), and AMS (OCI).</p>
        </div>
        <Button 
          onClick={handleRefresh} 
          disabled={isRefreshing}
          size="lg" 
          className="rounded-full shadow-lg hover:scale-105 transition-transform bg-primary text-primary-foreground font-bold min-w-[180px]"
        >
          <RefreshCw className={cn("h-4 w-4 mr-2", isRefreshing && "animate-spin")} /> 
          {isRefreshing ? 'Synchronizing...' : 'Sync Grid State'}
        </Button>
      </div>
      {/* Regional Analytics Cards */}
      <div className="space-y-6">
        <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" /> Regional Core Health
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {summary?.map((reg) => (
            <Card key={`${reg.provider}-${reg.region}`} className="bg-card/40 border-border/50 shadow-soft hover:shadow-glow-lg transition-all duration-300 overflow-hidden relative group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Globe className="h-20 w-20" />
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={cn("font-black uppercase text-[10px]", PROVIDER_COLORS[reg.provider] || "")}>
                    {reg.provider}
                  </Badge>
                  <span className="text-[10px] font-mono text-muted-foreground">Uptime 24h: {reg.uptime24h}%</span>
                </div>
                <CardTitle className="text-2xl font-black tracking-tighter mt-1">{reg.regionDisplay}</CardTitle>
                <CardDescription className="font-mono text-[10px] uppercase">{reg.region}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div className="flex-1 h-12">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={reg.history}>
                        <Line 
                          type="monotone" 
                          dataKey="count" 
                          stroke={reg.outage > 0 ? '#f43f5e' : reg.degraded > 0 ? '#f59e0b' : '#10b981'} 
                          strokeWidth={2} 
                          dot={false} 
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex gap-1.5">
                      {reg.outage > 0 && <Badge className="bg-rose-500 h-2 w-2 p-0 rounded-full animate-pulse" />}
                      {reg.degraded > 0 && <Badge className="bg-amber-500 h-2 w-2 p-0 rounded-full animate-pulse" />}
                      {reg.operational === (reg.operational + reg.degraded + reg.outage) && <Badge className="bg-emerald-500 h-2 w-2 p-0 rounded-full" />}
                    </div>
                    <span className="text-[9px] font-black uppercase text-muted-foreground/60 tracking-widest">Live Pulse</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/30">
                  <div className="text-center">
                    <p className="text-[9px] font-black uppercase text-muted-foreground mb-1">Ops</p>
                    <p className="text-sm font-bold text-emerald-500">{reg.operational}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[9px] font-black uppercase text-muted-foreground mb-1">Deg</p>
                    <p className="text-sm font-bold text-amber-500">{reg.degraded}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[9px] font-black uppercase text-muted-foreground mb-1">Out</p>
                    <p className="text-sm font-bold text-rose-500">{reg.outage}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      {/* Sector Integrity */}
      <div className="space-y-6">
        <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" /> Sector Integrity Metrics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {categoryHealth.map((cat) => {
            const config = CATEGORY_MAP[cat.name as ServiceCategory] || { icon: Globe, color: '#94a3b8' };
            const Icon = config.icon;
            return (
              <Card key={cat.name} className="bg-card/40 border-border/50 shadow-soft hover:shadow-glow-lg transition-all duration-300">
                <CardHeader className="p-4 pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-primary opacity-70" />
                      <CardTitle className="text-sm font-black uppercase tracking-tighter">{cat.name}</CardTitle>
                    </div>
                    <span className={cn(
                      "text-[11px] font-black font-mono px-1.5 py-0.5 rounded",
                      cat.score === 100 ? "text-emerald-500 bg-emerald-500/10" : cat.score >= 90 ? "text-amber-500 bg-amber-500/10" : "text-rose-500 bg-rose-500/10"
                    )}>
                      {Math.round(cat.score)}%
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0 space-y-3">
                  <div className="flex h-1.5 w-full rounded-full bg-muted overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: `${(cat.healthy / cat.total) * 100}%` }} />
                    <div className="bg-amber-500 h-full" style={{ width: `${(cat.degraded / cat.total) * 100}%` }} />
                    <div className="bg-rose-500 h-full" style={{ width: `${(cat.outage / cat.total) * 100}%` }} />
                  </div>
                  <div className="space-y-1.5">
                    {cat.services.map(s => (
                      <div key={s.id} className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-muted-foreground/80 truncate max-w-[100px]">{s.name}</span>
                        <StatusBadge status={s.status} className="scale-[0.7] origin-right" showDot={false} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      {/* Main Charts & Incidents */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" /> Sector Variance
          </h2>
          <Card className="bg-card/40 border-none shadow-xl p-6">
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryHealth} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} fontWeight="bold" />
                  <YAxis domain={[0, 100]} axisLine={false} tickLine={false} fontSize={10} />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Bar dataKey="score" name="Node Health" radius={[6, 6, 0, 0]} barSize={40}>
                    {categoryHealth.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CATEGORY_MAP[entry.name as ServiceCategory]?.color || '#94a3b8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <h2 className="text-xl font-black uppercase tracking-tight flex items-center justify-between">
            Active Event Log
            <Badge variant="outline" className="text-[10px] uppercase font-mono">{incidents.length} EVENTS</Badge>
          </h2>
          <Card className="bg-card/40 border-none shadow-xl overflow-hidden h-[430px] flex flex-col">
            <CardContent className="p-0 overflow-y-auto">
              {incidents.length > 0 ? (
                <div className="divide-y divide-border/30">
                  {incidents.map(inc => (
                    <div key={inc.id} className="p-4 hover:bg-muted/30 transition-colors border-l-2 border-transparent hover:border-primary">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/60">{inc.provider} • {inc.regionDisplay}</span>
                        <StatusBadge status={inc.status} className="scale-75 origin-right" />
                      </div>
                      <h4 className="font-bold text-sm tracking-tight">{inc.name}</h4>
                      <p className="text-[11px] text-rose-500 font-bold mt-1.5 leading-relaxed bg-rose-500/5 p-2 rounded border border-rose-500/10">
                        {inc.message || "Investigating disruption..."}
                      </p>
                      <div className="mt-3 flex items-center gap-1 text-[9px] text-muted-foreground/60 font-mono">
                        <Clock className="h-3 w-3" /> PULSE DETECTED: {format(new Date(inc.lastUpdated), 'HH:mm:ss')}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center text-muted-foreground/40">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500/20 mb-4" />
                  <p className="text-sm font-black uppercase tracking-widest">Grid Nominal</p>
                  <p className="text-[11px]">No active regional disruptions</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}