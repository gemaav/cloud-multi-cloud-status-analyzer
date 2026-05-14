import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, AlertTriangle, CheckCircle2, Cloud, RefreshCw, Zap, Server, Database, Network, Shield, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { api } from '@/lib/api-client';
import type { StatusSummary, CloudService } from '@shared/types';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { StatusBadge } from '@/components/StatusBadge';
import { format } from 'date-fns';
export function DashboardPage() {
  const { data: summary, isLoading: isSummaryLoading, refetch: refetchSummary } = useQuery<StatusSummary[]>({
    queryKey: ['status-summary'],
    queryFn: () => api<StatusSummary[]>('/api/status/summary'),
    refetchInterval: 30000,
  });
  const { data: services, isLoading: isServicesLoading, refetch: refetchServices } = useQuery<CloudService[]>({
    queryKey: ['all-services'],
    queryFn: () => api<CloudService[]>('/api/status/services'),
  });
  const handleRefresh = () => {
    refetchSummary();
    refetchServices();
  };
  if (isSummaryLoading || isServicesLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }
  const incidents = services?.filter(s => s.status !== 'operational') || [];
  const categories = ['Compute', 'Storage', 'Database', 'Networking', 'Security'] as const;
  const catStats = categories.map(cat => {
    const catServices = services?.filter(s => s.category === cat) || [];
    const total = catServices.length;
    const healthy = catServices.filter(s => s.status === 'operational').length;
    const score = total > 0 ? (healthy / total) * 100 : 100;
    return { name: cat, score, total, healthy, color: score === 100 ? '#10b981' : score > 80 ? '#f59e0b' : '#f43f5e' };
  });
  const typeData = [
    { name: 'Compute', val: services?.filter(s => s.category === 'Compute').length || 0 },
    { name: 'Database', val: services?.filter(s => s.category === 'Database').length || 0 },
    { name: 'Storage', val: services?.filter(s => s.category === 'Storage').length || 0 },
    { name: 'Network', val: services?.filter(s => s.category === 'Networking').length || 0 },
  ];
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">CirsaCloud NOC Dashboard</h1>
          <p className="text-muted-foreground">Aggregated health intelligence for Azure and AWS regions.</p>
        </div>
        <Button onClick={handleRefresh} variant="outline" className="gap-2 shadow-sm hover:bg-accent transition-colors">
          <RefreshCw className="h-4 w-4" /> Sync All Regions
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {summary?.map((region) => (
          <Card key={`${region.provider}-${region.region}`} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:shadow-lg">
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
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Uptime 24h</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mt-4 space-y-6">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-emerald-500/5 p-3 text-center border border-emerald-500/10">
                    <p className="text-[10px] font-bold text-emerald-600/70 uppercase">Healthy</p>
                    <p className="text-xl font-black text-emerald-500">{region.operational}</p>
                  </div>
                  <div className="rounded-lg bg-amber-500/5 p-3 text-center border border-amber-500/10">
                    <p className="text-[10px] font-bold text-amber-600/70 uppercase">Degraded</p>
                    <p className="text-xl font-black text-amber-500">{region.degraded}</p>
                  </div>
                  <div className="rounded-lg bg-rose-500/5 p-3 text-center border border-rose-500/10">
                    <p className="text-[10px] font-bold text-rose-600/70 uppercase">Outage</p>
                    <p className="text-xl font-black text-rose-500">{region.outage}</p>
                  </div>
                </div>
                <div className="h-[80px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={region.history}>
                      <defs>
                        <linearGradient id={`gradient-${region.provider}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                        labelStyle={{ fontSize: '10px', color: 'hsl(var(--muted-foreground))' }}
                      />
                      <XAxis dataKey="timestamp" hide />
                      <Area type="monotone" dataKey="count" stroke="hsl(var(--primary))" fill={`url(#gradient-${region.provider})`} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Infrastructure Incidents</CardTitle>
              <CardDescription>Live feed of degraded or non-operational services</CardDescription>
            </div>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {incidents.length > 0 ? (
              <div className="space-y-4">
                {incidents.map((incident) => (
                  <div key={incident.id} className="flex items-start gap-4 p-3 rounded-lg border border-border/50 bg-muted/30">
                    <div className={incident.status === 'outage' ? 'text-rose-500' : 'text-amber-500'}>
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">{incident.name} ({incident.provider.toUpperCase()})</span>
                        <StatusBadge status={incident.status} />
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{incident.message}</p>
                      <p className="text-[10px] font-mono text-muted-foreground/60 uppercase">Detected: {format(new Date(incident.lastUpdated), 'HH:mm:ss')}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                </div>
                <h3 className="text-sm font-bold">All Systems Nominal</h3>
                <p className="text-xs text-muted-foreground">No active incidents reported in the last 24 hours.</p>
              </div>
            )}
          </CardContent>
        </Card>
        <div className="space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Uptime Score</CardTitle>
              <CardDescription>Target: 99.9% availability</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {catStats.map((cat) => (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                      <span>{cat.name}</span>
                      <span style={{ color: cat.color }}>{cat.score.toFixed(1)}%</span>
                    </div>
                    <Progress value={cat.score} className="h-1.5" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Service Distribution</CardTitle>
              <CardDescription>Inventory by category</CardDescription>
            </CardHeader>
            <CardContent className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={typeData} layout="vertical" margin={{ left: -20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} fontSize={10} fontVariant="bold" />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Bar dataKey="val" radius={[0, 4, 4, 0]}>
                     {typeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`hsl(var(--primary) / ${0.4 + (index * 0.15)})`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}