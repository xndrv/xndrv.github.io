---
layout: page
title: "Linea"
description: "A desktop slicer that turns images and vector drawings into G-code for pen plotters."
technologies: ["Python", "PySide6", "vpype", "G-code"]
featured: true
date: 2026-12-06
image: /assets/pictures/Linea/showcase.webp
---

# Linea

I've been working on Linea, a desktop slicer for pen plotters. It takes an SVG, DXF, PNG, or JPEG and gets it ready to draw on paper. I can arrange several pieces on the same bed, decide how to turn each one into pen strokes, and check the drawing before exporting G-code.

[Explore the Linea showcase](https://linea.xndrv.com) to replay some example plots. I'll add more examples there as Linea develops.

## From image to pen strokes

The raster converter gives me a few ways to turn an image's brightness into pen marks. **Contours** follows boundaries between brightness levels. **Tone hatching** spaces lines more closely in darker parts of the image. With **Tone styles**, I can pick a different mark for shadows, midtones, and highlights, then adjust the brightness cutoffs, contrast, detail, and minimum spacing while comparing the result with the source.

{% assign screenshots = '/assets/pictures/Linea/' | relative_url %}
<figure class="project-figure project-figure--dialog">
  <a href="{{ screenshots }}raster-conversion.webp" aria-label="Open the full-size raster conversion screenshot"><img src="{{ screenshots }}raster-conversion.webp" width="1016" height="1120" loading="lazy" alt="Linea compares the grayscale Great Wave with a pen preview and controls for three brightness bands."></a>
  <figcaption>Tone styles on <em>The Great Wave off Kanagawa</em> by Hokusai. The shadows are crosshatched, the midtones are hatched, and the highlights are stippled. <a href="https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.png">Artwork source</a></figcaption>
</figure>

## SVG, DXF, and plotting in color

SVGs can follow their original paths or use the visible fills and strokes to generate marks. I can render a filled shape as an outline, hatch, crosshatch, or stipple, then assign styles by color, layer, or individual shape. **Color passes** groups the visible colors and exports a numbered G-code job for each pen. Every pass uses the same placement on the bed, so the layers line up when I swap pens.

For drawings that start in CAD, Linea reads supported geometry from DXF model space, including polylines, arcs, circles, and splines. It uses the file's drawing units when they're defined. SVGs with physical units also keep their original size at 100% scale.

<figure class="project-figure">
  <a href="{{ screenshots }}color-passes.webp" aria-label="Open the full-size SVG color passes screenshot"><img src="{{ screenshots }}color-passes.webp" width="1680" height="1213" loading="lazy" alt="Linea shows a prepared Saturn drawing from a three-color SVG, with dashed red pen-up moves and the Color pass ZIP export."></a>
  <figcaption>The Orbit SVG prepared for three pens. Dashed red lines show where the pen travels above the paper.</figcaption>
</figure>

## Previewing and exporting a plot

The plot bed is laid out in millimetres. I can drag artwork into place, resize it with a corner handle, or enter an exact scale. If I enter the measured ink width, Linea compensates closed contours in physical units, moving the pen inward on outer edges and outward around holes.

Once the toolpath is prepared, **Play** shows the order of the strokes. The time estimate breaks down drawing, travel, and pen lifts. I can then export the drawing as G-code or save a **Pen-up outline** to trace its bounds above the paper and check that it fits. The G-code includes artwork thumbnails for front ends such as Mainsail and Fluidd.

<figure class="project-figure">
  <a href="{{ screenshots }}plot-workspace.webp" aria-label="Open the full-size plot workspace screenshot"><img src="{{ screenshots }}plot-workspace.webp" width="1680" height="1213" loading="lazy" alt="The Great Wave is laid out on the millimetre plot bed with playback, estimated plot time, and G-code export controls visible."></a>
  <figcaption>The prepared Great Wave plot, with a breakdown of the time spent drawing, traveling, and lifting the pen.</figcaption>
</figure>

## Configuring the machine

Linea ships with a profile for a Klipper-controlled Ender 3 V2. The bed dimensions, carriage limits, and pen-holder offsets are editable for other setups. Together they define where the pen tip can reach. The bed preview reflects that area, and Linea checks that the drawing fits before enabling export.

Drawing and travel speeds can be set independently. The profile also exposes pen lift settings, extra clearance for entering the plotting area, and editable start and end G-code. That gives me a way to adapt a job to a different pen mount, machine, or set of firmware macros.

<figure class="project-figure project-figure--dialog">
  <a href="{{ screenshots }}printer-profile.webp" aria-label="Open the full-size printer profile screenshot"><img src="{{ screenshots }}printer-profile.webp" width="1020" height="1354" loading="lazy" alt="The printer profile shows editable bed size, carriage limits, pen offsets, motion speeds, and lift heights for the Ender 3 V2."></a>
  <figcaption>The default machine profile, including the reachable pen area calculated from the carriage limits and offsets.</figcaption>
</figure>
