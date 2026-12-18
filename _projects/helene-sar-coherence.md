---
title: "Hurricane Helene Disaster Assessment: SAR Coherence Change Detection"
subtitle: "Master's Capstone Project | University of Oklahoma"
date: 2025-12-01  # M.S. completed December 2025
tags: [SAR/InSAR, Disaster Response, Earth Engine]
thumbnail: images/thumbs/helene-sar-coherence.jpg
image: images/hurricane_helene_spatial_analysis.jpg  # social preview image
summary: "Master's capstone: Sentinel-1 coherence change detection of Hurricane Helene flooding, landslides and surface change across Western North Carolina."
description: "Master's capstone: Sentinel-1 coherence change detection of Hurricane Helene flooding, landslides and surface change across Western North Carolina."
featured: false
---

<img alt="Comprehensive 6-panel spatial coherence analysis showing pre/post event coherence, change detection, and statistical validation (Gi*, Moran&#x27;s I)" src="images/hurricane_helene_spatial_analysis.jpg"/>
*Comprehensive 6-panel spatial coherence analysis showing pre/post event coherence, change detection, and statistical validation (Gi\*, Moran's I)*

<img alt="Temporal coherence trends revealing 3-phase recovery pattern and optimal 12-day baseline performance across 132-day monitoring period" src="images/detailed_temporal_coherence_trend.png"/>
*Temporal coherence trends revealing 3-phase recovery pattern and optimal 12-day baseline performance across 132-day monitoring period*



<img alt="Ground truth validation with imagery: Swannanoa River area before and after Hurricane Helene, showing catastrophic surface disruption detected via coherence loss in S1 and verified with high-res imagery (before)" src="images/before.jpg"/> 
<img alt="Ground truth validation with imagery: Swannanoa River area before and after Hurricane Helene, showing catastrophic surface disruption detected via coherence loss in S1 and verified with high-res imagery (after)" src="images/layout_polygons30dayMapChallenge.jpg"/> 
*Ground truth validation with imagery: Swannanoa River area before and after Hurricane Helene, showing catastrophic surface disruption detected via coherence loss in S1 and verified with high-res imagery*

First comprehensive application of SAR coherence change detection to a major inland hurricane event in mountainous terrain. Developed automated Python workflows for operational disaster response, processing 21 Sentinel-1A interferograms across 132 days to map flood inundation, landslides, and surface modifications across Western North Carolina's complex Appalachian topography.

**Comprehensive Damage Assessment:**

- Processed 8.7M pixels at 10m resolution covering Western NC's hurricane-affected region
- Detected surface changes across 19.3% of study area (1.7M pixels) with significant coherence loss
- Mapped individual landslide at (35.45, -82.68) with 19,226 m² affected area using UAS optical analysis
- Quantified vegetation health changes using VV-VH radar vegetation index for ecosystem impact assessment
- Validated 8.8% of study area as statistically significant change using Getis-Ord Gi\* and Local Moran's I spatial statistics

**Key Methodological Innovations:**

- Established 12-day temporal baseline as optimal for coherence preservation in mountainous flood scenarios (26% better performance than 36-day baselines, R² = 0.73)
- Achieved 100% processing success rate across 21 interferometric pairs with automated Python workflows
- Implemented maximum-likelihood change detection with spatial autocorrelation analysis (hot spot detection)
- Identified 157,691 pixels (1.8%) as statistically significant hot spots with maximum Z-scores reaching 6.678 (p < 0.05)

**Recovery Timeline Documentation:**

- Documented 3-phase recovery pattern: immediate impact (coherence 0.338) → early recovery (0.474) → late recovery (0.519)
- Measured rapid initial recovery rate of +0.136 coherence units over 24 days
- Established ~60-day timeline to near-baseline conditions

**Operational Impact:**

- Developed reproducible methodology applicable to other disaster events and geographic regions
- Created automated processing chain averaging 15 minutes per interferogram on HPC hardware
- Challenged traditional assumptions that mountainous regions provide natural hurricane protection
- Provided quantitative framework for disaster preparedness in previously "low-risk" inland areas
- Addressed hurricane causing $53-59.6B in damage, 107+ deaths in NC, and affecting 126,000+ homes

**Interactive Tools & Applications:**

- Developed Earth Engine applications for real-time damage visualization and assessment
- Created interactive vegetation health monitoring system for pre/post disaster comparison
- Integrated multi-sensor approach combining InSAR, optical, and elevation data

[Full Research Paper (60+ pages)](https://docs.google.com/document/d/1Auc4MV3HTTXLJxeqGQxV3w1Fe4n1zq7n/edit?usp=drive_link&ouid=118101474778123654628&rtpof=true&sd=true)
<a href='https://ee-degarmocjd.projects.earthengine.app/view/vegetationhealths1-s2'>Interactive Vegetation Health Application</a>

**Technologies:** Sentinel-1 InSAR (SLC, IW mode), SNAP/SNAPPY, Python (rasterio, GDAL, scikit-learn, NumPy), Sentinel-2, Google Earth Engine, ISCE2, Copernicus DEM, MAXAR WorldView, Getis-Ord Gi\*, Local Moran's I, Maximum-Likelihood Change Detection, Enhanced Spectral Diversity Coregistration

**Research Significance:** Among the first comprehensive coherence change detection studies of inland mountainous hurricane impacts. Established new benchmarks for SAR-based disaster assessment in topographically complex environments. Contributed to enhanced understanding of hurricane impacts in regions previously considered low-risk, with direct implications for climate adaptation and disaster risk reduction strategies.
