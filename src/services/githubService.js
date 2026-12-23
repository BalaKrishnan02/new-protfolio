const GITHUB_API_BASE = 'https://api.github.com';

const LANGUAGE_COLORS = {
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Python: '#3776AB',
  Java: '#ED8B00',
  HTML: '#E34F26',
  CSS: '#1572B6',
  SQL: '#00F0FF',
  C: '#A8B9CC',
  'C++': '#00599C',
  Shell: '#89E051',
};

export function getLanguageColor(language) {
  return LANGUAGE_COLORS[language] || '#9BA3B4';
}

function buildRecentActivityCalendar(events) {
  // Build an exact 12-week (84-day) daily matrix strictly from live public event dates.
  // Never injects fabricated or random counts.
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const countsByDate = new Map();
  for (const ev of events) {
    if (!ev.created_at) continue;
    const key = ev.created_at.slice(0, 10);
    countsByDate.set(key, (countsByDate.get(key) || 0) + 1);
  }

  const days = [];
  for (let i = 83; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const count = countsByDate.get(iso) || 0;
    days.push({ date: iso, count });
  }

  return {
    days,
    totalEventsInWindow: events.length,
  };
}

function formatEventDescription(event) {
  const repoName = event.repo?.name || 'repository';
  switch (event.type) {
    case 'PushEvent': {
      const commitCount = event.payload?.commits?.length || 1;
      return `Pushed ${commitCount} commit${commitCount > 1 ? 's' : ''} to ${repoName}`;
    }
    case 'CreateEvent':
      return `Created ${event.payload?.ref_type || 'resource'} in ${repoName}`;
    case 'PullRequestEvent':
      return `${event.payload?.action || 'Updated'} pull request in ${repoName}`;
    case 'IssuesEvent':
      return `${event.payload?.action || 'Updated'} issue in ${repoName}`;
    case 'WatchEvent':
      return `Starred ${repoName}`;
    case 'ForkEvent':
      return `Forked ${repoName}`;
    default:
      return `${event.type?.replace('Event', '') || 'Activity'} on ${repoName}`;
  }
}

export async function fetchGitHubActivity(username, signal) {
  if (!username) {
    return { status: 'unconfigured' };
  }

  const headers = {
    Accept: 'application/vnd.github+json',
  };

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`${GITHUB_API_BASE}/users/${encodeURIComponent(username)}`, { headers, signal }),
      fetch(
        `${GITHUB_API_BASE}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
        { headers, signal }
      ),
      fetch(
        `${GITHUB_API_BASE}/users/${encodeURIComponent(username)}/events/public?per_page=100`,
        { headers, signal }
      ),
    ]);

    if (userRes.status === 403 || userRes.status === 429) {
      return {
        status: 'rate_limited',
        message: 'GitHub public API rate limit reached. Open the GitHub profile directly.',
      };
    }

    if (userRes.status === 404) {
      return {
        status: 'not_found',
        message: `GitHub user "${username}" was not found.`,
      };
    }

    if (!userRes.ok) {
      throw new Error(`GitHub API error (${userRes.status})`);
    }

    const user = await userRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];
    const events = eventsRes.ok ? await eventsRes.json() : [];

    // Aggregate language distribution strictly from live non-fork public repositories
    const langCounts = new Map();
    const ownRepos = Array.isArray(repos) ? repos.filter((repo) => !repo.fork) : [];
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
      }
    }

    const totalLangRepos = Array.from(langCounts.values()).reduce((sum, n) => sum + n, 0);
    const languages = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, repoCount]) => ({
        name,
        repoCount,
        percentage: totalLangRepos > 0 ? Math.round((repoCount / totalLangRepos) * 100) : 0,
        color: getLanguageColor(name),
      }));

    const topRepos = ownRepos
      .slice()
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, 6)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        htmlUrl: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.pushed_at,
      }));

    const latestEvents = (Array.isArray(events) ? events : []).slice(0, 6).map((ev) => ({
      id: ev.id,
      type: ev.type,
      description: formatEventDescription(ev),
      repoName: ev.repo?.name || '',
      createdAt: ev.created_at,
    }));

    const calendar = buildRecentActivityCalendar(Array.isArray(events) ? events : []);

    return {
      status: 'ready',
      profile: {
        login: user.login,
        name: user.name || user.login,
        avatarUrl: user.avatar_url,
        htmlUrl: user.html_url,
        bio: user.bio,
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
      },
      languages,
      topRepos,
      latestEvents,
      calendar,
    };
  } catch (error) {
    if (error.name === 'AbortError') {
      return { status: 'aborted' };
    }
    return {
      status: 'error',
      message: error.message || 'Unable to load live GitHub data right now.',
    };
  }
}
