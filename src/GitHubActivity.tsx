import { useEffect, useState } from 'react';
import { GitFork, Github, Star } from 'lucide-react';
import snapshot from './contributions.json';
import { personal } from './data';
import { External, mono, panel, Section } from './ui';

type Repository = { name: string; description: string | null; language: string | null; html_url: string; stargazers_count: number; forks_count: number; fork: boolean };
type Feed = { state: 'loading' | 'ready' | 'error'; repos: Repository[] };
let cache: { until: number; repos: Repository[] } | undefined;
const colors = ['var(--raised)', '#324d79', '#3a68ac', '#5796f5', '#8bbdff'];

function Calendar() {
  const levels = [...snapshot.levels].map(Number);
  const cols = Math.ceil(levels.length / 7);
  const gap = 4, size = 12, stride = size + gap;
  return <div className={`${panel} min-w-0 p-4 sm:p-5`}>
    <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-xl font-bold">Contribution calendar</h3><span className={`${mono} text-accent`}>GitHub snapshot</span></div>
    <p className="mt-2 text-sm text-muted">{snapshot.start} – {snapshot.end} · Public contribution intensity</p>
    <svg className="mt-4 block w-full" viewBox={`0 0 ${cols * stride} ${7 * stride}`} role="img" aria-label={`Actual public GitHub contribution calendar from ${snapshot.start} through ${snapshot.end}; visit GitHub for accessible daily details`}>
      {levels.map((level, i) => {
        const day = new Date(Date.parse(`${snapshot.start}T00:00:00Z`) + i * 86400000).toISOString().slice(0, 10);
        return <rect key={day} x={Math.floor(i / 7) * stride} y={(i % 7) * stride} width={size} height={size} rx={2} fill={colors[level]}><title>{day}: GitHub intensity {level} of 4</title></rect>;
      })}
    </svg>
    <div className="mt-3 flex flex-wrap items-center justify-end gap-2 text-sm text-muted">Less {colors.map(color => <span key={color} aria-hidden="true" className="size-3 rounded-xs border border-line" style={{ background: color }} />)} More</div>
  </div>;
}

export default function GitHubActivity() {
  const [feed, setFeed] = useState<Feed>({ state: 'loading', repos: [] });
  useEffect(() => {
    if (cache && Date.now() < cache.until) { setFeed({ state: 'ready', repos: cache.repos }); return; }
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    let mounted = true;
    fetch(`https://api.github.com/users/${personal.githubUser}/repos?sort=updated&per_page=30`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('GitHub unavailable');
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error('Invalid feed');
        const repos = (data as Repository[]).filter(repo => !repo.fork && repo.name !== personal.githubUser).slice(0, 4);
        cache = { repos, until: Date.now() + 300000 };
        if (mounted) setFeed({ state: 'ready', repos });
      }).catch(() => { if (mounted) setFeed({ state: 'error', repos: [] }); }).finally(() => window.clearTimeout(timeout));
    return () => { mounted = false; controller.abort(); window.clearTimeout(timeout); };
  }, []);
  return <Section id="github" n="09" label="Open source profile" title="GitHub developer activity">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted">Public projects and repository stats for <span className="font-mono text-accent">@{personal.githubUser}</span>.</p><External href={personal.github}><Github size={17} /> GitHub profile</External></div>
    <Calendar />
    {feed.state === 'loading' && <div role="status" className="mt-4 grid gap-3 sm:grid-cols-2"><span className="sr-only">Loading GitHub repositories…</span>{[0, 1].map(i => <div aria-hidden="true" key={i} className={`${panel} h-24 animate-pulse`} />)}</div>}
    {feed.state !== 'loading' && !feed.repos.length && <p role="status" className={`${panel} mt-4 p-5 text-sm text-muted`}>{feed.state === 'error' ? 'GitHub’s repository feed is unavailable right now.' : 'No public repositories were returned.'} Browse the profile directly for the latest activity.</p>}
    <div className="mt-4 grid gap-3 sm:grid-cols-2">{feed.repos.map(repo => <article key={repo.name} className={`${panel} min-w-0 p-4`}><h3 className="font-display text-lg font-bold break-words"><a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-accent hover:underline">{repo.name}</a></h3><p className="text-sm text-muted">{repo.description || 'No description provided on GitHub.'}</p><p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted">{repo.language && <span>{repo.language}</span>}<span className="inline-flex items-center gap-1"><Star size={15} /> {repo.stargazers_count} stars</span><span className="inline-flex items-center gap-1"><GitFork size={15} /> {repo.forks_count} forks</span></p></article>)}</div>
  </Section>;
}
