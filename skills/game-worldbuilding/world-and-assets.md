# World layout, terrain, and assets

Use this reference when planning playable space, constructing a 3D environment, or importing/generated assets. Pick techniques by player movement, camera, world scale, art direction, hardware, and engine support.

## Blockout, composition, and geometry

- Begin with greyboxing/blockout: rough geometry to test traversal, sightlines, scale, pacing, cover, landmarks, and encounter flow before detailed assets.
- Art direction sets the visual rules; a visual target or reference board helps evaluate whether the scene meets them. Check composition, value structure, color script, scale cues, material readability, and environmental storytelling from the actual play camera.
- Model only where silhouette, interaction, or close viewing requires it. Meshes use vertices, edges, and faces; topology, normals, tangents, UVs, and collision representation affect shading, deformation, and runtime cost.
- For authored assets, choose polygon or hard-surface modeling for built objects and organic modeling/sculpting for natural forms. Retopology, normal/texture baking, UV unwrapping, trim sheets, atlases, decals, and vertex colors can support the project's content pipeline.
- Characters and deformable props may need skeletal meshes, rigging, skinning, blend shapes, and IK/FK. Distant assets can use LODs, impostors, billboards, or engine-specific virtual geometry when supported and useful.
- Track asset provenance, rights, modifications, and any required attribution. Validate imports for scale, naming, formats, materials, budgets, and collision; do not treat a scan as ready-to-ship game content without cleanup and rights checks.

## Terrain and world scale

- Choose authored meshes for deliberately shaped levels; a heightmap/DEM for gridded elevation; voxels/SDFs for editable volumetric terrain or cave-like forms; procedural generation when repeatable variety is valuable. These approaches are not interchangeable.
- Establish world units and coordinate conventions before mixing assets, physics, or external geography. Georeferencing can require conversion between WGS84/geographic and projected coordinates and engine coordinates. For large worlds, evaluate precision and a floating origin.
- For broad landscapes, use terrain tiles/chunks, streaming or world partitioning, and suitable terrain LOD. Clipmaps and geomipmapping are options, not defaults. Check seams, collision, navigation, and pop-in at tile boundaries.
- Use noise (such as Perlin, simplex, cellular/Worley, or fBm) as a controllable ingredient, not a substitute for authored composition. Domain warping and procedural erosion can add forms; tune for readable routes and landmarks, not only statistical variety.
- Place biomes, vegetation, water, roads, cities, and landmarks from explicit rules and constraints. Climate/elevation zoning, watersheds, river networks, road graphs, land-use data, or GIS can help when they serve the design. Keep generated paths connected and traversable where gameplay depends on them.
- GIS rasters/grids, vector data, map tiles, photogrammetry, LiDAR point clouds, mesh reconstruction, Gaussian splats, and NeRFs can inform environments. They have different outputs and cleanup needs; verify licenses, attribution, accuracy, and permitted redistribution before use. Scanned appearance may need retopology, collision proxies, LODs, and material authoring.

## Procedural and spatial systems

- Define generation inputs, constraints, seeds, and reproducibility expectations. Separate layout rules from decoration. Test multiple seeds for playability and pathological cases.
- Marching Cubes or Marching Tetrahedra extract surfaces from scalar fields; voxels, sparse voxel octrees, and SDFs may support volumetric worlds but cost more than a mesh-only solution.
- Spatial hashing, quadtrees/octrees, k-d trees, and BVHs accelerate different spatial queries. Use the engine's existing tools first; choose a structure based on measured query shape and update needs.
- Validate generated geometry for holes, inverted normals, excessive density, collision mismatches, and navigation gaps. Keep a deterministic seed or saved sample for regression reproduction.

## Selection checklist

Before adding a world technique, note the player-facing purpose, simpler alternative, supported engine path, target hardware cost, data/assets and licensing, dependencies, fallback, and a reproducible visual or gameplay check. A large map alone does not make a usable open world: streaming, traversal, navigation, content density, and simulation also matter.
