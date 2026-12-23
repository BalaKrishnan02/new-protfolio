import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  GitBranch,
  Star,
  ExternalLink,
  Activity,
  Code2,
  RefreshCw,
  AlertTriangle,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { fetchGitHubActivity, getLanguageColor } from '../services/githubService';
import { SectionHeading } from './ui/SectionHeading';

function formatRelativeDate(isoString) {
  if (!isoString) return '';
  const diffDays = Math.floor((Date.now() - new Date(isoString).getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return '1d ago';
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

function getHeatCellClass(count) {
  if (count === 0) return 'bg-charcoal-850 border-white/[0.06]';
  if (count === 1) return 'bg-lime-neon/25 border-lime-neon/30';
  if (count <= 3) return 'bg-lime-neon/55 border-lime-neon/50';
  return 'bg-lime-neon border-lime-neon shadow-[0_0_8px_rgba(200,255,0,0.45)]';
}

export function GitHubSection() {
  const username = PROFILE.links.githubUsername;
  const profileUrl = PROFILE.links.githubUrl;

  const [state, setState] = useState({ status: username ? 'loading' : 'unconfigured' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!username) {
      setState({ status: 'unconfigured' });
      return undefined;
    }

    const controller = new AbortController();
    setState({ status: 'loading' });

    fetchGitHubActivity(username, controller.signal).then((result) => {
      if (result.status !== 'aborted') {
        setState(result);
      }
    });

    return () => controller.abort();
  }, [username, reloadKey]);

  const columns = [];
  if (state.status === 'ready' && state.calendar?.days) {
    for (let i = 0; i < state.calendar.days.length; i += 7) {
      columns.push(state.calendar.days.slice(i, i + 7));
    }
  }

  return (
    <section id="github" className="relative py-20 lg:py-28 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="flex-1 [&>div]:mb-0">
            <SectionHeading
              index="03"
              eyebrow="Open Source Telemetry"
              title="GitHub Engineering Activity"
              subtitle="Live repository metadata, language distribution, public event heatmap, and recent engineering commits pulled directly from the GitHub REST API."
              accent="lime"
            />
          </div>

          {profileUrl ? (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="interactive"
              className="inline-flex items-center gap-2.5 self-start lg:self-end px-5 py-3 rounded-xl border border-lime-neon/45 bg-lime-neon/10 text-lime-neon font-mono text-xs font-semibold hover:bg-lime-neon hover:text-obsidian transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>@{username || 'GitHub Profile'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : null}
        </div>

        {/* Loading State */}
        {state.status === 'loading' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className={`glass-panel brutal-card rounded-2xl p-6 animate-pulse ${
                  item === 1 ? 'lg:col-span-8 h-60' : item === 2 ? 'lg:col-span-4 h-60' : 'lg:col-span-12 h-48'
                }`}
              >
                <div className="h-4 w-40 rounded bg-white/10 mb-4" />
                <div className="h-24 w-full rounded-xl bg-white/[0.04]" />
              </div>
            ))}
          </div>
        )}

        {/* Graceful Fallback UI (Unconfigured, Error, Rate Limit, Not Found) */}
        {(state.status === 'unconfigured' ||
          state.status === 'error' ||
          state.status === 'rate_limited' ||
          state.status === 'not_found') && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.24 }}
            className="glass-panel brutal-card rounded-2xl p-6 sm:p-8 border border-white/15"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-cyan-neon/35 bg-cyan-neon/10 font-mono text-xs text-cyan-neon">
                  {state.status === 'unconfigured' ? (
                    <Terminal className="w-3.5 h-3.5" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {state.status === 'unconfigured'
                      ? 'GITHUB HANDLE PENDING CONFIGURATION'
                      : 'LIVE API FALLBACK ACTIVE'}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white">
                  {state.status === 'unconfigured'
                    ? 'Connect your verified GitHub username to activate live telemetry'
                    : 'Live GitHub API response is currently unavailable'}
                </h3>

                <p className="text-sm text-muted-400 leading-relaxed max-w-2xl">
                  {state.status === 'unconfigured'
                    ? 'To keep repository links and statistics 100% authentic without synthetic activity data, set VITE_GITHUB_USERNAME (and VITE_GITHUB_URL) inside your .env file. Once configured, this Bento grid automatically renders your public contribution heatmap, language split, repositories, and latest events.'
                    : state.message}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {state.status !== 'unconfigured' && (
                    <button
                      type="button"
                      onClick={() => setReloadKey((k) => k + 1)}
                      data-cursor="interactive"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-lime-neon/45 bg-lime-neon/10 text-lime-neon font-mono text-xs font-semibold hover:bg-lime-neon hover:text-obsidian transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retry GitHub API</span>
                    </button>
                  )}

                  {profileUrl && (
                    <a
                      href={profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="interactive"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-charcoal-900 text-white font-mono text-xs hover:border-cyan-neon/60 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Open GitHub Profile Directly</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4 rounded-xl border border-white/10 bg-charcoal-950/85 p-5 font-mono text-xs space-y-2.5">
                <p className="text-lime-neon font-semibold">// .env setup</p>
                <p className="text-zinc-300 break-all">VITE_GITHUB_USERNAME=your-handle</p>
                <p className="text-zinc-300 break-all">
                  VITE_GITHUB_URL=https://github.com/your-handle
                </p>
                <p className="text-muted-500 pt-1">
                  Renders live repositories, real language counts, and public event heatmaps.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Live GitHub API Data View */}
        {state.status === 'ready' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Contribution / Activity Heatmap Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.24 }}
              className="lg:col-span-8 glass-panel brutal-card rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-lime-neon">
                    12-Week Public Activity Heatmap
                  </span>
                  <h3 className="font-display text-lg font-bold text-white mt-0.5">
                    {state.calendar.totalEventsInWindow} Public Events Logged Recently
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-400">
                  <span>Less</span>
                  <span className="h-3 w-3 rounded-sm border bg-charcoal-850 border-white/10" />
                  <span className="h-3 w-3 rounded-sm border bg-lime-neon/25 border-lime-neon/30" />
                  <span className="h-3 w-3 rounded-sm border bg-lime-neon/55 border-lime-neon/50" />
                  <span className="h-3 w-3 rounded-sm border bg-lime-neon border-lime-neon" />
                  <span>More</span>
                </div>
              </div>

              <div className="overflow-x-auto pb-2">
                <div className="inline-flex gap-1.5 min-w-full justify-between">
                  {columns.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1.5">
                      {week.map((day) => (
                        <div
                          key={day.date}
                          title={`${day.date}: ${day.count} public event${day.count === 1 ? '' : 's'}`}
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-[3px] border transition-transform hover:scale-125 ${getHeatCellClass(
                            day.count
                          )}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-muted-400">
                <span>
                  Public Repos: <strong className="text-white">{state.profile.publicRepos}</strong>
                </span>
                <span>
                  Followers: <strong className="text-white">{state.profile.followers}</strong>
                </span>
                <span>Source: GitHub Public Events API</span>
              </div>
            </motion.div>

            {/* Most Used Languages (Live API Aggregation) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.24, delay: 0.03 }}
              className="lg:col-span-4 glass-panel brutal-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-neon">
                      Repository Breakdown
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mt-0.5">
                      Most-Used Languages
                    </h3>
                  </div>
                  <Code2 className="w-5 h-5 text-cyan-neon" />
                </div>

                {state.languages.length > 0 ? (
                  <>
                    {/* Stacked ratio bar */}
                    <div className="h-3 w-full rounded-full overflow-hidden flex bg-charcoal-950 border border-white/10 mb-5">
                      {state.languages.map((lang) => (
                        <div
                          key={lang.name}
                          style={{
                            width: `${Math.max(lang.percentage, 4)}%`,
                            backgroundColor: lang.color,
                          }}
                          title={`${lang.name}: ${lang.percentage}% (${lang.repoCount} repos)`}
                        />
                      ))}
                    </div>

                    <ul className="space-y-3">
                      {state.languages.map((lang) => (
                        <li key={lang.name} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: lang.color }}
                            />
                            <span className="font-medium text-zinc-200">{lang.name}</span>
                          </div>
                          <span className="font-mono text-muted-400">
                            {lang.repoCount} repo{lang.repoCount > 1 ? 's' : ''} ({lang.percentage}%)
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="text-xs text-muted-400">
                    No public non-fork repository language metadata detected yet.
                  </p>
                )}
              </div>
            </motion.div>

            {/* Public Repositories */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.24, delay: 0.05 }}
              className="lg:col-span-7 glass-panel brutal-card rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-bold text-white">
                  Public Repositories
                </h3>
                <span className="font-mono text-xs text-muted-400">Top {state.topRepos.length}</span>
              </div>

              {state.topRepos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {state.topRepos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="interactive"
                      className="group rounded-xl border border-white/10 bg-charcoal-950/75 p-4 hover:border-lime-neon/50 transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-white group-hover:text-lime-neon truncate">
                          {repo.name}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-muted-500 group-hover:text-lime-neon shrink-0" />
                      </div>
                      <p className="mt-1.5 text-xs text-muted-400 line-clamp-2 min-h-[2rem]">
                        {repo.description || 'Repository source hosted on GitHub.'}
                      </p>
                      <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-muted-400">
                        {repo.language && (
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: getLanguageColor(repo.language) }}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3 h-3 text-lime-neon" />
                          {repo.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitBranch className="w-3 h-3 text-cyan-neon" />
                          {repo.forks}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-400">No public repositories available yet.</p>
              )}
            </motion.div>

            {/* Latest Activity Feed */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.24, delay: 0.07 }}
              className="lg:col-span-5 glass-panel brutal-card rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-bold text-white">Latest Activity</h3>
                <Activity className="w-4 h-4 text-lime-neon" />
              </div>

              {state.latestEvents.length > 0 ? (
                <ul className="space-y-3">
                  {state.latestEvents.map((ev) => (
                    <li
                      key={ev.id}
                      className="rounded-xl border border-white/10 bg-charcoal-950/75 px-3.5 py-2.5 flex items-start justify-between gap-3"
                    >
                      <p className="text-xs text-zinc-200 leading-relaxed">{ev.description}</p>
                      <span className="font-mono text-[10px] text-muted-400 shrink-0 mt-0.5">
                        {formatRelativeDate(ev.createdAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-400">
                  No recent public events logged in the current API window.
                </p>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
