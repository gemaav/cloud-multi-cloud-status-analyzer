import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, AlertTriangle, CheckCircle2, Cloud, RefreshCw, Clock, Globe, Zap, Database, Server, Shield, Network } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { api } from '@/lib/api-client';
import type { StatusSummary, CloudService, CloudProvider } from '@shared/types';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { StatusBadge } from '@/components/StatusBadge';
import { format } from 'date-fns';
const PROVIDER_CONFIG: Record<CloudProvider, { label: string; icon: any; color: string }> = {
  aws: { label: 'Amazon Web Services', icon: Zap, color: 'hsl(var(--chart-1))' },
  azure: { label: 'Microsoft Azure', icon: Cloud, color: 'hsl(var(--chart-2))' },
  oci: { label: 'Oracle Cloud (OCI)', icon: Database, color: 'hsl(var(--chart-3))' },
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
  const providers: CloudProvider[] = ['azure', 'aws', 'oci'];
  const categoryAggregation = ['Compute', 'Storage', 'Database', 'Networking', 'Security'].map(cat => {
    const subset = services?.filter(s => s.category === cat) || [];
    const healthy = subset.filter(s => s.status === 'operational').length;
    return { name: cat, score: subset.length > 0 ? (healthy / subset.length) * 100 : 100 };
  });
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Header Section */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border/50 pb-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs">
              <Globe className="h-3 w-3" /> Live Operations Center
            </div>
            <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl">Cirsa Cloud <span className="text-muted-foreground/40">NOC</span></h1>
            <p className="text-muted-foreground text-lg max-w-2xl">High-density telemetry for multi-region hybrid cloud infrastructure.</p>
          </div>
          <Button onClick={handleRefresh} size="lg" className="rounded-full shadow-lg hover:scale-105 transition-transform">
            <RefreshCw className="h-4 w-4 mr-2" /> Synchronize All Nodes
          </Button>
        </div>
        {/* Global Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <Card className="bg-card/30 backdrop-blur shadow-none border-dashed">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-black uppercase tracking-wider text-muted-foreground">Global Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-black">{incidents.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Active alerts across all providers</p>
            </CardContent>
          </Card>
          <Card className="bg-card/30 backdrop-blur shadow-none border-dashed">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-black uppercase tracking-wider text-muted-foreground">Mean Uptime</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-black">99.84%</div>
              <p className="text-xs text-muted-foreground mt-1">Weighted average 24h performance</p>
            </CardContent>
          </Card>
          <Card className="bg-card/30 backdrop-blur shadow-none border-dashed">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-black uppercase tracking-wider text-muted-foreground">Nodes Scanned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-black">{services?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Active service monitoring endpoints</p>
            </CardContent>
          </Card>
        </div>
        {/* Provider Accordions */}
        <div className="space-y-6">
          <h2 className="text-xl font-black uppercase tracking-tight">Provider Infrastructure</h2>
          <Accordion type="multiple" defaultValue={['azure', 'aws', 'oci']} className="space-y-4">
            {providers.map(p => {
              const config = PROVIDER_CONFIG[p];
              const providerSummaries = summary?.filter(s => s.provider === p) || [];
              const Icon = config.icon;
              return (
                <AccordionItem key={p} value={p} className="border rounded-2xl px-6 bg-card/40 overflow-hidden">
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex items-center gap-4 text-left">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-lg font-black tracking-tight">{config.label}</div>
                        <div className="text-xs text-muted-foreground">{providerSummaries.length} Regions Monitored</div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                      {providerSummaries.map(reg => (
                        <Card key={reg.region} className="bg-background/50 border-none shadow-none">
                          <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <div>
                              <CardTitle className="text-sm font-bold">{reg.regionDisplay}</CardTitle>
                              <CardDescription className="text-[10px] uppercase font-mono">{reg.region}</CardDescription>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-black">{reg.uptime24h}%</div>
                              <div className="text-[8px] uppercase font-bold text-muted-foreground">Uptime</div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-3 gap-2 mt-2">
                               <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-center">
                                 <span className="text-xs font-black text-emerald-500">{reg.operational}</span>
                               </div>
                               <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-center">
                                 <span className="text-xs font-black text-amber-500">{reg.degraded}</span>
                               </div>
                               <div className="p-2 rounded bg-rose-500/10 border border-rose-500/20 text-center">
                                 <span className="text-xs font-black text-rose-500">{reg.outage}</span>
                               </div>
                            </div>
                            <div className="h-[40px] w-full mt-4">
                              <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={reg.history}>
                                  <Area type="monotone" dataKey="count" stroke={config.color} fill={config.color} fillOpacity={0.1} strokeWidth={2} />
                                </AreaChart>
                              </ResponsiveContainer>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
        {/* Global Performance Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-black uppercase tracking-tight">System Performance By Category</h2>
            <Card className="bg-card/40 border-none shadow-xl p-6">
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryAggregation} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} fontVariant="bold" />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} fontSize={10} />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                    />
                    <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={60}>
                      {categoryAggregation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.score === 100 ? '#10b981' : entry.score > 80 ? '#f59e0b' : '#f43f5e'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <h2 className="text-xl font-black uppercase tracking-tight">Active Alerts</h2>
            <Card className="bg-card/40 border-none shadow-xl overflow-hidden h-[380px] flex flex-col">
              <CardContent className="p-0 overflow-y-auto">
                {incidents.length > 0 ? (
                  <div className="divide-y divide-border/30">
                    {incidents.map(inc => (
                      <div key={inc.id} className="p-4 hover:bg-muted/30 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{inc.provider} • {inc.region}</span>
                          <StatusBadge status={inc.status} />
                        </div>
                        <h4 className="font-bold text-sm">{inc.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{inc.message}</p>
                        <div className="mt-2 flex items-center gap-1 text-[9px] text-muted-foreground/60 font-mono">
                          <Clock className="h-3 w-3" /> {format(new Date(inc.lastUpdated), 'HH:mm:ss')}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full py-12 text-center text-muted-foreground">
                    <CheckCircle2 className="h-10 w-10 text-emerald-500/40 mb-4" />
                    <p className="text-sm font-bold">No High Priority Alerts</p>
                    <p className="text-xs">All monitored clusters are healthy</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}