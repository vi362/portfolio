export const stages = [
  ['Confirm the incident', 'Verify the alert against user-facing requests; identify the affected APIs and services, then assign severity based on impact.'],
  ['Investigate recent changes', 'Compare the first failure against deployments, configuration changes, database migrations, and infrastructure events.'],
  ['Analyze application logs', 'Use correlation IDs to join application logs and traces. Group exceptions, stack traces, and HTTP status codes to find patterns.'],
  ['Verify infrastructure health', 'Check CPU, memory, disk, network connectivity, containers, and server health; compare them with a normal baseline.'],
  ['Investigate database health', 'Check connectivity, connection pool saturation, slow queries, locks, deadlocks, and replication health.'],
  ['Check Redis and caching', 'Confirm availability and measure hit ratio, misses, latency, memory, and recent cache invalidation behavior.'],
  ['Investigate external dependencies', 'Check third-party APIs, payment gateways, authentication providers, timeout rates, and circuit breaker state.'],
  ['Analyze traffic patterns', 'Compare volume by client and route. Look for bot traffic, retry storms, request amplification, and rate-limit failures.'],
  ['Determine the blast radius', 'Map impacted services, dependencies, user groups, and downstream failures. Record which paths still work.'],
  ['Choose the recovery strategy', 'Pick a safe rollback, restart, connectivity restore, or feature disablement. Verify recovery with real request paths and metrics.'],
];
export const scenarios = [
  ['Deployment causes HTTP 500 errors', 'A new release fails on a previously working API.', '5xx rise after rollout; new-version pods report exceptions.', 'Compare canary and stable traces and review config, migrations, and dependency updates.', 'Incompatible migration, missing config, or runtime exception.', 'Pause rollout; revert only if the schema is compatible.', 'Add contract tests, canary checks, and backwards-compatible migrations.'],
  ['Application slowdown despite healthy servers', 'Requests slow down without a CPU or memory alert.', 'Higher p95 and longer connection acquisition times.', 'Compare downstream spans; check query plans, pool waits, locks, and cache misses.', 'Slow database queries, pool exhaustion, caching inefficiency, or external latency.', 'Shed optional load, tighten timeouts, and isolate the slow path.', 'Set latency budgets, watch pool saturation, and test with realistic workloads.'],
  ['CPU utilization reaches 100%', 'A service runs at its CPU limit under load.', 'Throttling, rising queues, and slower responses.', 'Compare traffic and recent releases. Use a bounded profile to distinguish loops, contention, and expensive algorithms.', 'Infinite loop, excessive concurrency, thread contention, or a traffic spike.', 'Throttle excess traffic or roll back a related change; scale only where it helps.', 'Use load tests, bounded concurrency, and CPU saturation alerts.'],
  ['Database outage', 'The application cannot reach its primary datastore reliably.', 'Connection failures and failed or delayed writes.', 'Check routing, resource pressure, connection limits, and replica health.', 'Connectivity fault, exhausted resources, or failed failover.', 'Use the documented failover procedure and verify consistency before restoring writes.', 'Exercise restore drills and document recovery objectives.'],
  ['Redis failure and database overload', 'Cache misses rise and shift demand to the database.', 'Hit ratio collapses; DB pool waits and request latency increase.', 'Compare Redis health and memory with evictions, cache misses, and downstream load.', 'Unavailable cache, missing fallback, or simultaneous key expiry.', 'Bound origin concurrency and serve safe stale results where appropriate.', 'Use TTL jitter, request coalescing, and tested degraded behavior.'],
];
export const rca = [
  ['Severity & impact', 'Illustrative SEV-2: read requests returned HTTP 500 for a subset of users. Writes and other routes were not affected.'],
  ['10:02–10:06 UTC · Detect and scope', 'A synthetic check alerts at 10:02. API metrics show requests to one route failing only on the new version; the responder checks user impact and pauses rollout.'],
  ['10:07–10:14 UTC · Investigate', 'Correlated logs show a missing-column error. Release review shows the new binary expects a column before the rollout executes its additive migration.'],
  ['Root cause & contributing factors', 'Deployment order was not enforced. The readiness check did not cover the affected query, and pre-production already had the new schema.'],
  ['10:15–10:21 UTC · Mitigate and verify', 'Roll back the application to its compatible version. Check synthetic probes, error rates, and representative user requests before closing the incident.'],
  ['Preventive actions', 'Apply additive schema changes first, test against both schema versions, and gate rollout on a canary running realistic reads.'],
  ['Monitoring improvements', 'Add a route-level error budget alert, richer deployment annotations, and a database dependency probe.'],
];
export const security = [
  ['Server-side validation', 'Validate request DTOs with Jakarta Bean Validation. Check size, format, and domain rules at service boundaries; return a consistent error envelope without sensitive values.'],
  ['API rate limiting', 'Use Bucket4j or Redis-backed counters where appropriate. Bound login and OTP requests per account and client, return 429 with a retry policy, and monitor rejection rates.'],
  ['Secure password hashing', 'Use a maintained Argon2id or BCrypt password encoder with a unique salt and deployment-appropriate parameters. Never store plaintext passwords.'],
  ['Authentication errors', 'Return a generic authentication error for unknown users and incorrect credentials. Keep diagnostics in restricted logs and avoid account enumeration.'],
  ['Authentication and authorization', 'Use Spring Security and a trusted OAuth 2.0 / OpenID Connect provider where appropriate. Validate JWT signatures with the established library as well as issuer, audience, and expiry. Enforce RBAC and resource ownership server-side.'],
  ['Database and transport protection', 'Parameterize SQL; restrict database credentials to needed operations. Require HTTPS, use secure HTTP headers, narrow CORS to needed origins, and apply CSRF protection when using browser credentials.'],
  ['Secrets, uploads, and dependencies', 'Load deployment configuration externally and keep credentials in a managed secret store. Bound file size and validate type server-side; isolate storage and scan files. Scan dependencies and regularly test database backup recovery.'],
];
export const audit = ['Server-side input validation', 'Authentication and authorization', 'Secure password hashing', 'Login and OTP rate limiting', 'Secure API responses', 'SQL injection prevention', 'Secrets management', 'Database access security', 'HTTPS enforcement', 'Dependency vulnerability scanning'];
export const fundamentals = [
  ['API & controller', 'Define predictable REST resources and OpenAPI contracts. Validate DTOs, map exceptions centrally, and apply bounded pagination and stable sorting.'],
  ['Service & security', 'Separate Spring Boot controllers from business services. A modular monolith is a useful starting point; split into microservices when deployment or ownership needs justify the added complexity. Use Spring Security for authorization and configured JWT validation.'],
  ['Persistence & relationships', 'Map one-to-many relationships such as Order → OrderItem with JPA / Hibernate. Model transaction boundaries explicitly and index according to actual query patterns.'],
  ['Cache & events', 'Choose Redis keys, TTLs, and invalidation by access pattern. Publish Kafka events only for useful asynchronous work; handle duplicate delivery and make downstream consumers idempotent. Bound synchronous service-to-service calls with timeouts.'],
];
export const observability = [
  ['Prometheus', 'Scrapes metrics and evaluates time-series alert rules.'],
  ['Grafana', 'Displays dashboards across metrics, logs, and traces.'],
  ['Spring Boot Actuator', 'Exposes health information and operational endpoints; restrict access to sensitive endpoints.'],
  ['Micrometer', 'Instruments JVM and application metrics through vendor-neutral interfaces.'],
  ['OpenTelemetry', 'Collects and propagates telemetry across services and dependencies.'],
  ['ELK Stack', 'Centralizes application logs for search and correlation.'],
  ['AWS CloudWatch', 'Collects cloud logs and metrics and drives alarms.'],
];
