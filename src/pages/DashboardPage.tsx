import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, AlertTriangle, CheckCircle2, Cloud, RefreshCw, Zap, Server, Database, Network, Shield } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { api } from '@/lib/api-client';
import type { StatusSummary, CloudService } from '@shared/types';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
export function DashboardPage() {
  const { data: summary, isLoading: isSummaryLoading, refetch } = useQuery<StatusSummary[]>({
    queryKey: ['status-summary'],
    queryFn: () => api<StatusSummary[]>('/api/status/summary'),
    refetchInterval: 30000,
  });
  const { data: services, isLoading: isServicesLoading } = useQuery<CloudService[]>({
    queryKey: ['all-services'],
    queryFn: () => api<CloudService[]>('/api/status/services'),
  });
  if (isSummaryLoading || isServicesLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }
  const categories = ['Compute', 'Storage', 'Database', 'Networking', 'Security'] as const;
  const catStats = categories.map(cat => {
    const catServices = services?.filter(s => s.category === cat) || [];
    const total = catServices.length;
    const healthy = catServices.filter(s => s.status === 'operational').length;
    const score = total > 0 ? (healthy / total) * 100 : 100;
    return { name: cat, score, total, healthy, color: score === 100 ? '#10b981' : score > 80 ? '#f59e0b' : '#f43f5e' };
  });
  const typeData = [
    { name: 'Compute Nodes', val: services?.filter(s => s.category === 'Compute').length || 0 },
    { name: 'Managed DBs', val: services?.filter(s => s.category === 'Database').length || 0 },
    { name: 'Object Stores', val: services?.filter(s => s.category === 'Storage').length || 0 },
  ];
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">CirsaCloud Status Overview</h1>
          <p className="text-muted-foreground">Unified health analytics for cross-cloud enterprise architecture.</p>
        </div>
        <Button onClick={() => refetch()} variant="outline" className="gap-2 shadow-sm">
          <RefreshCw className="h-4 w-4" /> Refresh Global
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {summary?.map((region) => (
          <Card key={`${region.provider}-${region.region}`} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:shadow-lg hover:border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Cloud className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold capitalize">{region.provider}</CardTitle>
                  <CardDescription className="font-mono text-xs uppercase">{region.region}</CardDescription>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-foreground">{region.uptime24h}%</span>
                <p className="text-[10px] font-medium text-muted-foreground uppercase">24h Uptime</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mt-4 space-y-6">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-emerald-500/5 p-3 text-center border border-emerald-500/10">
                    <p className="text-xs font-medium text-emerald-600/70 uppercase">Healthy</p>
                    <p className="text-xl font-bold text-emerald-500">{region.operational}</p>
                  </div>
                  <div className="rounded-lg bg-amber-500/5 p-3 text-center border border-amber-500/10">
                    <p className="text-xs font-medium text-amber-600/70 uppercase">Warning</p>
                    <p className="text-xl font-bold text-amber-500">{region.degraded}</p>
                  </div>
                  <div className="rounded-lg bg-rose-500/5 p-3 text-center border border-rose-500/10">
                    <p className="text-xs font-medium text-rose-600/70 uppercase">Outage</p>
                    <p className="text-xl font-bold text-rose-500">{region.outage}</p>
                  </div>
                </div>
                <div className="h-[60px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={region.history}>
                      <Area type="stepAfter" dataKey="count" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.1} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Category Health Metrics</CardTitle>
            <CardDescription>Uptime score per service vertical</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {catStats.map((cat) => (
                <div key={cat.name} className="flex items-center gap-4">
                  <div className="w-24 text-sm font-medium">{cat.name}</div>
                  <div className="flex-1">
                    <Progress value={cat.score} className="h-2" />
                  </div>
                  <div className="w-12 text-right text-xs font-mono font-bold" style={{ color: cat.color }}>
                    {cat.score.toFixed(0)}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Service Density</CardTitle>
            <CardDescription>Monitored assets by type</CardDescription>
          </CardHeader>
          <CardContent className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="val" radius={[0, 4, 4, 0]}>
                   {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`hsl(var(--primary) / ${0.6 + (index * 0.2)})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}