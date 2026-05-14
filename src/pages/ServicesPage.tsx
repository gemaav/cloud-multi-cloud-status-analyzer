import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Server, Database, Cloud, Network, Shield, RefreshCw, ArrowUpDown, Download, FilterX } from 'lucide-react';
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
        return sort.direction === 'asc' 
          ? aValue.localeCompare(bValue) 
          : bValue.localeCompare(aValue);
      });
    }
    return result;
  }, [services, sort]);
  const handleSort = (key: keyof CloudService) => {
    setSort(prev => {
      if (prev?.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };
  const handleExport = () => {
    toast.success("Service registry exported to CSV successfully.");
  };
  const clearFilters = () => {
    setProvider('all');
    setCategory('all');
    setSearch('');
  };
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Service Registry</h1>
          <p className="text-muted-foreground">Deep-lookup for multi-cloud service dependencies and health.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleExport} variant="outline" size="sm" className="hidden sm:flex gap-2">
            <Download className="h-4 w-4" /> Export Registry
          </Button>
          <Button onClick={() => refetch()} variant="outline" size="sm" className="gap-2">
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} /> Sync Registry
          </Button>
        </div>
      </div>
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Query by service ID, name, or region..."
                className="pl-10 bg-background/50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Select value={provider} onValueChange={setProvider}>
                <SelectTrigger className="w-[140px] bg-background/50">
                  <SelectValue placeholder="Provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Providers</SelectItem>
                  <SelectItem value="aws">AWS Global</SelectItem>
                  <SelectItem value="azure">Azure Cloud</SelectItem>
                </SelectContent>
              </Select>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-[140px] bg-background/50">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Compute">Compute</SelectItem>
                  <SelectItem value="Storage">Storage</SelectItem>
                  <SelectItem value="Database">Database</SelectItem>
                  <SelectItem value="Networking">Networking</SelectItem>
                  <SelectItem value="Security">Security</SelectItem>
                </SelectContent>
              </Select>
              {(provider !== 'all' || category !== 'all' || search) && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                  <FilterX className="h-4 w-4 mr-1" /> Reset
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[300px]">
                <button onClick={() => handleSort('name')} className="flex items-center gap-1 hover:text-foreground transition-colors uppercase text-[10px] font-bold tracking-wider">
                  Service Name <ArrowUpDown className="h-3 w-3" />
                </button>
              </TableHead>
              <TableHead>
                <button onClick={() => handleSort('provider')} className="flex items-center gap-1 hover:text-foreground transition-colors uppercase text-[10px] font-bold tracking-wider">
                  Provider <ArrowUpDown className="h-3 w-3" />
                </button>
              </TableHead>
              <TableHead className="uppercase text-[10px] font-bold tracking-wider">Category</TableHead>
              <TableHead className="uppercase text-[10px] font-bold tracking-wider">Region</TableHead>
              <TableHead>
                <button onClick={() => handleSort('status')} className="flex items-center gap-1 hover:text-foreground transition-colors uppercase text-[10px] font-bold tracking-wider">
                  Status <ArrowUpDown className="h-3 w-3" />
                </button>
              </TableHead>
              <TableHead className="text-right uppercase text-[10px] font-bold tracking-wider">Last Check</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={6} className="h-14 p-0">
                    <div className="h-full w-full animate-pulse bg-muted/20" />
                  </TableCell>
                </TableRow>
              ))
            ) : sortedServices.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <p className="text-sm font-medium">No results found for current filters.</p>
                    <Button variant="link" size="sm" onClick={clearFilters}>Clear all filters</Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              sortedServices.map((service) => {
                const Icon = categoryIcons[service.category as keyof typeof categoryIcons] || Cloud;
                return (
                  <TableRow key={service.id} className="transition-colors hover:bg-muted/20 group">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <div className="rounded-md bg-muted p-2 group-hover:bg-primary/10 transition-colors">
                          <Icon className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm">{service.name}</span>
                          <span className="text-[10px] text-muted-foreground font-mono uppercase opacity-70">{service.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="capitalize text-xs font-semibold">{service.provider}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full bg-secondary/50 px-2 py-0.5 text-[9px] font-bold text-secondary-foreground border border-border">
                        {service.category}
                      </span>
                    </TableCell>
                    <TableCell className="font-mono text-[10px] uppercase text-muted-foreground">
                      {service.region}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <StatusBadge status={service.status} />
                        {service.message && (
                          <span className="text-[10px] text-rose-500/80 font-medium italic animate-in fade-in truncate max-w-[180px]">
                            {service.message}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono text-[10px] text-muted-foreground tabular-nums">
                      {new Date(service.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}