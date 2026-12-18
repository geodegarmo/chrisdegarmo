---
title: "Landslide Detection with InSAR Coherence: 2026 Nepal-Tibet (Gyirong) Event"
subtitle: "Independent Research | In Progress"
date: 2026-12-15  # approximate: work in progress, used for sort order only
tags: [SAR/InSAR, Disaster Response]
thumbnail: images/thumbs/landslide-insar-nepal-tibet.jpg
image: images/landslide/layout1_nisar_pre_co_post.jpg  # social preview image
summary: "Coherence-based landslide detection with Sentinel-1 and NISAR for the 26 August 2026 Nepal-Tibet ice-rock avalanche, tested against NASA's LHASA nowcast."
description: "Coherence-based landslide detection with Sentinel-1 and NISAR for the 26 August 2026 Nepal-Tibet ice-rock avalanche, tested against NASA's LHASA nowcast."
featured: true
---

<a href="images/landslide/layout1_nisar_pre_co_post.jpg"><img alt="NISAR L-band coherence before, across and after the 26 August 2026 ice-rock avalanche and debris flow in the Bhote Koshi corridor (before)" src="images/landslide/layout1_nisar_pre_co_post.jpg"/></a>
*NISAR L-band coherence before, across and after the 26 August 2026 ice-rock avalanche and debris flow in the Bhote Koshi corridor*

Building a coherence-based landslide detection product, starting with the 26 August 2026 Langtang Lirung to Gyirong ice-rock avalanche and debris flow on the Nepal-Tibet border. The product pairs C-band Sentinel-1 and L-band NISAR interferometry and tests whether radar-observed surface change adds what NASA's LHASA rainfall-based landslide nowcast misses.

**Preliminary Results (NISAR data are provisional):**

- On the main deposit, median NISAR coherence fell from 0.60 before the event to 0.20 across it and recovered only to 0.31 afterward, while stable forest reference areas rose from 0.39 to 0.51
- Where both sensors had usable data, NISAR flagged 68.5% of mapped change pixels versus 38.7% for Sentinel-1, with no false alarms across 109 stable forest pixels
- On LHASA's 1 km grid, the NISAR detected fraction separated changed from unchanged cells with an AUC of 0.91 (Sentinel-1: 0.85), compared with 0.38 for the LHASA nowcast

<a href="images/landslide/layout3_s1_vs_nisar.jpg"><img alt="Sentinel-1 C-band versus NISAR L-band coherence change and detection rates by river reach" src="images/landslide/layout3_s1_vs_nisar.jpg"/></a>
*Sentinel-1 C-band versus NISAR L-band coherence change and detection rates by river reach*

<a href="images/landslide/layout4_lhasa_vs_radar.jpg"><img alt="LHASA rainfall nowcast compared with radar-detected change on LHASA&#x27;s 1 km grid" src="images/landslide/layout4_lhasa_vs_radar.jpg"/></a>
*LHASA rainfall nowcast compared with radar-detected change on LHASA's 1 km grid*

<details>
<summary><b>More figures from this project</b></summary>
<br>
<a href="images/landslide/layout2_digitized_reference_polygons.jpg"><img alt="Reference polygons for scoring the coherence-change product: 11 hand-digitized and 66 automated polygons on PlanetScope imagery" src="images/landslide/layout2_digitized_reference_polygons.jpg"/></a>
<p><i>Reference polygons for scoring the coherence-change product: 11 hand-digitized and 66 automated polygons on PlanetScope imagery</i></p>
</details>

**Approach:**

- Local InSAR processing with ISCE2/ISCE3 (NASA Earthdata), rather than on-demand cloud services, for full control over pair selection and parameters
- One consistent band and track configuration per sensor, with no mixed C/L-band pairs, so coherence loss is comparable across dates
- All products resampled to a shared 30 m grid; reference polygons digitized in QGIS from high-resolution Planet imagery
- Custom dataset (`geogarmeux_insar`) built for reproducible processing

**Outputs in preparation:** short papers targeting *Landslides* (Springer) and *IEEE Geoscience and Remote Sensing Letters*

**Technologies:** NISAR, Sentinel-1, ISCE2/ISCE3, MintPy, NASA LHASA, Planet imagery, QGIS, Python (NumPy, SciPy, scikit-image, rasterio, GeoPandas), Copernicus GLO-30 DEM
