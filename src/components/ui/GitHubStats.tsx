import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

const Github = FaGithub as unknown as React.FC<{ className?: string }>;
const ArrowUR = HiArrowUpRight as unknown as React.FC<{ className?: string }>;

type Stats = {
  repos: number;
  stars: number;
  followers: number;
  years: number;
};

const USERNAME = "yusufaliselek";
const CACHE_KEY = `gh-stats:${USERNAME}`;
const CACHE_TTL = 1000 * 60 * 60 * 6; // 6 hours

const fallback: Stats = { repos: 20, stars: 15, followers: 10, years: 3 };

const formatNumber = (n: number) => {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
};

const GitHubStats: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const readCache = (): Stats | null => {
      try {
        const raw = sessionStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as { ts: number; data: Stats };
        if (Date.now() - parsed.ts > CACHE_TTL) return null;
        return parsed.data;
      } catch {
        return null;
      }
    };

    const writeCache = (data: Stats) => {
      try {
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ ts: Date.now(), data })
        );
      } catch {
        /* ignore */
      }
    };

    const load = async () => {
      const cached = readCache();
      if (cached) {
        setStats(cached);
        return;
      }
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`),
          fetch(
            `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`
          ),
        ]);
        if (!userRes.ok || !reposRes.ok) throw new Error("rate-limit");
        const user = await userRes.json();
        const repos: Array<{ stargazers_count: number }> = await reposRes.json();
        const stars = Array.isArray(repos)
          ? repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
          : 0;
        const createdYear = new Date(user.created_at).getFullYear();
        const years = Math.max(1, new Date().getFullYear() - createdYear);

        const data: Stats = {
          repos: user.public_repos ?? fallback.repos,
          stars,
          followers: user.followers ?? fallback.followers,
          years,
        };
        if (!cancelled) {
          setStats(data);
          writeCache(data);
        }
      } catch {
        if (!cancelled) {
          setStats(fallback);
          setFailed(true);
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const items = stats
    ? [
        { k: "Repos", v: stats.repos },
        { k: "Stars", v: stats.stars },
        { k: "Followers", v: stats.followers },
        { k: "Years", v: stats.years },
      ]
    : [
        { k: "Repos", v: null },
        { k: "Stars", v: null },
        { k: "Followers", v: null },
        { k: "Years", v: null },
      ];

  return (
    <a
      href={`https://github.com/${USERNAME}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/25"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-brand-fuchsia/15 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/80">
            <Github className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-white/40">
              GitHub activity
            </div>
            <div className="text-sm text-white/80">@{USERNAME}</div>
          </div>
        </div>
        <ArrowUR className="h-4 w-4 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/80" />
      </div>

      <div className="relative mt-6 grid grid-cols-4 gap-3">
        {items.map((item, i) => (
          <motion.div
            key={item.k}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-3 text-center"
          >
            {item.v == null ? (
              <div className="mx-auto h-6 w-10 animate-pulse rounded-md bg-white/10" />
            ) : (
              <div className="font-display text-xl md:text-2xl font-semibold text-white">
                {formatNumber(item.v)}
                {item.k === "Years" && (
                  <span className="text-brand-fuchsia">+</span>
                )}
              </div>
            )}
            <div className="mt-1 text-[10px] font-mono uppercase tracking-wider text-white/45">
              {item.k}
            </div>
          </motion.div>
        ))}
      </div>

      {failed && (
        <div className="relative mt-3 text-[10px] font-mono text-white/35">
          {"// cached snapshot"}
        </div>
      )}
    </a>
  );
};

export default GitHubStats;
