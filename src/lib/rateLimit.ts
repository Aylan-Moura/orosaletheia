/**
 * Rate limiter simples em memória.
 * Adequado para Vercel Serverless (por instância).
 * Para produção robusta, usar @upstash/ratelimit com Redis.
 */
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

export function checkRateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 60_000
): { allowed: boolean; retryAfterMs?: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(identifier);

  if (!entry || now - entry.lastReset >= windowMs) {
    rateLimitMap.set(identifier, { count: 1, lastReset: now });
    
    // Evicção se ultrapassar 1000 chaves para evitar memory leak severo
    if (rateLimitMap.size > 1000) {
      for (const [key, value] of rateLimitMap.entries()) {
        if (now - value.lastReset > windowMs) {
          rateLimitMap.delete(key);
        }
      }
    }
    
    return { allowed: true };
  }

  if (entry.count >= maxRequests) {
    const retryAfterMs = windowMs - (now - entry.lastReset);
    return { allowed: false, retryAfterMs };
  }

  entry.count++;
  return { allowed: true };
}
