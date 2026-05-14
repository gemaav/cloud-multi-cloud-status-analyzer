import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok, bad } from './core-utils';
import { MOCK_SERVICES, MOCK_SUMMARY } from "@shared/mock-data";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/status/summary', async (c) => {
    // Returns only the consolidated regional summaries
    return ok(c, MOCK_SUMMARY);
  });
  app.get('/api/status/services', async (c) => {
    const provider = c.req.query('provider');
    const category = c.req.query('category');
    const search = c.req.query('search')?.toLowerCase();
    // Data is already restricted in mock-data, but we ensure filtering works for the specific services
    let filtered = [...MOCK_SERVICES];
    if (provider && provider !== 'all') {
      filtered = filtered.filter(s => s.provider === provider);
    }
    if (category && category !== 'all') {
      filtered = filtered.filter(s => s.category === category);
    }
    if (search) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(search) ||
        s.id.toLowerCase().includes(search) ||
        s.regionDisplay?.toLowerCase().includes(search)
      );
    }
    return ok(c, filtered);
  });
  app.post('/api/chat/query', async (c) => {
    try {
      const body = await c.req.json();
      const message = body.message;
      if (!message || typeof message !== 'string') return bad(c, "Message text is required");
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate NOC processing latency
      const normalized = message.toLowerCase().trim();
      // Service Specific: PDB / Autonomous DB (OCI)
      if (normalized.includes('pdb') || normalized.includes('autonomous')) {
        const ociDb = MOCK_SERVICES.filter(s => s.provider === 'oci' && (s.name.includes('PDB') || s.name.includes('Autonomous')));
        const issues = ociDb.filter(d => d.status !== 'operational');
        if (issues.length > 0) {
          return ok(c, { message: `Alert: ${issues.length} OCI Database service(s) degraded in Amsterdam. Detail: ${issues[0].message}` });
        }
        return ok(c, { message: "All Oracle Cloud (OCI) Database services in Amsterdam are currently operational." });
      }
      // Service Specific: VM / EC2
      if (normalized.includes('vm') || normalized.includes('ec2') || normalized.includes('compute')) {
        const compute = MOCK_SERVICES.filter(s => s.category === 'Compute');
        const issues = compute.filter(s => s.status !== 'operational');
        if (issues.length > 0) {
          return ok(c, { message: `Operational Disruption: ${issues.map(i => `${i.provider.toUpperCase()} ${i.name}`).join(', ')} reported issues. Major alert in Ireland: ${issues.find(i => i.region === 'eu-west-1')?.message || 'Outage detected'}.` });
        }
        return ok(c, { message: "Compute infrastructure across Azure (WE), AWS (IE), and OCI (AMS) is nominal." });
      }
      // Regional queries
      if (normalized.includes('amsterdam') || (normalized.includes('oci') && !normalized.includes('db'))) {
        const ams = MOCK_SERVICES.filter(s => s.regionDisplay === 'Amsterdam');
        const issue = ams.find(s => s.status !== 'operational');
        return ok(c, { message: issue ? `Amsterdam (OCI) Node Alert: ${issue.name} is ${issue.status}. ${issue.message}` : "Amsterdam regional nodes (OCI) are 100% healthy." });
      }
      if (normalized.includes('ireland') || normalized.includes('aws')) {
        const irl = MOCK_SERVICES.filter(s => s.regionDisplay === 'Ireland');
        const issue = irl.find(s => s.status !== 'operational');
        return ok(c, { message: issue ? `Ireland (AWS) Cluster Warning: ${issue.name} is ${issue.status}. ${issue.message}` : "Ireland regional infrastructure (AWS) reports no active alerts." });
      }
      if (normalized.includes('europe') || normalized.includes('azure')) {
        const we = MOCK_SERVICES.filter(s => s.regionDisplay === 'West Europe');
        const issue = we.find(s => s.status !== 'operational');
        return ok(c, { message: issue ? `West Europe (Azure) Node Alert: ${issue.name} is ${issue.status}. ${issue.message}` : "Azure West Europe nodes are fully operational." });
      }
      return ok(c, { message: "I am the Cirsa Cloud NOC Assistant. I monitor Azure (West Europe), AWS (Ireland), and OCI (Amsterdam). You can ask about 'EC2 status', 'PDB health', or regional status for 'Amsterdam'." });
    } catch (e) {
      return bad(c, "NOC AI processing failure");
    }
  });
}