import { useState } from 'react';
import { Activity, ArrowRight, Check, ClipboardCheck, Code2, Database, GitBranch, Layers3, RotateCcw, Server, ShieldCheck } from 'lucide-react';
import { audit, fundamentals, observability, rca, scenarios, security, stages } from './engineering-data';
import { button, Disclosure, Filters, mono, panel, Section } from './ui';

const areas = ['Production Reliability', 'Incident Debugging', 'Backend Security', 'Monitoring & Observability', 'Security Audit'];
const architectureIcons = [Code2, Server, Database, GitBranch];
const heading = 'font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-bold tracking-tight';

function Architecture() {
  const [node, setNode] = useState(0);
  return <div className={`${panel} p-4 sm:p-6`}>
    <p className={`${mono} text-accent`}>REFERENCE ARCHITECTURE</p>
    <h3 className={`${heading} mt-2`}>How a Spring Boot request moves through the system</h3>
    <p className="mt-2 text-sm text-muted">An illustrative design for study, not a deployed application. Select a layer to see its responsibilities.</p>
    <div role="group" aria-label="Architecture layers" className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {fundamentals.map(([name], i) => {
        const Icon = architectureIcons[i];
        return <button key={name} aria-pressed={node === i} className={`${button} min-w-0 justify-between text-left ${node === i ? 'border-accent/60 bg-raised text-accent' : ''}`} onClick={() => setNode(i)}><Icon className="shrink-0" size={19} />{name}{i < 3 && <ArrowRight className="shrink-0" size={15} />}</button>;
      })}
    </div>
    <div aria-live="polite" className="mt-4 rounded-lg border border-line bg-page p-4"><h4 className="font-semibold">{fundamentals[node][0]}</h4><p className="mt-1 text-sm leading-relaxed text-muted">{fundamentals[node][1]}</p></div>
    <div className="mt-4 grid gap-3 lg:grid-cols-2">
      <Disclosure title="Java example: server-side validation"><pre className="whitespace-pre-wrap break-words text-sm"><code>{`public record CreateOrderRequest(\n    @NotNull UUID customerId,\n    @Min(1) @Max(50) int quantity\n) {}\n\n// Use @Valid on the controller request body.\n// Validate ownership in the service layer.`}</code></pre></Disclosure>
      <Disclosure title="Database relationship: order and line items"><p className="font-mono text-accent">Customer (1) → (many) Order<br />Order (1) → (many) OrderItem</p><p className="mt-2">The order item owns the foreign key. Use a transaction for writes spanning the order and its items; review generated queries before adding indexes.</p></Disclosure>
    </div>
    <a href="#projects" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">Compare with documented portfolio projects <ArrowRight size={16} /></a>
  </div>;
}

function Reliability() {
  return <div className="grid gap-5">
    <Architecture />
    <div className={`${panel} grid gap-4 p-4 sm:p-6`}>
      <h3 className={heading}>Reliability starts before the incident</h3>
      <div className="grid gap-3 md:grid-cols-3">{[
        ['Define service objectives', 'Start with user-visible availability and latency. Decide what is measured, the target, and the window before setting alerts.'],
        ['Contain and communicate', 'Assign an incident lead, scope user impact, and keep responders aligned on the next check and mitigation.'],
        ['Verify and learn', 'Confirm recovery through user journeys, document the root cause, and give follow-up actions an owner.'],
      ].map(([title, info]) => <article key={title} className="rounded-lg border border-line bg-page p-4"><h4 className="font-semibold text-accent">{title}</h4><p className="mt-2 text-sm leading-relaxed text-muted">{info}</p></article>)}</div>
    </div>
  </div>;
}

function Incidents() {
  const [stage, setStage] = useState<number | null>(0);
  const [reviewed, setReviewed] = useState<Set<number>>(new Set());
  return <div className="grid gap-5">
    <div className={`${panel} p-4 sm:p-6`}>
      <p className={`${mono} text-accent`}>INCIDENT RESPONSE PLAYBOOK</p>
      <h3 className={`${heading} mt-2`}>Production Incident Debugging: What Happens When Production Goes Down?</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">Confirm impact, communicate scope, gather evidence, and choose the lowest-risk mitigation. This playbook is a walkthrough, not a report of a personal production incident.</p>
      <p className="mt-3 text-sm text-accent" role="status">{reviewed.size} of {stages.length} stages reviewed</p>
      <ol className="mt-4 ml-2 grid gap-2 border-l border-line pl-5">
        {stages.map(([label, detail], i) => <li key={label} className="relative rounded-lg border border-line bg-page before:absolute before:top-[21px] before:-left-[26px] before:size-2.5 before:rounded-full before:border before:border-accent before:bg-panel">
          <button type="button" aria-expanded={stage === i} aria-controls={`stage-${i}`} onClick={() => setStage(stage === i ? null : i)} className="flex min-h-12 w-full flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-raised"><span><span className="mr-2 font-mono text-accent">{String(i + 1).padStart(2, '0')}</span>{label}</span><span className={`rounded bg-raised px-2 py-0.5 text-xs ${reviewed.has(i) ? 'text-success' : 'text-muted'}`}>{reviewed.has(i) ? 'Reviewed' : i === 9 ? 'Recovery' : 'Diagnosis'}</span></button>
          <div id={`stage-${i}`} hidden={stage !== i} className="border-t border-line p-3"><p className="text-sm leading-relaxed text-muted">{detail}</p><button type="button" className={`${button} mt-3`} aria-pressed={reviewed.has(i)} onClick={() => setReviewed(previous => { const next = new Set(previous); if (next.has(i)) next.delete(i); else next.add(i); return next; })}><Check size={16} />{reviewed.has(i) ? 'Reviewed · undo' : 'Mark reviewed'}</button></div>
        </li>)}
      </ol>
    </div>
    <div className={`${panel} p-4 sm:p-6`}>
      <h3 className={heading}>Illustrative production failure scenarios</h3>
      <p className="mt-2 text-sm text-muted">Fictional engineering cases, not employment or personal incident history.</p>
      <div className="mt-4 grid gap-2">{scenarios.map(([title, ...details]) => <Disclosure key={title} title={title}><dl className="grid gap-3 sm:grid-cols-2">{['Problem', 'Symptoms', 'Investigation', 'Possible root causes', 'Immediate mitigation', 'Long-term prevention'].map((label, i) => <div key={label}><dt className="font-semibold text-ink">{label}</dt><dd>{details[i]}</dd></div>)}</dl></Disclosure>)}</div>
    </div>
    <div className={`${panel} p-4 sm:p-6`}>
      <h3 className={heading}>Root cause analysis</h3><p className="my-3 text-sm text-muted">Illustrative report · All times and incident details below are fictional.</p>
      <Disclosure title="Incident: HTTP 500 Errors Following an Application Deployment"><dl className="grid gap-4">{rca.map(([title, detail]) => <div key={title}><dt className="font-semibold text-ink">{title}</dt><dd className="mt-1">{detail}</dd></div>)}</dl></Disclosure>
    </div>
  </div>;
}

function Security() {
  return <div className={`${panel} p-4 sm:p-6`}>
    <div className="grid size-12 place-items-center rounded-xl border border-accent/35 bg-accent/10 text-accent"><ShieldCheck size={25} /></div>
    <h3 className={`${heading} mt-3`}>Secure Backend Development: Security by Design</h3>
    <p className="mt-2 text-sm text-muted">Defensive engineering practices and a reference authentication and authorization flow.</p>
    <ol aria-label="Authentication flow" className="my-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{['Client authenticates with identity provider', 'Client sends a token over HTTPS', 'API validates token and claims', 'Service checks role and resource ownership'].map((item, i) => <li key={item} className="rounded-lg border border-line bg-page p-3 text-sm"><span className="mr-2 font-mono text-accent">{i + 1}.</span>{item}</li>)}</ol>
    <div className="grid gap-2">{security.map(([title, detail]) => <Disclosure title={title} key={title}>{detail}</Disclosure>)}</div>
  </div>;
}

type Metric = readonly [name: string, unit: string, baseline: number, spread: number];
const categories: Record<string, readonly Metric[]> = {
  Application: [['Request rate', 'req/min', 320, 110], ['Error rate', '%', .31, .18], ['Response latency', 'ms', 146, 45]],
  Infrastructure: [['CPU utilization', '%', 48, 17], ['Memory usage', '%', 61, 9], ['Disk usage', '%', 42, 4], ['Network traffic', 'MB/s', 13, 6]],
  Database: [['Connection pool utilization', '%', 54, 21], ['Query execution time', 'ms', 22, 12], ['Replication lag', 'ms', 110, 54]],
  Cache: [['Cache hit ratio', '%', 92, 5], ['Redis latency', 'ms', 2.5, 1], ['Redis memory usage', 'MB', 186, 32]],
  Business: [['Orders', '/ bucket', 24, 12], ['Payments', '/ bucket', 19, 9], ['Logins', '/ bucket', 68, 25]],
};
const ranges = ['1h', '6h', '24h'];
const wave = [1, 3, -1, 6, 7, 4, -2, 3, 4, 6, 1, -4, -3, 3, 0, 7, 4, 8];
const fmt = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
function series(metric: Metric, range: string, offset: number) {
  const bucket = ranges.indexOf(range);
  return wave.map((_, i) => Math.max(0, metric[2] + (wave[(i + bucket * 4 + offset * 2) % wave.length] - 3 + bucket * .4) * metric[3] / 6));
}

function Monitoring() {
  const [category, setCategory] = useState('Application');
  const [range, setRange] = useState('1h');
  const [selected, setSelected] = useState(0);
  const cards = categories[category];
  const metric = cards[selected];
  const data = series(metric, range, selected);
  const max = Math.max(...data) * 1.12;
  const coords = data.map((val, i) => [60 + i * 34, 145 - val / max * 127]);
  return <div className={`${panel} p-4 sm:p-6`}>
    <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className={heading}>Monitoring & observability</h3><p className="mt-2 text-sm text-muted">A dashboard walkthrough using illustrative sample data. No live systems are connected.</p></div><span className="inline-flex items-center gap-2 rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 text-xs text-accent"><Activity size={14} /> Sample data</span></div>
    <div className="mt-5 flex flex-wrap justify-between gap-3"><Filters items={Object.keys(categories)} selected={category} onSelect={value => { setCategory(value); setSelected(0); }} label="Metric category" /><Filters items={ranges} selected={range} onSelect={setRange} label="Time range" /></div>
    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{cards.map((card, index) => <button key={card[0]} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)} className={`${panel} animate-arrive p-3 text-left transition hover:border-accent ${index === selected ? 'border-accent/60 bg-raised' : 'bg-page'}`}><span className="block text-sm text-muted">{card[0]}</span><span className="font-display text-2xl font-bold">{fmt.format(series(card, range, index).at(-1) ?? 0)} <span className="text-sm font-medium text-accent">{card[1]}</span></span></button>)}</div>
    <div className="mt-4 grid gap-3 lg:grid-cols-[1.55fr_1fr]">
      <div className={`${panel} min-w-0 bg-page p-4`}>
        <h4 className="font-semibold">{metric[0]} · {range} trend</h4>
        <svg viewBox="0 0 660 160" aria-label={`${metric[0]}, last ${range} sample series, minimum ${fmt.format(Math.min(...data))}, maximum ${fmt.format(Math.max(...data))} ${metric[1]}`} role="img" className="mt-3 w-full overflow-visible">
          {[0, .25, .5, .75, 1].map(fraction => <line key={fraction} x1="58" y1={145 - fraction * 127} x2="646" y2={145 - fraction * 127} stroke="var(--line)" />)}
          <polygon points={`60,145 ${coords.map(pair => pair.join(',')).join(' ')} ${coords.at(-1)?.[0]},145`} fill="var(--accent)" opacity=".12" />
          <polyline points={coords.map(pair => pair.join(',')).join(' ')} fill="none" stroke="var(--accent)" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
        <p aria-live="polite" className="text-sm text-muted">Sample range: {fmt.format(Math.min(...data))} to {fmt.format(Math.max(...data))} {metric[1]}</p>
      </div>
      <div className={`${panel} min-w-0 bg-page p-4`}><h4 className="font-semibold">Latest six buckets</h4><div role="list" aria-label={`Latest six samples in ${metric[1]}`} className="mt-3 grid gap-2">{data.slice(-6).map((val, i) => <div role="listitem" key={i} className="grid grid-cols-[1.3rem_1fr_auto] items-center gap-2 text-sm text-muted"><span>{i + 1}</span><span className="h-2 overflow-hidden rounded-full bg-raised"><span className="block h-full rounded-full bg-accent transition-[width]" style={{ width: `${val / max * 100}%` }} /></span><span>{fmt.format(val)}</span></div>)}</div></div>
    </div>
    <div className="mt-5 grid gap-2 sm:grid-cols-2">{observability.map(([title, detail]) => <Disclosure title={title} key={title}>{detail}</Disclosure>)}</div>
  </div>;
}

function Audit() {
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const count = marked.size, percentage = Math.round(count / audit.length * 100);
  return <div className={`${panel} p-4 sm:p-6`}>
    <div className="flex flex-wrap justify-between gap-3"><div><ClipboardCheck className="mb-2 text-accent" size={26} /><h3 className={heading}>Backend Security Pre-Launch Audit</h3><p className="mt-2 text-sm text-muted">A personal walkthrough. Progress is kept in this page only; it is not saved or shared.</p></div><button type="button" className={`${button} self-start disabled:cursor-not-allowed disabled:border-line disabled:text-muted`} onClick={() => setMarked(new Set())} disabled={!count}><RotateCcw size={16} /> Reset checklist</button></div>
    <div aria-live="polite" className="mt-5 flex flex-wrap justify-between gap-2 text-sm font-medium"><span>{count} of {audit.length} complete · {audit.length - count} remaining</span><span className="text-accent">{percentage}%</span></div>
    <div role="progressbar" aria-label="Checklist completion" aria-valuenow={percentage} className="mt-2 h-2 overflow-hidden rounded-full bg-raised"><div className="h-full rounded-full bg-accent-fill transition-[width] duration-250" style={{ width: `${percentage}%` }} /></div>
    <div className="mt-4 grid gap-2 sm:grid-cols-2">{audit.map(item => <label key={item} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-line bg-page p-3 text-sm has-checked:border-success/60"><input type="checkbox" className="size-5 shrink-0 accent-accent-fill" checked={marked.has(item)} onChange={() => setMarked(previous => { const next = new Set(previous); if (next.has(item)) next.delete(item); else next.add(item); return next; })} />{item}</label>)}</div>
    {count === audit.length && <p role="status" className="mt-4 flex items-center gap-2 text-sm font-semibold text-success"><Check size={17} /> All 10 checks complete. This is not a security certification.</p>}
  </div>;
}

export default function Engineering() {
  const [selected, setSelected] = useState(areas[0]);
  const Content = [Reliability, Incidents, Security, Monitoring, Audit][areas.indexOf(selected)];
  return <Section id="engineering" n="10" label="Engineering lab" title="Backend Engineering Showcase" intro="Interactive notes on architecture, incident response, security, and observability. The examples demonstrate concepts, not production systems I’ve operated.">
    <div className="mb-5 flex items-start gap-2 rounded-lg border border-accent/25 bg-accent/8 p-3 text-sm text-accent"><Layers3 size={17} className="mt-0.5 shrink-0" /><span>Study environment · Reference designs, fictional incidents, and sample telemetry</span></div>
    <Filters items={areas} selected={selected} onSelect={setSelected} label="Engineering topics" />
    <div key={selected} className="mt-4 animate-arrive"><Content /></div>
  </Section>;
}
