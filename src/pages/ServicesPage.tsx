import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Server, Database, Cloud, Network, Shield, RefreshCw, ArrowUpDown, Download, FilterX, Globe } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { api } from '@/lib/api-client';
import type { CloudService } from '@shared/types';
import { StatusBadge } from '@/components/StatusBadge';
import { toast } from 'sonner';
const categoryIcons = {
  Compute: Server,
  Storage: Database,
  Database: Database,
  Networking: Network,
  Security: Shield,
};
type SortConfig = { key: keyof CloudService; direction: 'asc' | 'desc' } | null;
export function ServicesPage() {
  const [provider, setProvider] = useState<string>('all');
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortConfig>({ key: 'name', direction: 'asc' });
  const { data: services, isLoading, refetch } = useQuery<CloudService[]>({
    queryKey: ['services', provider, category, search],
    queryFn: () => {
      const params = new URLSearchParams();
      if (provider !== 'all') params.append('provider', provider);
      if (category !== 'all') params.append('category', category);
      if (search) params.append('search', search);
      return api<CloudService[]>(`/api/status/services?${params.toString()}`);
    },
  });
  const sortedServices = useMemo(() => {
    if (!services) return [];
    const result = [...services];
    if (sort) {
      result.sort((a, b) => {
        const aValue = String(a[sort.key]);
        const bValue = String(b[sort.key]);
        return sort.direction === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      });
    }
    return result;
  }, [services, sort]);
  const handleSort = (key: keyof CloudService) => {
    setSort(prev => (prev?.key === key ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'asc' }));
  };
  const handleExport = () => toast.success("Registry state exported for audit.");
  const clearFilters = () => { setProvider('all'); setCategory('all'); setSearch(''); };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-foreground">Service Registry</h1>
            <p className="text-muted-foreground">Inventory of multi-cloud dependencies and regional nodes.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={handleExport} variant="outline" size="sm" className="hidden sm:flex rounded-full">
              <Download className="h-4 w-4 mr-2" /> Audit Export
            </Button>
            <Button onClick={() => refetch()} size="sm" className="rounded-full">
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} /> Sync Nodes
            </Button>
          </div>
        </div>
        <Card className="border border-border/50 bg-card/40 backdrop-blur shadow-xl">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Filter by ID, Provider, or Region (e.g., Amsterdam)..."
                  className="pl-10 bg-background/50 rounded-full"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Select value={provider} onValueChange={setProvider}>
                  <SelectTrigger className="w-[140px] bg-background/50 rounded-full">
                    <SelectValue placeholder="Provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Providers</SelectItem>
                    <SelectItem value="aws">AWS</SelectItem>
                    <SelectItem value="azure">Azure</SelectItem>
                    <SelectItem value="oci">OCI Cloud</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-[140px] bg-background/50 rounded-full">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Categories</SelectItem>
                    <SelectItem value="Compute">Compute</SelectItem>
                    <SelectItem value="Storage">Storage</SelectItem>
                    <SelectItem value="Database">Database</SelectItem>
                    <SelectItem value="Networking">Networking</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                  </SelectContent>
                </Select>
                {(provider !== 'all' || category !== 'all' || search) && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="rounded-full text-muted-foreground">
                    <FilterX className="h-4 w-4 mr-1" /> Reset
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="rounded-2xl border border-border/50 bg-card/30 backdrop-blur overflow-hidden shadow-2xl">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow className="hover:bg-transparent border-none">
                <TableHead>
                  <button onClick={() => handleSort('name')} className="flex items-center gap-1 font-black uppercase text-[10px] tracking-widest">
                    Service Node <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Provider</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest text-center">Category</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Region</TableHead>
                <TableHead>
                  <button onClick={() => handleSort('status')} className="flex items-center gap-1 font-black uppercase text-[10px] tracking-widest">
                    Telemetry <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead className="text-right font-black uppercase text-[10px] tracking-widest">Pulse</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 10 }).map((_, i) => (
                  <TableRow key={i} className="border-border/10">
                    <TableCell colSpan={6} className="h-16 animate-pulse bg-muted/10" />
                  </TableRow>
                ))
              ) : sortedServices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-48 text-center text-muted-foreground">
                    <p className="font-bold">No monitored services match your query.</p>
                  </TableCell>
                </TableRow>
              ) : (
                sortedServices.map((service) => {
                  const Icon = categoryIcons[service.category as keyof typeof categoryIcons] || Cloud;
                  return (
                    <TableRow key={service.id} className="border-border/10 group hover:bg-muted/30 transition-colors">
                      <TableCell className="font-bold">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-primary/5 p-2 border border-primary/10">
                            <Icon className="h-4 w-4 text-primary" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm">{service.name}</span>
                            <span className="text-[9px] text-muted-foreground font-mono opacity-50">{service.id}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-black text-[11px] uppercase tracking-tighter opacity-80">{service.provider}</TableCell>
                      <TableCell className="text-center">
                        <span className="inline-flex rounded-full bg-muted px-3 py-1 text-[9px] font-black uppercase tracking-widest border border-border/50">
                          {service.category}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-[11px] font-bold">{service.regionDisplay}</span>
                          <span className="text-[9px] font-mono text-muted-foreground">{service.region}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <StatusBadge status={service.status} />
                          {service.message && <span className="text-[9px] text-rose-500 font-bold italic truncate max-w-[150px]">{service.message}</span>}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono text-[10px] text-muted-foreground tabular-nums">
                        {new Date(service.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}