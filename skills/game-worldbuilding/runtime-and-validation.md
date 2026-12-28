# Runtime, networking, and validation

Use this reference for engine architecture, performance, multiplayer, external data, QA, and delivery. Keep systems as small as the player experience permits.

## Engine and project foundations

- Use the existing engine/runtime systems when they meet requirements. Scene graphs, ECS, object-oriented and data-oriented design, events, dependency injection, services, plugins, state machines, and modular architecture are choices with tradeoffs, not a checklist.
- Establish an asset/build pipeline with validation and reproducible settings. Use serialization deliberately for saves, configs, replays, and network state. Hot reload is a convenience, not a substitute for runtime testing.
- Keep frame-loop responsibilities clear: input, simulation, animation, audio, and rendering may update at different rates. Define coordinate spaces, units, origin strategy, save compatibility, and ownership boundaries before broadening scope.

## Performance and scale

- Set target frame time, memory/VRAM, load-time, and quality expectations from supported hardware. Profile CPU, GPU, memory, I/O, and frame pacing before optimization; FPS alone misses stutter and latency.
- Check culling (frustum, occlusion, distance, portals), LOD/HLOD, impostors, instancing, batching, draw calls, overdraw, texture compression/streaming, shader variants/warmup, and asynchronous loading as candidate tools. Test visual quality and state correctness at transitions.
- Object/memory pooling, job systems, task graphs, multithreading, data-oriented layouts, adaptive resolution, and dynamic resolution can add complexity. Use them only when measurements show the relevant bottleneck and verify thread safety and stable frame delivery.
- Streaming requires explicit budgets and fallback behavior. Test slow storage/network, repeated boundary crossings, failed/cancelled loads, memory pressure, and whether collision/navigation is ready when content becomes playable.
- Add telemetry only for a defined purpose, with privacy, retention, consent, and data minimization considered. Do not ship personal or sensitive data in logs.

## Multiplayer and persistent worlds

- Choose client-server, peer-to-peer, or offline architecture from the game and threat model. For competitive or valuable state, an authoritative server should validate outcomes; client prediction is for responsiveness, not authority.
- Replicate only necessary state. Snapshot interpolation, reconciliation, lag compensation, rollback, and dead reckoning each fit different movement/gameplay and latency constraints. Test jitter, loss, reconnect, host migration if applicable, and desync recovery.
- Define tick rate, bandwidth, interest management, matchmaking, session lifetime, and persistence needs from expected player counts and gameplay. Dedicated servers and instanced/persistent worlds have operating and cost implications.
- Anti-cheat is not a single feature; minimize trust in client claims, protect service interfaces, and avoid promising prevention. Design moderation/reporting and player safety where user-generated content or social interaction exists.

## Real-world integration and provenance

- GIS/maps, georeferenced terrain, weather feeds, METAR/TAF, ADS-B/AIS, telemetry, APIs, and digital-twin data require source/accuracy checks, coordinate and unit normalization, timestamp handling, rate limits, licensing, attribution, caching, and offline fallback.
- Treat remote input as untrusted: validate ranges and schemas, handle stale/missing/outlier data, set timeouts, and degrade gracefully. Keep provenance so generated, estimated, and externally measured information is distinguishable.
- Check current official provider terms and product permissions before shipping. Example service names in a reference are not endorsements or a license grant.

## Validation and production

- Write acceptance criteria for observable runtime behavior. Use unit/integration/system, regression, smoke, visual/golden-image, deterministic replay, load/soak, cross-platform, compatibility, and accessibility tests as suited to the risk.
- Keep a reproducible test scene, route, seed, or input replay. For graphics issues, capture frames and inspect GPU work when appropriate; for performance, record representative hardware, settings, build, scene, and repeated measurements.
- Use prototypes to answer a specific risk; a vertical slice proves one representative end-to-end experience. Keep the loop playable while expanding content. Do not confuse a technical proof of concept with production readiness.
- A plan-implement-verify loop should inspect the repository, reuse conventions, change incrementally, build, test, and run in the real engine/runtime. Report artifacts, limitations, and evidence; never claim completion solely because code compiles.
- Version assets and code deliberately, review changes, guard regressions, and use CI/build automation where the project benefits. Keep technical design, game design, and system specs aligned with implemented behavior.
