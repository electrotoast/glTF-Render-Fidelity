<style>
  table {
    width: 100%;  /* Makes the table take full width */
    border-collapse: collapse; /* Removes extra spacing */
  }
  th, td {
    padding: 10px; /* Adds spacing inside cells */
    text-align: center; /* Centers text */
    border: 1px solid #ddd; /* Optional: Adds a border */
  }
  a {
    font-weight: bold;
    text-decoration: underline;
  }
</style>

# Contribute
<br>

## How to add a new 3D model
To contribute a new 3D model, please add it to the [glTF-Sample-Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) GitHub repository.
<br>
<br>

## How to add a new 3D rendering engine
To have a new rendering engine added, please follow the guidelines on the [glTF-Render-Fidelity-Generator](https://github.com/KhronosGroup/glTF-Render-Fidelity-Generator) GitHub repository.
<br>
<br>

### Updating a 3ds Max comparison

Capture the model from the generator scenario using its camera, environment and output dimensions. Save a PNG of each active viewport in the scenario's golden-image directory. The site recognizes these filenames.

| Viewport | Golden image |
|----------|--------------|
| 3ds Max Nitrous Viewport | `3ds-max-nitrous-golden.png` |
| 3ds Max Arnold Accelerated Viewport | `3ds-max-arnold-accelerated-golden.png` |

The image pipeline copies the captures into `public/images/goldens/khronos-<model>/` and creates WebP thumbnails. Include an entry in the model's image list for each captured mode. The model page then offers those images for side-by-side, slider and difference comparisons.
<br>
<br>

[//]: <> (If you have an rendered image of one of this assets from a custom pipeline, then follow these steps to submit your render and engine to the Render Fidelity website)
<br>
<br>
