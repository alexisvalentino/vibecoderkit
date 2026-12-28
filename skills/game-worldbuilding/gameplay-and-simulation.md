# Gameplay and simulation

Use this reference when world systems affect player movement, interaction, NPCs, environment response, or simulation credibility. Decide early whether the goal is fun/readability, plausible behavior, or measured fidelity; those are different targets.

## Time, motion, and interaction

- Use a stable simulation timestep where appropriate and account for frame delta in rendering/input. Separate simulation updates from visual updates when needed. Determinism may be necessary for replay, networking, or tests, but is not automatic across hardware or physics engines.
- Define units, coordinate axes, gravity, and object scale. Vectors, transforms, quaternions, interpolation, bounds, and collision shapes should follow the engine's conventions.
- Use kinematic bodies for controlled motion and dynamic bodies when physical response is needed. Choose discrete collision or continuous collision detection based on speed and tunneling risk. Broad/narrow phase, raycasts, shape casts, joints, friction, restitution, and substepping are engine-level tools; tune and test rather than layering custom systems by default.
- A player controller often benefits from designed acceleration, coyote time, jump buffering, slope handling, and camera-relative movement instead of raw rigid-body simulation. Build for the intended feel and test varied surfaces, edges, and input timing.
- If worlds are destructible or deformable, scope what can change, how collision/nav rebuild, how state persists, and what the performance and recovery bounds are.

## Animation and characters

- Keyframes, skeletal animation, blend trees/state machines, root motion, procedural animation, retargeting, IK/FK, ragdolls, secondary motion, and motion matching solve different character needs. Use the engine's established animation stack.
- Check transitions, foot contact on uneven ground, animation/collision agreement, interruption, slopes, and multiplayer authority where relevant. Crowd animation/LOD should be considered only at the required population and measured cost.

## NPCs and navigation

- Start with the smallest legible behavior model: an FSM for explicit modes, a behavior tree for structured tasks, utility scoring for competing choices, or GOAP when planning actions through preconditions/effects is valuable. Pair with a blackboard only when shared context is useful.
- Perception should encode what an agent can actually sense: line of sight, hearing, range, memory, and forgetting. Test occlusion, sound sources, stale memory, and player exploits.
- Use the engine's NavMesh/pathfinding first. A*, Dijkstra, hierarchical pathfinding, steering, obstacle avoidance, crowd methods, boids, traffic AI, and multi-agent coordination are alternatives or layers for different topology and scale.
- Give NPCs observable goals and feedback so behavior reads as intentional. Reduce distant agents' simulation frequency only if state remains coherent when they return to focus.

## Weather, water, and physical environments

- A weather state machine can drive time-of-day, wind, visibility, precipitation, surface wetness, snow, fog, lightning, and environmental response. Use simple authored transitions when they serve gameplay; climate fields and detailed microphysics are costly and seldom required.
- Gerstner waves are an analytic real-time option; FFT spectra model richer ocean surfaces; fluid solvers (grid, SPH, shallow-water, CFD) have much higher cost. Choose based on interaction fidelity and target hardware.
- Separate water rendering from interaction. Buoyancy can use sample points or simplified forces; wakes, foam, spray, currents, and underwater effects are additional layers. Test boats/objects at edges, waves, and varying mass if those are gameplay-critical.
- Use measured or plausible wind/turbulence only when it improves the game. For aircraft, a tunable 6DOF approximation with lift/drag/thrust, control surfaces, stall, mass balance, ground handling, and input assistance can be more appropriate than full CFD. Validate against the intended handling and target scenarios, not complexity of equations.
- Vehicle dynamics can range from arcade tuning to tire/suspension/drivetrain models. Add traffic flow or pedestrian simulation only for a gameplay need. If external navigation/weather/traffic data is used, see runtime reference for provenance and fallback.

## Numerical methods and simulation claims

- Fixed-step integration and common methods such as semi-implicit Euler or Verlet may suit real-time systems. FEM, finite difference/volume, Runge-Kutta, PBD/XPBD, Monte Carlo, Kalman/particle filters, and PID/MPC are specialized tools; use them only for an identifiable behavior or stability need.
- Tune/calibrate against a reference when realism is claimed. Distinguish a gameplay approximation, estimated result, and validated real-world simulation. Record assumptions and uncertainty instead of implying precision.
- Test edge conditions, timestep changes, spawn/reset, extreme inputs, collision boundaries, numerical stability, and deterministic replay if required. Keep tests reproducible with saved inputs and seeds.
