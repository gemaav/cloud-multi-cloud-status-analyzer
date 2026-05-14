import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, Server, Database, Cloud, Network, Shield, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { api } from '@/lib/api-client';
import type { CloudService } from '@shared/types';
import { StatusBadge } from '@/components/StatusBadge';
const categoryIcons = {
  Compute: Server,
  Storage: Database,
  Database: Database,
  Networking: Network,
  Security: Shield,
};
export function ServicesPage() {
  const [provider, setProvider] = useState<string>('all');
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const { data: services, isLoading } = useQuery<CloudService[]>({
    queryKey: ['services', provider, category, search],
    queryFn: () => {
      const params = new URLSearchParams();
      if (provider !== 'all') params.append('provider', provider);
      if (category !== 'all') params.append('category', category);
      if (search) params.append('search', search);
      return api<CloudService[]>(`/api/status/services?${params.toString()}`);
    },
  });
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Service Directory</h1>
        <p className="text-muted-foreground">Detailed status lookup across cloud ecosystems.</p>
      </div>
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search services (e.g. EC2, SQL, S3)..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Select value={provider} onValueChange={setProvider}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Providers</SelectItem>
                  <SelectItem value="aws">AWS</SelectItem>
                  <SelectItem value="azure">Azure</SelectItem>
                </SelectContent>
              </Select>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-[140px]">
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
              <Button variant="outline" size="icon">
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[250px]">Service Name</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Last Check</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={6} className="h-16 text-center animate-pulse bg-muted/10" />
                </TableRow>
              ))
            ) : services?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                  No services found matching your filters.
                </TableCell>
              </TableRow>
            ) : (
              services?.map((service) => {
                const Icon = categoryIcons[service.category as keyof typeof categoryIcons] || Cloud;
                return (
                  <TableRow key={service.id} className="transition-colors hover:bg-muted/20">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <div className="rounded-md bg-muted p-1.5">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex flex-col">
                          <span>{service.name}</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{service.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="capitalize">{service.provider}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground">
                        {service.category}
                      </span>
                    </TableCell>
                    <TableCell className="font-mono text-[11px] uppercase text-muted-foreground">
                      {service.region}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <StatusBadge status={service.status} />
                        {service.message && (
                          <span className="text-[10px] text-rose-500 italic truncate max-w-[150px]">
                            {service.message}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono text-[10px] text-muted-foreground">
                      {new Date(service.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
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