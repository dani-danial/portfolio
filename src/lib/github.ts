import { useEffect, useState } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolio';

export interface LiveRepoMeta {
  name: string;
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
}

export interface LiveGitHubStats {
  loaded: boolean;
  repoCount: number;
  totalStars: number;
  latestPush: string | null;
  reposByName: Record<string, LiveRepoMeta>;
}

const CACHE_KEY = 'danial_gh_stats_v1';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

const FALLBACK_STATS: LiveGitHubStats = {
  loaded: false,
  repoCount: PROJECTS.length,
  totalStars: 0,
  latestPush: null,
  reposByName: {},
};

export function useLiveGitHubStats(): LiveGitHubStats {
  const [stats, setStats] = useState<LiveGitHubStats>(FALLBACK_STATS);

  useEffect(() => {
    let active = true;

    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as { ts: number; data: LiveGitHubStats };
        if (Date.now() - parsed.ts < CACHE_TTL_MS) {
          setStats(parsed.data);
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    fetch(`https://api.github.com/users/${PROFILE.handle}/repos?sort=pushed&per_page=30`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub API'))))
      .then(
        (
          rows: Array<{
            name: string;
            stargazers_count: number;
            forks_count: number;
            language: string | null;
            pushed_at: string;
          }>
        ) => {
          if (!active || !Array.isArray(rows)) return;
          const reposByName: Record<string, LiveRepoMeta> = {};
          let totalStars = 0;
          for (const r of rows) {
            totalStars += r.stargazers_count || 0;
            reposByName[r.name.toLowerCase()] = {
              name: r.name,
              stars: r.stargazers_count || 0,
              forks: r.forks_count || 0,
              language: r.language,
              pushedAt: r.pushed_at,
            };
          }
          const next: LiveGitHubStats = {
            loaded: true,
            repoCount: rows.length,
            totalStars,
            latestPush: rows[0]?.pushed_at ?? null,
            reposByName,
          };
          setStats(next);
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: next }));
          } catch {
            // Ignore storage errors
          }
        }
      )
      .catch(() => {
        // Keep clean static fallback silently
      });

    return () => {
      active = false;
    };
  }, []);

  return stats;
}

export function formatRelativeDate(iso: string | null | undefined): string {
  if (!iso) return '2026';
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return new Date(iso).getFullYear().toString();
}
