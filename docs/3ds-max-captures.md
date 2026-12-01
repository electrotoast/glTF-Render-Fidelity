# 3ds Max viewport comparison

The local review includes native viewport captures of Box and Damaged Helmet. Each pair uses the Khronos scenario camera, HDR environment and 1536 × 1536 pixel output. Red planes on Box make the lighting difference easy to see. Damaged Helmet adds texture, emissive graphics and metallic surfaces.

Open either Helmet comparison and select **Slider** in the comparison menu to place the split at 50%. [Babylon.js and Nitrous](http://127.0.0.1:4174/compare/DamagedHelmet?engine1=babylon.js&engine2=3ds%20Max%20Nitrous%20Viewport) · [Babylon.js and Arnold Accelerated Viewport](http://127.0.0.1:4174/compare/DamagedHelmet?engine1=babylon.js&engine2=3ds%20Max%20Arnold%20Accelerated%20Viewport)

To rebuild the review from the checked-out generator, run `npm run images` and `npm run build` in the website checkout. Serve the resulting `out` directory at the site root with the static server included in the installed sample renderer.

```sh
node glTF-Sample-Renderer/node_modules/serve/build/main.js out --listen tcp://127.0.0.1:4174
```

| Scenario | Lighting | Nitrous | Arnold Accelerated Viewport |
| --- | --- | --- | --- |
| Box | Lightroom 14b | [Capture receipt](../glTF-Render-Fidelity-Generator/test/goldens/khronos-Box/3ds-max-nitrous-capture.json) | [Capture receipt](../glTF-Render-Fidelity-Generator/test/goldens/khronos-Box/3ds-max-arnold-accelerated-capture.json) |
| Damaged Helmet | Aircraft Workshop 01 | [Capture receipt](../glTF-Render-Fidelity-Generator/test/goldens/khronos-DamagedHelmet/3ds-max-nitrous-capture.json) | [Capture receipt](../glTF-Render-Fidelity-Generator/test/goldens/khronos-DamagedHelmet/3ds-max-arnold-accelerated-capture.json) |

3ds Max 2027.3 imported each GLB with its built-in glTF importer. For Damaged Helmet, the driver reads roughness from the green channel and metalness from blue, assigns both as raw data and flips the normal map’s green channel for Max. Nitrous starts from the High Quality preset, uses the environment for its skylight and enables Realistic shading, reflections and highlights. Arnold Accelerated Viewport uses MAXtoA 5.9.5.1 on one NVIDIA RTX A6000.

Both Max viewports use a scene-linear Rec.709 HDR input and a custom OCIO display view based on Babylon.js 6.48.1. The Khronos Babylon harness applies linear exposure of 1/0.6, the fitted ACES tone mapper and a 1/2.2 display transfer. A directional HDR test verified that a 90° rotation in the Max OSL environment map samples the same panorama longitudes as this harness. [Babylon capture settings](../glTF-Render-Fidelity-Generator/src/components/renderers/babylon-viewer.ts) · [Babylon ACES shader](https://github.com/BabylonJS/Babylon.js/blob/2aa91409bafe42b994c0c006ef5335709dd5c7fd/packages/dev/core/src/Shaders/ShadersInclude/imageProcessingFunctions.fx#L53-L92)

The driver cropped the camera gate from the native viewport framebuffer at full resolution. Nitrous provided native alpha. Arnold provided the displayed RGB image. A second Arnold capture with a white camera background supplied the silhouette against the original black background. These two examples use opaque materials. The launcher rejects blended or transmissive materials when it would need this alpha method. [Capture commands and requirements](../glTF-Render-Fidelity-Generator/README.md#3ds-max-viewport-captures)

## Comparison with Babylon.js

The table compares the November 25 captures and the November 30 revision against the same Khronos Babylon PNGs. RGB error is the mean absolute difference across the three 8-bit color channels, measured inside the fully opaque Babylon silhouette with a two-pixel inset. Each revision uses the same pixels. Silhouette overlap is the intersection divided by the union of the masks at alpha ≥ 128.

| Model | Viewport | Earlier RGB error | Revised RGB error | Revised silhouette overlap |
| --- | --- | ---: | ---: | ---: |
| Box | Nitrous | 54.39 | 5.35 | 99.84% |
| Box | Arnold Accelerated | 28.28 | 6.94 | 99.84% |
| Damaged Helmet | Nitrous | 37.57 | 11.09 | 99.82% |
| Damaged Helmet | Arnold Accelerated | 37.40 | 14.11 | 99.81% |

On Damaged Helmet, the revised Nitrous image averages 3.24 display-luma codes brighter than Babylon. Arnold averages 0.51 codes darker. A separate Babylon 6.48.1 replay of the pinned assets reproduced the reference within 0.66 codes of mean absolute error per channel on both models.

Box is © 2017 Cesium, CC BY 4.0. The Damaged Helmet glTF rebuild is © 2018 ctxwing, CC BY 4.0. The earlier model is © 2016 theblueturtle_, CC BY-NC 4.0. [Box credits](https://github.com/KhronosGroup/glTF-Sample-Assets/blob/cfbe2f9ac259490855940ff85feb5b4b02386046/Models/Box/README.md#legal) · [Damaged Helmet credits](https://github.com/KhronosGroup/glTF-Sample-Assets/blob/cfbe2f9ac259490855940ff85feb5b4b02386046/Models/DamagedHelmet/README.md#legal)
