interface Flag {
  id: string;
  name: string;
  variants: string[];
  rules?: Array<{
    attribute: string;
    operator: string;
    value: any;
  }>;
}

async function getActiveFlags(): Promise<Flag[]> {
  const resp = await fetch('http://127.0.0.1:3000/flags/active');
  if (!resp.ok) throw new Error('Failed to fetch flags');
  return resp.json();
}

function evaluateFlag(flag: Flag, context: Record<string, any>): string | null {
  if (!flag.rules || flag.rules.length === 0) {
    return flag.variants[0];
  }

  for (const rule of flag.rules) {
    const userValue = context[rule.attribute];
    if (userValue === undefined) continue;

    let match = false;
    switch (rule.operator) {
      case '=':
        match = userValue === rule.value;
        break;
      case 'in':
        match = Array.isArray(rule.value) && rule.value.includes(userValue);
        break;
      default:
        match = false;
    }

    if (match) return flag.variants[1] || flag.variants[0];
  }
  return flag.variants[0];
}

function handleOptions(request: Request): Response {
  // Ответ на preflight-запрос
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // Обработка preflight-запросов
    if (request.method === 'OPTIONS') {
      return handleOptions(request);
    }

    const url = new URL(request.url);
    const userId = url.searchParams.get('user_id') || 'anonymous';
    const country = url.searchParams.get('country') || 'US';
    const device = url.searchParams.get('device') || 'desktop';

    const cacheKey = new Request(`https://flags/${userId}`, request);
    const cache = caches.default;

    let response = await cache.match(cacheKey);
    if (!response) {
      try {
        const flags = await getActiveFlags();
        const result: Record<string, string> = {};

        for (const flag of flags) {
          result[flag.name] = evaluateFlag(flag, { userId, country, device });
        }

        // ✅ Добавляем CORS-заголовки в основной ответ
        response = new Response(JSON.stringify(result), {
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, max-age=10',
            'Access-Control-Allow-Origin': '*', // ← КЛЮЧЕВОЙ ЗАГОЛОВОК
          },
        });
        ctx.waitUntil(cache.put(cacheKey, response.clone()));
      } catch (err) {
        return new Response(JSON.stringify({ error: 'Failed to fetch flags' }), {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        });
      }
    }

    // Убедимся, что даже кэшированный ответ имеет CORS
    const corsResponse = new Response(response.body, response);
    corsResponse.headers.set('Access-Control-Allow-Origin', '*');
    return corsResponse;
  },
};
