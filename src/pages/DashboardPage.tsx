import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, AlertTriangle, CheckCircle2, Cloud, RefreshCw, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { api } from '@/lib/api-client';
import type { StatusSummary } from '@shared/types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
export function DashboardPage() {
  const { data: summary, isLoading, refetch } = useQuery<StatusSummary[]>({
    queryKey: ['status-summary'],
    queryFn: () => api<StatusSummary[]>('/api/status/summary'),
    refetchInterval: 30000,
  });
  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Operational Status</h1>
          <p className="text-muted-foreground">Aggregated health overview of global cloud infrastructure.</p>
        </div>
        <Button onClick={() => refetch()} variant="outline" className="gap-2 shadow-sm">
          <RefreshCw className="h-4 w-4" /> Refresh Now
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
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                    <span>Region Stability Score</span>
                    <span>{(region.operational / (region.operational + region.degraded + region.outage) * 100).toFixed(0)}%</span>
                  </div>
                  <Progress value={(region.operational / (region.operational + region.degraded + region.outage) * 100)} className="h-1.5" />
                </div>
                <div className="h-[100px] w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={region.history}>
                      <defs>
                        <linearGradient id={`grad-${region.provider}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="count" stroke="hsl(var(--primary))" fillOpacity={1} fill={`url(#grad-${region.provider})`} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Zap className="h-5 w-5 text-amber-500" /> Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-lg border border-border/50 p-3 bg-muted/20">
                <AlertTriangle className="mt-1 h-4 w-4 text-amber-500" />
                <div>
                  <p className="text-sm font-medium">Azure SQL Latency Increase</p>
                  <p className="text-xs text-muted-foreground mt-1">West Europe region experiencing degraded performance in connection pooling.</p>
                  <p className="text-[10px] text-muted-foreground mt-2 font-mono">14:32 UTC</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-lg border border-border/50 p-3 bg-muted/20">
                <AlertTriangle className="mt-1 h-4 w-4 text-rose-500" />
                <div>
                  <p className="text-sm font-medium">AWS Lambda Invocations Failing</p>
                  <p className="text-xs text-muted-foreground mt-1">eu-west-1 elevated error rates detected for synchronous invocations.</p>
                  <p className="text-[10px] text-muted-foreground mt-2 font-mono">13:10 UTC</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" /> Global Health Check
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Core Compute Availability</span>
                <span className="text-sm font-bold text-emerald-500">99.99%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Object Storage Reliability</span>
                <span className="text-sm font-bold text-emerald-500">100%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Global CDN Edge Status</span>
                <span className="text-sm font-bold text-emerald-500">All Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Auth & IAM Gateways</span>
                <span className="text-sm font-bold text-emerald-500">Healthy</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}