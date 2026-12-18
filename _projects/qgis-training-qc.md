---
title: "QGIS Training Content and Automated QC"
subtitle: "Ambitus | April to September 2026"
date: 2026-04-01  # start date: April to September 2026
tags: [Software]
thumbnail: images/thumbs/qgis-training-qc.jpg
image: images/qgis/rrim_black_butte.jpg  # social preview image
summary: "QGIS map-making tasks, from Red Relief Image Maps to viewsheds and land price surfaces, plus a Python package that automates their quality review."
description: "QGIS map-making tasks, from Red Relief Image Maps to viewsheds and land price surfaces, plus a Python package that automates their quality review."
featured: false
---

<a href="images/qgis/rrim_black_butte.jpg"><img alt="Red Relief Image Map (RRIM) of Black Butte Crater, Idaho, following the Chiba et al. (2008) method" src="images/qgis/rrim_black_butte.jpg"/></a>
*Red Relief Image Map (RRIM) of Black Butte Crater, Idaho, following the Chiba et al. (2008) method*

Wrote and quality-checked QGIS training tasks, and built a Python package to automate the review.

- QC checks for task structure, language, naming, and rubric-to-prompt alignment
- OpenCV + Tesseract layout element detector with an `inspect-layout` command-line tool for checking map layouts
- Authored task prompts and rubrics covering multi-scale map generalization, Red Relief Image Maps (RRIM), NHD rule-based symbology, stream extraction, contour derivation, terrain characterization, and land price surfaces

**Maps from the task library** (each built in QGIS as a reference solution):

<a href="images/qgis/viewshed_mount_mitchell.jpg"><img alt="Mount Mitchell viewshed analysis, Upper South Toe watershed, NC" src="images/qgis/viewshed_mount_mitchell.jpg"/></a>
*Mount Mitchell viewshed analysis, Upper South Toe watershed, NC*

<a href="images/qgis/elsamap_buncombe_land_price.jpg"><img alt="Land price per square foot from assessed Buncombe County, NC parcel values, using the ELSAMAP method with TIN interpolation" src="images/qgis/elsamap_buncombe_land_price.jpg"/></a>
*Land price per square foot from assessed Buncombe County, NC parcel values, using the ELSAMAP method with TIN interpolation*

<details>
<summary><b>More maps from the task library</b></summary>
<br>
<a href="images/qgis/contours_estes_park.jpg"><img alt="Topographic contour map of Estes Park, CO, with index and intermediate contours" src="images/qgis/contours_estes_park.jpg"/></a>
<p><i>Topographic contour map of Estes Park, CO, with index and intermediate contours</i></p>
<a href="images/qgis/streams_south_toe.jpg"><img alt="Stream network extracted for the South Toe watershed, NC" src="images/qgis/streams_south_toe.jpg"/></a>
<p><i>Stream network extracted for the South Toe watershed, NC</i></p>
<a href="images/qgis/park_access_philadelphia.jpg"><img alt="Underserved residential areas outside park access, Philadelphia, PA" src="images/qgis/park_access_philadelphia.jpg"/></a>
<p><i>Underserved residential areas outside park access, Philadelphia, PA</i></p>
<a href="images/qgis/job_sector_tennessee.jpg"><img alt="Most prominent job sector by area in Tennessee, from U.S. Census LODES Workplace Area Characteristics (2023)" src="images/qgis/job_sector_tennessee.jpg"/></a>
<p><i>Most prominent job sector by area in Tennessee, from U.S. Census LODES Workplace Area Characteristics (2023)</i></p>
<a href="images/qgis/temperature_contours_colorado.jpg"><img alt="Colorado Front Range temperature surface and contours interpolated from weather stations" src="images/qgis/temperature_contours_colorado.jpg"/></a>
<p><i>Colorado Front Range temperature surface and contours interpolated from weather stations</i></p>
<a href="images/qgis/nc_state_highway_map.jpg"><img alt="Multi-scale map generalization, statewide: North Carolina primary and secondary highways" src="images/qgis/nc_state_highway_map.jpg"/></a>
<p><i>Multi-scale map generalization, statewide: North Carolina primary and secondary highways</i></p>
<a href="images/qgis/raleigh_street_map.jpg"><img alt="Multi-scale map generalization, street level: downtown Raleigh, NC" src="images/qgis/raleigh_street_map.jpg"/></a>
<p><i>Multi-scale map generalization, street level: downtown Raleigh, NC</i></p>
</details>

**Technologies:** Python, QGIS, OpenCV, Tesseract OCR, CLI tooling
