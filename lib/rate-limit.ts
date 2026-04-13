// 简单的内存频率限制
// 每个 IP 每分钟最多 3 次请求

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const windowMs = 60 * 1000; // 1 分钟
const maxRequests = 3;       // 每分钟最多 3 次

const ipMap = new Map<string, RateLimitEntry>();

// 定期清理过期记录，防止内存泄漏
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of ipMap) {
    if (now > entry.resetTime) {
      ipMap.delete(ip);
    }
  }
}, 60 * 1000);

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = ipMap.get(ip);

  // 没有记录或已过期，重新开始计数
  if (!entry || now > entry.resetTime) {
    ipMap.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  // 还在窗口期内
  if (entry.count < maxRequests) {
    entry.count++;
    return { allowed: true, retryAfterSeconds: 0 };
  }

  // 超过限制
  const retryAfterSeconds = Math.ceil((entry.resetTime - now) / 1000);
  return { allowed: false, retryAfterSeconds };
}
