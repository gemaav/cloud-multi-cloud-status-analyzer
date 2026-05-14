import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok, bad } from './core-utils';
import { MOCK_SERVICES, MOCK_SUMMARY } from "@shared/mock-data";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // CLOUD STATUS SUMMARY
  app.get('/api/status/summary', async (c) => {
    return ok(c, MOCK_SUMMARY);
  });
  // CLOUD SERVICES DIRECTORY
  app.get('/api/status/services', async (c) => {
    const provider = c.req.query('provider');
    const category = c.req.query('category');
    const search = c.req.query('search')?.toLowerCase();
    let filtered = [...MOCK_SERVICES];
    if (provider) {
      filtered = filtered.filter(s => s.provider === provider);
    }
    if (category) {
      filtered = filtered.filter(s => s.category === category);
    }
    if (search) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(search) ||
        s.id.toLowerCase().includes(search)
      );
    }
    return ok(c, filtered);
  });
  // CHAT QUERY ENDPOINT
  app.post('/api/chat/query', async (c) => {
    try {
      const { message } = await c.req.json();
      const normalized = message.toLowerCase();
      // Simple keyword matching for demo logic
      const related = MOCK_SERVICES.filter(s => 
        normalized.includes(s.name.toLowerCase()) || 
        normalized.includes(s.id.toLowerCase()) ||
        normalized.includes(s.provider.toLowerCase()) ||
        normalized.includes(s.category.toLowerCase())
      );
      if (related.length === 0) {
        if (normalized.includes('degraded')) {
          const degraded = MOCK_SERVICES.filter(s => s.status !== 'operational');
          if (degraded.length === 0) return ok(c, { message: "All systems are currently operational across AWS and Azure." });
          return ok(c, { message: `Found ${degraded.length} services with issues: ` + degraded.map(s => `${s.name} (${s.provider}) is ${s.status}`).join(', ') + '.' });
        }
        return ok(c, { message: "I'm not sure about that specific service. I can help with AWS (Ireland) and Azure (West Europe) services like EC2, SQL, or Lambda." });
      }
      const response = related.slice(0, 3).map(s => 
        `${s.provider.toUpperCase()} ${s.name} in ${s.region} is currently ${s.status.toUpperCase()}.${s.message ? ' Note: ' + s.message : ''}`
      ).join(' ');
      return ok(c, { message: response });
    } catch (e) {
      return bad(c, "Invalid request");
    }
  });
}