# Graphics and player experience

Use this reference for the rendered image, soundscape, camera, controls, interface, and immersive comfort. Do not choose a technique merely because it is available in the engine.

## Materials and rendering

- PBR is a shading/material approach, not a promise of photorealism. Maintain a coherent art direction and tune lighting, scale, exposure, and material response together.
- A shader is a program; a material is configured shader logic plus parameters/textures. Common metallic-roughness materials use base color/albedo, roughness, metalness, and sometimes normal, height/displacement, AO, opacity, emission, or other maps. Keep maps and color spaces consistent with the engine pipeline.
- UV mapping, mipmaps, texture filtering, anisotropic filtering, compression, atlasing, texture layering, procedural texturing, and streaming each address different asset or memory needs. Profile before adding virtual texturing or complex shader permutations.
- Real-time rendering is frame-budgeted. Forward, Forward+, clustered, and deferred rendering have different lighting and platform tradeoffs. Ray tracing is broader than path tracing; neither is required for a compelling game.
- Shader stages (vertex, pixel/fragment, compute, and engine-specific mesh pipelines) are implementation options. Keep shader complexity, overdraw, draw calls, and variants within measured budgets.
- Screen-space effects only see current screen data and can fail at screen edges or behind occluders. Temporal accumulation/reprojection can cause ghosting. Inspect movement and transitions, not just a still screenshot.

## Lighting, atmosphere, sky, and water appearance

- Choose baked lighting/lightmaps and probes for mostly static scenes; dynamic lighting for changing lights or time. Reflection probes, image-based lighting, direct/indirect light, AO, and shadows can be combined selectively.
- Shadow maps, cascades, virtual shadow maps, contact shadows, and screen-space methods trade range, detail, stability, and cost. Fix bias artifacts without causing detached shadows.
- Sky, sun/moon, atmospheric scattering, aerial perspective, clouds, fog, and weather visibility shape distance and mood. Volumetric fog/clouds cost more than simpler height/distance fog or sky representations. Keep visibility and contrast usable for navigation.
- Water appearance may combine displacement, reflection/refraction, depth color, shoreline foam, caustics, underwater treatment, and spray. Separate visual waves from physical water behavior; a convincing shader does not imply correct buoyancy.
- Do not stack effects by default. Excessive bloom, sharpening, fog, motion blur, or reflection can reduce readability and frame rate.

## Camera and post-processing

- Choose perspective or orthographic projection based on the game and establish a comfortable field of view for the target display. Test camera collision, smoothing, interpolation, shake, and framing during gameplay.
- Depth of field, lens distortion, chromatic aberration, vignetting, motion blur, and eye adaptation are stylistic tools. Make intense motion and camera effects adjustable or avoid them when they obscure control/aiming or cause discomfort.
- Tone mapping, exposure, color grading, white balance, HDR, bloom, and anti-aliasing/upscaling (for example TAA, MSAA, FXAA, engine-supported TSR/DLSS/FSR/XeSS) affect visual quality and latency differently. Verify on target devices and settings; labels alone do not guarantee support or benefit.
- Compare a stable visual target at representative camera distances, motion, lighting, and display conditions. Look for aliasing, banding, ghosting, clipping, texture blur, exposure jumps, and frame pacing, not just peak FPS.

## Audio and interaction

- Spatial/positional audio, attenuation, occlusion, obstruction, reverb, audio zones, and sound propagation can make space legible. Use acoustics proportional to gameplay importance and available engine/middleware support.
- Soundscapes and adaptive music should respond to meaningful game states without masking critical cues. Distinguish generated/procedural audio from authored assets and track asset rights.
- Separate diegetic/world-space UI from screen-space/non-diegetic UI intentionally. Use contextual prompts, reticles, radial menus, cockpit controls, and HUD elements only when they aid the player's task.
- Map actions independently from physical keys/buttons where possible. Test remapping, controller dead zones, keyboard/mouse, touch, and haptics for supported inputs; provide clear feedback and recovery when an action is unavailable.
- Offer relevant accessibility controls such as readable UI scale, captions/subtitles, color-safe signals, input alternatives, and reduced/intensity options. Do not communicate important state by color or sound alone.
- For VR/XR, confirm the target hardware/runtime and use comfortable locomotion, stable reference frames, suitable interaction reach, motion-to-photon constraints, and platform accessibility. Treat foveated rendering, hand/eye tracking, passthrough, anchors, and room-scale as optional supported capabilities, not assumptions.

## Checks

Test the same scene in motion and at target resolutions. Verify silhouettes and focal hierarchy, effect artifacts, frame pacing, audio cues, control feedback, caption legibility, and comfort. Pair with the simulation reference if water, lighting, weather, camera, or audio effects must respond to world state.
