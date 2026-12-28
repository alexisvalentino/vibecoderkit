---
name: game-worldbuilding
description: Design, build, and review playable 3D game worlds, levels, and interactive simulations. Use for game prototypes, terrain, procedural worlds, rendering and lighting, traversal, physics, NPCs, vehicles, world streaming, multiplayer worlds, XR, or real-time performance. Select only the techniques relevant to the game and target platform.
---

# Game Worldbuilding

Use this skill for the playable world, not every interface that happens to contain 3D. A decorative product-page scene or a launcher/account-only change does not need the worldbuilding workflow. For game menus, onboarding, accessibility, account flows, and release checks, pair it with `vibecoder-kit` where useful; this skill also works on its own.

## Start with the player experience

1. Identify what the player repeatedly does, the camera and controls, the play space, the intended visual style, and whether behavior should feel arcade-like or match measured reality. Inspect the existing engine/version, renderer, assets, tools, and conventions. Preserve the stack unless changing it is part of the task.
2. Establish the target device, input methods, frame-time and memory budgets, and expected world size. When information is missing, state reversible assumptions; ask only when a missing constraint would materially change the approach.
3. For a new game, block out one representative area and one complete loop: enter, act, get feedback, reach an outcome, and restart or continue as appropriate. For an existing game, reproduce the failing or missing behavior in its smallest representative scene. Play it before expanding scope.
4. Route from the player-facing problem to the smallest set of references below. Start with the engine's supported systems and the cheapest approach that meets the target. Consider a heavier option only when a measured bottleneck, a failed playtest, or an explicit fidelity requirement justifies it.
5. Verify in a playable build: exercise the loop and its failure or recovery paths, inspect visuals in motion, and measure any claimed performance improvement on representative hardware. Report what ran, what passed, and what remains unverified. A successful compile is not a playtest.

## Choose references by problem

- **Where the player goes and how the world is built:** [World layout, terrain, and assets](world-and-assets.md) — blockouts, composition in space, geometry, terrain, generation, streaming, capture, GIS, and asset imports.
- **What the player sees, hears, or reads:** [Graphics and player experience](graphics-and-experience.md) — materials, shaders, art direction, lighting, sky, water visuals, camera, post-processing, audio, HUD, input, accessibility, and XR comfort.
- **How the world behaves:** [Gameplay and simulation](gameplay-and-simulation.md) — movement, collision, animation, NPC behavior, weather, water interaction, vehicles, flight, and numerical fidelity.
- **How the world holds up at scale or ships:** [Runtime, networking, and validation](runtime-and-validation.md) — engine architecture, profiling, multiplayer, real-world feeds, reproducibility, testing, and delivery.

A task can cross boundaries: for a drivable boat, read simulation for buoyancy and graphics for water appearance. Do not turn every referenced technique into a requirement.

## Make the choice testable

For each nontrivial technique, record **player problem → simplest viable option → condition that warrants a heavier option → observable check**. Check engine/target support, integration and maintenance cost, rights to assets or data, and a practical fallback wherever they matter. Give thresholds only when they are justified by targets or measurements. For a prototype, a few lines are enough.

- **Small mobile puzzle room:** start with an authored blockout, touch input, readable silhouettes, and inexpensive lighting. Test a full puzzle and reset on a lower-tier phone. No terrain streaming, traffic AI, or weather simulation.
- **Browser forest that hitches while moving:** capture the same route and separate CPU, GPU, and loading spikes. If repeated trees dominate submission cost, try instancing; if loading dominates, investigate asset decode and transfer first. Re-run the route at the same settings.
- **Coastal flight game:** start with one plane, one airstrip, and a takeoff-to-landing loop. Establish units and coordinate conventions, tune an approachable model, and add terrain streaming or real geography only if scale or the brief requires them.
