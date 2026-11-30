export const hue = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
export const ago = (d: string) => {
  const n = Math.floor((Date.now() - new Date(d).getTime()) / 864e5);
  if (n < 1) return 'today'; if (n < 2) return 'yesterday'; if (n < 14) return n + ' days ago';
  if (n < 60) return Math.floor(n / 7) + ' weeks ago'; if (n < 730) return Math.floor(n / 30) + ' months ago';
  return Math.floor(n / 365) + ' years ago';
};
export const score = (r: { stargazers_count: number; forks_count: number; pushed_at: string; description: string | null }) =>
  r.stargazers_count * 4 + r.forks_count * 2 + Math.max(0, 200 - (Date.now() - new Date(r.pushed_at).getTime()) / 864e5) / 4 + (r.description ? 5 : 0);
