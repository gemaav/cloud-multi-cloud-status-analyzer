import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok, bad } from './core-utils';
import { MOCK_SERVICES, MOCK_SUMMARY } from "@shared/mock-data";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/status/summary', async (c) => {
    return ok(c, MOCK_SUMMARY);
  });
  app.get('/api/status/services', async (c) => {
    const provider = c.req.query('provider');
    const category = c.req.query('category');
    const search = c.req.query('search')?.toLowerCase();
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
        s.region.toLowerCase().includes(search) ||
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
      await new Promise(resolve => setTimeout(resolve, 600));
      const normalized = message.toLowerCase().trim();
      // Check OCI/Oracle specific
      if (normalized.includes('oci') || normalized.includes('oracle')) {
        const ociIssues = MOCK_SERVICES.filter(s => s.provider === 'oci' && s.status !== 'operational');
        if (ociIssues.length > 0) {
          return ok(c, { message: `I've detected ${ociIssues.length} issues on OCI. Specifically: ${ociIssues.map(i => i.name).join(', ')} in ${ociIssues[0].regionDisplay}.` });
        }
        return ok(c, { message: "Oracle Cloud Infrastructure (OCI) is fully operational across all monitored regions (Amsterdam, Ireland)." });
      }
      // Check Regional (Amsterdam/Ireland)
      if (normalized.includes('amsterdam') || normalized.includes('ireland')) {
        const target = normalized.includes('amsterdam') ? 'Amsterdam' : 'Ireland';
        const regIssues = MOCK_SERVICES.filter(s => (s.regionDisplay?.includes(target) || s.region.includes(target.toLowerCase())) && s.status !== 'operational');
        if (regIssues.length > 0) {
          return ok(c, { message: `There are active alerts in the ${target} region affecting: ${regIssues.map(r => `${r.provider.toUpperCase()} ${r.name}`).join(', ')}.` });
        }
        return ok(c, { message: `All providers (AWS, Azure, OCI) in the ${target} region are currently nominal.` });
      }
      // Generic Status
      if (normalized.includes('status') || normalized.includes('health') || normalized.includes('check')) {
        const issues = MOCK_SERVICES.filter(s => s.status !== 'operational');
        if (issues.length > 0) {
          return ok(c, { message: `Current NOC Alert: ${issues.length} services are degraded/outage. Major impact: ${issues[0].provider.toUpperCase()} ${issues[0].name}.` });
        }
        return ok(c, { message: "All systems are healthy. Cirsa Cloud NOC Dashboard reports 100% core service availability." });
      }
      return ok(c, { message: "I'm the NOC Assistant. I can check status for AWS, Azure, OCI, or specific regions like Amsterdam and Ireland. What can I check for you?" });
    } catch (e) {
      return bad(c, "Failed to process chat query");
    }
  });
}