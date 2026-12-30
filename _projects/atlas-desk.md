---
title: "Atlas Desk: Open-Source Desktop GIS"
subtitle: "GeoGarmeux Spatial Industries | Version 1.4 released November 2026 (#30DayMapChallenge)"
date: 2026-11-01  # version 1.4 released November 2026
tags: [Software]
thumbnail: images/thumbs/atlas-desk.jpg
image: images/atlas-desk/atlas-desk-power-plants.png  # social preview image
summary: "A free, open-source desktop GIS with geoprocessing, satellite imagery AI and live open-source intelligence feeds, released for the #30DayMapChallenge."
description: "A free, open-source desktop GIS with geoprocessing, satellite imagery AI and live open-source intelligence feeds, released for the #30DayMapChallenge."
featured: true
community: true  # also listed on the Community page
---

<a href='https://github.com/geogarmeux-spatial-industries/atlas-desk'>View on GitHub</a>

A free, open-source desktop GIS for analysts, with a familiar ribbon-and-panes layout, geoprocessing, satellite imagery AI and live open-source intelligence feeds, all running locally. Builds for macOS, Windows and Linux, plus a browser version. Licensed under the GNU AGPL-3.0.

**GIS:**

- Opens GeoJSON, TopoJSON, shapefiles, GeoPackage, File Geodatabase (.gdb), KML, GPX and CSV, reprojecting to WGS84 on load
- 22 geoprocessing tools (Buffer, Clip, Intersect, Dissolve, Near, Thiessen Polygons, Summarize Within and more) with geodesic distances and areas
- Symbology, attribute tables, identify, measurement, projects, and export to GeoJSON, CSV and PNG

**Imagery AI:**

- Opens GeoTIFF/COG, JPEG 2000, NITF and ERDAS IMG through GDAL
- Detect Objects finds planes, ships, vehicles and 12 other classes with an oriented-bounding-box detector (YOLO11); Find Similar ranks detections by embedding similarity

**Live feeds and OSINT:**

- Aircraft (ADS-B) and ships (AIS), USGS earthquakes, NASA FIRMS fires, GDACS alerts, GDELT events, satellites positioned with SGP4, weather radar, and about 35,000 power plants worldwide
- Photo geolocation from EXIF, with confidence and reasoning linked to map features as evidence

**Technologies:** Electron, MapLibre GL JS, Turf.js, GDAL (gdal3.js), ONNX Runtime, YOLO11, Python, GitHub Actions
