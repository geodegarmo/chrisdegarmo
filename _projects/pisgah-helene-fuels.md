---
title: "Post-Helene Blowdown and Hazardous Fuels Analysis: Pisgah National Forest"
subtitle: "Analysis and Cartography | December 2026"
date: 2026-12-01  # December 2026
tags: [Lidar, SAR/InSAR, Machine Learning, Disaster Response, "Land Cover & Soils"]
thumbnail: images/thumbs/pisgah-helene-fuels.jpg
image: images/pisgah/map02_helene.jpg  # social preview image
summary: "An 11-map Hurricane Helene blowdown and hazardous fuels analysis combining lidar, Sentinel-2, Landsat thermal, NISAR and LANDFIRE data."
featured: true
---

<a href="images/pisgah/map02_helene.jpg"><img src="images/pisgah/map02_helene.jpg"/></a>
*Hurricane Helene canopy damage from Sentinel-2 NBR change (dNBR)*

Hurricane Helene left large areas of blowdown across the Pisgah National Forest, sharply raising fuel loads and wildfire risk. I produced an 11-map analysis series on blowdown, terrain and fuels in the forest, combining multi-date lidar, optical, thermal and L-band radar data with LANDFIRE fuels.

**What the map series covers:**

- Canopy damage from Sentinel-2 dNBR, and change during summer 2026 confirmed by both Sentinel-2 and NISAR L-band HV backscatter
- Canopy height loss from 2017 versus 2025 post-Helene lidar, at 3 ft resolution
- Terrain change since 2018, landslide and channel scour mapping, and slope-based operability classes (ground-based, cable, steep) for planning removal of downed timber
- Post-Helene fire behavior fuel models (LANDFIRE 2025, Scott and Burgan FBFM40)
- Surface heating over blowdown from Landsat thermal data, and Appalachian Trail viewshed analysis

<a href="images/pisgah/map11_canopychange.jpg"><img src="images/pisgah/map11_canopychange.jpg"/></a>
*Canopy height loss after Hurricane Helene: 2025 lidar minus 2017 lidar, 3 ft cells, with a 1:8,000 detail inset*

<a href="images/pisgah/chm_before_after_15ft.jpg"><img src="images/pisgah/chm_before_after_15ft.jpg"/></a>
*Lidar canopy height before (2017) and after (2025) Helene, and the change between them*

<a href="images/pisgah/map09_fuels.jpg"><img src="images/pisgah/map09_fuels.jpg"/></a>
*Fuels after Helene: LANDFIRE 2025 fire behavior fuel models, grouped, with blowdown fuel models in red*

<img src="images/pisgah/pisgah_s2_timelapse.gif"/>
*Sentinel-2 timelapse, 2023 to 2026: true color, NBR relative to intact forest, and change from the pre-Helene median*

<details>
<summary><b>More maps from this series</b></summary>
<br>
<a href="images/pisgah/map01_overview.jpg"><img src="images/pisgah/map01_overview.jpg"/></a>
<p><i>Map 1. Project area, terrain and road access</i></p>
<a href="images/pisgah/map03_operability.jpg"><img src="images/pisgah/map03_operability.jpg"/></a>
<p><i>Map 3. Terrain and operability: slope classes from the 2018 lidar DEM</i></p>
<a href="images/pisgah/map04_demchange.jpg"><img src="images/pisgah/map04_demchange.jpg"/></a>
<p><i>Map 4. Terrain change since 2018: 2025 post-Helene lidar DEM minus 2018</i></p>
<a href="images/pisgah/map05_summer2026.jpg"><img src="images/pisgah/map05_summer2026.jpg"/></a>
<p><i>Map 5. Change during summer 2026: Sentinel-2 dNBR and NISAR L-band HV change, with areas where both sensors agree</i></p>
<a href="images/pisgah/map06_hazards.jpg"><img src="images/pisgah/map06_hazards.jpg"/></a>
<p><i>Map 6. Slides, scour and terrain change from USGS and NCGS landslide inventories and lidar</i></p>
<a href="images/pisgah/map07_atview.jpg"><img src="images/pisgah/map07_atview.jpg"/></a>
<p><i>Map 7. Appalachian Trail visibility: cumulative viewshed from observer points along the trail</i></p>
<a href="images/pisgah/map08_chm.jpg"><img src="images/pisgah/map08_chm.jpg"/></a>
<p><i>Map 8. Pre-Helene canopy height from 2017 lidar, the baseline for measuring canopy loss</i></p>
<a href="images/pisgah/map10_thermal.jpg"><img src="images/pisgah/map10_thermal.jpg"/></a>
<p><i>Map 10. Surface heating over blowdown: Landsat midday surface temperature relative to intact forest</i></p>
</details>

**Related work, ML landcover training-data pilot (Grandfather Ranger District):**

- North Carolina orthoimagery converted from MrSID and tiled to 512 x 512 px at 0.5 m resolution
- Bulk automated labeling followed by manual QC of 500 to 1,000 tiles, with deliberate attention to edge cases
- Landcover classes first, then both grouped fuel types and individual Scott and Burgan (FBFM40) fuel models

**Technologies:** QGIS, FME, airborne lidar (USGS 3DEP, NC Phase 5, 2025 post-Helene), Sentinel-2, Landsat 8/9 thermal, NISAR, LANDFIRE 2025, Python, PyTorch
