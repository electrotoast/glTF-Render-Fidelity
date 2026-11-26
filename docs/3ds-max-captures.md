# 3ds Max viewport comparison

The local review includes native viewport captures of Box and Damaged Helmet. Each pair uses the Khronos scenario camera, HDR environment and 1536 × 1536 pixel output. Red planes on Box make the lighting difference easy to see. Damaged Helmet adds texture, emissive graphics and metallic surfaces.

To rebuild the review from the checked-out generator, run `npm run images` and `npm run build` in the website checkout. Serve the resulting `out` directory at the site root with the static server included in the installed sample renderer.

```sh
node glTF-Sample-Renderer/node_modules/serve/build/main.js out --listen tcp://127.0.0.1:4174
```

| Scenario | Lighting | Nitrous | Arnold Accelerated Viewport |
| --- | --- | --- | --- |
| Box | Lightroom 14b | [Capture receipt](../glTF-Render-Fidelity-Generator/test/goldens/khronos-Box/3ds-max-nitrous-capture.json) | [Capture receipt](../glTF-Render-Fidelity-Generator/test/goldens/khronos-Box/3ds-max-arnold-accelerated-capture.json) |
| Damaged Helmet | Aircraft Workshop 01 | [Capture receipt](../glTF-Render-Fidelity-Generator/test/goldens/khronos-DamagedHelmet/3ds-max-nitrous-capture.json) | [Capture receipt](../glTF-Render-Fidelity-Generator/test/goldens/khronos-DamagedHelmet/3ds-max-arnold-accelerated-capture.json) |

3ds Max 2027.3 imported each GLB with its built-in glTF importer. Nitrous used its High Quality preset and Realistic material display. Arnold Accelerated Viewport used MAXtoA 5.9.5.1 on a single NVIDIA RTX A6000. Both used the workstation's custom OCIO configuration with the sRGB display and glTF Neutral (LUT) view.

The driver cropped the camera gate from the native viewport framebuffer at full resolution. Nitrous provided native alpha. Arnold provided the displayed RGB image. A second Arnold capture with a white camera background supplied the silhouette against the original black background. These two examples use opaque materials. The launcher rejects blended or transmissive materials when it would need this alpha method. [Capture commands and requirements](../glTF-Render-Fidelity-Generator/README.md#3ds-max-viewport-captures)

Box is © 2017 Cesium, CC BY 4.0. The Damaged Helmet glTF rebuild is © 2018 ctxwing, CC BY 4.0. The earlier model is © 2016 theblueturtle_, CC BY-NC 4.0. [Box credits](https://github.com/KhronosGroup/glTF-Sample-Assets/blob/cfbe2f9ac259490855940ff85feb5b4b02386046/Models/Box/README.md#legal) · [Damaged Helmet credits](https://github.com/KhronosGroup/glTF-Sample-Assets/blob/cfbe2f9ac259490855940ff85feb5b4b02386046/Models/DamagedHelmet/README.md#legal)
