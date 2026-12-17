## Portfolio
---

### Recent Highlights (2026)

- **Geospatial Analyst, GeoOwl:** Topographic Data Store (TDS) production and QC, building C# ArcGIS Pro add-ins and validation tooling
- **Nepal-Tibet landslide InSAR:** coherence-based landslide detection with Sentinel-1 and NISAR, tied into NASA LHASA; two short papers in preparation
- **Pisgah National Forest:** 11-map Hurricane Helene blowdown and hazardous fuels analysis (lidar, Sentinel-2, Landsat thermal, NISAR, LANDFIRE) plus an ML landcover training-data pilot
- **Atlas Desk:** released a free, open-source desktop and web GIS for the #30DayMapChallenge
- **Sea Island, GA:** drone LiDAR survey of coastal erosion (DJI M300 + L1, RTK ground control)
- **CVPR 2026 BRIGHT Challenge:** instance-level building damage mapping with RGB + SAR fusion
- **EY AI & Data Challenge 2026:** machine learning water quality prediction for South Africa's Eastern Cape, with a top-ten leaderboard submission
- **Credentials:** M.S. Geospatial Technologies (University of Oklahoma, Dec 2025), FAA Part 107 Remote Pilot, GISP exam scheduled January 2027, FME training underway
- **Community:** Treasurer, GPN Carolina Chapter; co-leading an AI-in-GIS readiness workshop for North Carolina government GIS programs

---

### Landslide Detection with InSAR Coherence: 2026 Nepal-Tibet (Gyirong) Event
**Independent Research | In Progress**

<a href="images/landslide/layout1_nisar_pre_co_post.jpg"><img src="images/landslide/layout1_nisar_pre_co_post.jpg"/></a>
*NISAR L-band coherence before, across and after the 26 August 2026 ice-rock avalanche and debris flow in the Bhote Koshi corridor*

Building a coherence-based landslide detection product, starting with the 26 August 2026 Langtang Lirung to Gyirong ice-rock avalanche and debris flow on the Nepal-Tibet border. The product pairs C-band Sentinel-1 and L-band NISAR interferometry and tests whether radar-observed surface change adds what NASA's LHASA rainfall-based landslide nowcast misses.

**Preliminary Results (NISAR data are provisional):**

- On the main deposit, median NISAR coherence fell from 0.60 before the event to 0.20 across it and recovered only to 0.31 afterward, while stable forest reference areas rose from 0.39 to 0.51
- Where both sensors had usable data, NISAR flagged 68.5% of mapped change pixels versus 38.7% for Sentinel-1, with no false alarms across 109 stable forest pixels
- On LHASA's 1 km grid, the NISAR detected fraction separated changed from unchanged cells with an AUC of 0.91 (Sentinel-1: 0.85), compared with 0.38 for the LHASA nowcast

<a href="images/landslide/layout3_s1_vs_nisar.jpg"><img src="images/landslide/layout3_s1_vs_nisar.jpg"/></a>
*Sentinel-1 C-band versus NISAR L-band coherence change and detection rates by river reach*

<a href="images/landslide/layout4_lhasa_vs_radar.jpg"><img src="images/landslide/layout4_lhasa_vs_radar.jpg"/></a>
*LHASA rainfall nowcast compared with radar-detected change on LHASA's 1 km grid*

<details>
<summary><b>More figures from this project</b></summary>
<br>
<a href="images/landslide/layout2_digitized_reference_polygons.jpg"><img src="images/landslide/layout2_digitized_reference_polygons.jpg"/></a>
<p><i>Reference polygons for scoring the coherence-change product: 11 hand-digitized and 66 automated polygons on PlanetScope imagery</i></p>
<a href="images/landslide/fig05_cohchange_s1_nisar.jpg"><img src="images/landslide/fig05_cohchange_s1_nisar.jpg"/></a>
<p><i>Pre-event baseline, co-event and coherence change for Sentinel-1 (top) and NISAR (bottom) across the Langtang region</i></p>
</details>

**Approach:**

- Local InSAR processing with ISCE2/ISCE3 (NASA Earthdata), rather than on-demand cloud services, for full control over pair selection and parameters
- One consistent band and track configuration per sensor, with no mixed C/L-band pairs, so coherence loss is comparable across dates
- All products resampled to a shared 30 m grid; reference polygons digitized in QGIS from high-resolution Planet imagery
- Custom dataset (`geogarmeux_insar`) built for reproducible processing

**Outputs in preparation:** short papers targeting *Landslides* (Springer) and *IEEE Geoscience and Remote Sensing Letters*

**Technologies:** NISAR, Sentinel-1, ISCE2/ISCE3, MintPy, NASA LHASA, Planet imagery, QGIS, Python (NumPy, SciPy, scikit-image, rasterio, GeoPandas), Copernicus GLO-30 DEM

---

### Post-Helene Blowdown and Hazardous Fuels Analysis: Pisgah National Forest
**Analysis and Cartography | December 2026**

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

**Technologies:** ArcGIS Pro, FME, airborne lidar (USGS 3DEP, NC Phase 5, 2025 post-Helene), Sentinel-2, Landsat 8/9 thermal, NISAR, LANDFIRE 2025, Python, PyTorch

---

### Atlas Desk: Open-Source Lightweight GIS
**GeoGarmeux Spatial Industries | Released November 2026 (#30DayMapChallenge)**

<!-- Add screenshot here, e.g. <img src="images/atlas_desk.png"/> and a link to the GitHub repo -->

A free, lightweight GIS with a familiar ArcGIS Pro-style layout, available as a web app and a native macOS desktop build. Released as open-source software on GitHub as my #30DayMapChallenge contribution.

**Features:**

- ArcGIS Pro-style interface (contents pane, map view, ribbon-style tools)
- Built-in 3D Globe window
- Layer support ported from the open-source Akashic project
- Roadmap: File Geodatabase (.gdb) reading and AI object detection (ships, trains, vehicles, aircraft) using imagery embeddings

**Technologies:** JavaScript/TypeScript, web mapping, macOS desktop packaging, GitHub Pages

---

### Coastal Erosion Survey with Drone LiDAR: Sea Island, Georgia
**sUAS Survey | Analysis in Progress**

<!-- Add point cloud or DEM-of-difference image here -->

Flew a drone LiDAR survey along the coastline near Sea Island, GA to measure shoreline and dune erosion.

- DJI Matrice 300 RTK with a Zenmuse L1 LiDAR sensor
- Ground control points collected with a Carlson BRx7 GNSS receiver for survey-grade accuracy
- Point cloud processing and erosion analysis in ArcGIS Pro

**Technologies:** DJI M300 RTK, Zenmuse L1, Carlson BRx7 GNSS, ArcGIS Pro, FAA Part 107 operations

---

### Topographic Data Store (TDS) Production Tooling
**Geospatial Analyst | GeoOwl | June 2026 to Present**

Production and QC of Topographic Data Store (TDS) vector data, with a focus on automating repetitive editing and validation in ArcGIS Pro.

**Tools built:**

- **QAC auto-fix add-in (C#):** repairs QC-flagged geometry errors (coverage failures, duplicate vertices) by snapping noisy vertices to the authoritative QC coordinates; offers a batch fix inside a single undoable edit operation plus a step-through mode that zooms to each record for review, and reports any invalid geometries it skips
- **Feature-creation add-in (C#):** ribbon tool that automates building a common feature type
- **Arcade attribute rules:** geodesic-area validation that classifies water bodies by size thresholds
- **Offline specification browser:** Python terminal app for searching the TDS extraction guide in air-gapped environments
- Evaluated ArcGIS Pro's GeoAI embeddings tools for automated QC

**Technologies:** ArcGIS Pro SDK, C#, .NET, Arcade, ArcPy, Python

---

### Instance-Level Building Damage Mapping: CVPR 2026 BRIGHT Challenge
**Computer Vision Challenge Entry**

Entered the BRIGHT challenge (CVPR 2026 workshop) for all-weather, instance-level building damage mapping. Adapted Mask R-CNN to a 4-channel input that fuses optical RGB with SAR, so damage can be detected through cloud cover.

- Reached about 0.17 segmentation AP after 30 epochs, trained on a single RTX 4070 SUPER
- Custom data loading and model changes for multimodal (optical + SAR) input

**Technologies:** PyTorch, Mask R-CNN, SAR/optical fusion, Python

---

### Water Quality Prediction: EY AI & Data Challenge 2026
**Competition Entry | Optimizing Clean Water Supply**

Built a machine learning model to predict river water quality (alkalinity, conductance and phosphorus) at sampling sites across South Africa's Eastern Cape, reaching a top-ten leaderboard submission.

- Mosaicked Copernicus DEM tiles and ran a full hydrological workflow (fill, flow direction, flow accumulation, stream extraction, basin delineation and slope) with ArcPy and GDAL
- Used watershed delineation and terrain analysis to give each sampling site its upstream landscape context
- Acquired, cleaned and integrated in-situ water chemistry and environmental data from multiple public sources into a single training dataset

**Technologies:** Python, machine learning, ArcPy (Spatial Analyst), GDAL, Copernicus DEM

---

### QGIS Training Content and Automated QC
**Ambitus | April to September 2026**

Wrote and quality-checked QGIS training tasks, and built a Python package to automate the review.

- QC checks for task structure, language, naming, and rubric-to-prompt alignment
- OpenCV + Tesseract layout element detector with an `inspect-layout` command-line tool for checking map layouts
- Authored task prompts and rubrics covering multi-scale map generalization, Red Relief Image Maps (RRIM), NHD rule-based symbology, stream extraction, contour derivation, terrain characterization, and land price surfaces

**Technologies:** Python, QGIS, OpenCV, Tesseract OCR, CLI tooling

---

### Hurricane Helene Impact Analysis Using Google Earth Engine

<img src="images/Pre_Flood_VV-VH_Vegetation_Index.jpg"/>
<img src="images/Post_Flood_VV-VH_Vegetation_Index.jpg"/>
*VV-VH radar vegetation index showing vegetation health changes across the study region*


**Key Results:**

- Mapped massive and destructive landslide at Wash Creek (35.45, -82.68) with a total of 19,226 m² affected area (reach out for landslide drone video)
- Created a 3d mesh using Gaussian Splatting
- Quantified vegetation health changes using VV-VH radar vegetation index
- Developed interactive Earth Engine applications for damage visualization 

<a href='https://ee-degarmocjd.projects.earthengine.app/view/vegetationhealths1-s2'>Interactive Vegetation Health Application</a>


**Technologies:** Google Earth Engine, Python, ArcGIS Pro, sUAS Mapping


### Hurricane Helene Disaster Assessment: SAR Coherence Change Detection
**Master's Capstone Project | University of Oklahoma**

<img src="images/hurricane_helene_spatial_analysis.png"/>
*Comprehensive 6-panel spatial coherence analysis showing pre/post event coherence, change detection, and statistical validation (Gi*, Moran's I)*

<img src="images/detailed_temporal_coherence_trend.png"/>
*Temporal coherence trends revealing 3-phase recovery pattern and optimal 12-day baseline performance across 132-day monitoring period*



<img src="images/before.jpg"/> 
<img src="images/layout_polygons30dayMapChallenge.jpg"/> 
*Ground truth validation with imagery: Swannanoa River area before and after Hurricane Helene, showing catastrophic surface disruption detected via coherence loss in S1 and verified with high-res imagery*

First comprehensive application of SAR coherence change detection to a major inland hurricane event in mountainous terrain. Developed automated Python workflows for operational disaster response, processing 21 Sentinel-1A interferograms across 132 days to map flood inundation, landslides, and surface modifications across Western North Carolina's complex Appalachian topography.

**Comprehensive Damage Assessment:**

- Processed 8.7M pixels at 10m resolution covering Western NC's hurricane-affected region
- Detected surface changes across 19.3% of study area (1.7M pixels) with significant coherence loss
- Mapped individual landslide at (35.45, -82.68) with 19,226 m² affected area using UAS optical analysis
- Quantified vegetation health changes using VV-VH radar vegetation index for ecosystem impact assessment
- Validated 8.8% of study area as statistically significant change using Getis-Ord Gi* and Local Moran's I spatial statistics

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

**Technologies:** Sentinel-1 InSAR (SLC, IW mode), SNAP/SNAPPY, Python (rasterio, GDAL, scikit-learn, NumPy), Sentinel-2, Google Earth Engine, ISCE2, Copernicus DEM, MAXAR WorldView, Getis-Ord Gi*, Local Moran's I, Maximum-Likelihood Change Detection, Enhanced Spectral Diversity Coregistration

**Research Significance:** Among the first comprehensive coherence change detection studies of inland mountainous hurricane impacts. Established new benchmarks for SAR-based disaster assessment in topographically complex environments. Contributed to enhanced understanding of hurricane impacts in regions previously considered low-risk, with direct implications for climate adaptation and disaster risk reduction strategies.

---

### Wildfire Detection Using Deep Learning
**R&D Project | Wiser Imagery Services**

Developed PyTorch-based deep learning models for automated wildfire detection from satellite imagery. Compared CNN architectures with traditional Support Vector Machine approaches for real-time fire monitoring applications.

**Key Results:**
<img src="images/FoundationTests.png"/> 
<img src="images/FoundationTests 2.png"/> 


**Technologies & Systems:** PyTorch, Python, Sentinel-2, HuggingFace Checkpoints

---

### Continental-Scale Land Cover Classification Pipeline
**Current Development Project**



Building an operational 2.5-meter resolution land cover pipeline for continental-scale processing using Sentinel-2 imagery and super-resolution techniques. Designed for efficient processing of large geographic areas with DASK and cloud computing.

**Key Features:**

- 2m resolution output from 10m Sentinel-2 input
- Scalable architecture using DASK for parallel processing
- AWS integration for large-scale deployment


**Technologies:** Python, PyTorch, DASK, AWS, Sentinel-2, GDAL, Rasterio, NAIP Imagery

---

### Custom ArcGIS Pro Tooling Development
**R&D Project | Wiser Imagery Services**


Developed custom ArcGIS Pro add-in tools to automate cartographic workflows, improving team efficiency for elevation annotation and contour labeling tasks.

**Tools Created:**

- Automated contour annotation system
- Intelligent elevation labeling with conflict avoidance



**Technologies:** ArcGIS Pro SDK, C#, Visual Studio

---

### Interactive Geospatial Web Applications
**Google Earth Engine Development**

<img src="images/earth-engine_app.jpg"/>

Created interactive Earth Engine applications for geospatial analysis and data export workflows.

**Applications:**

- <a href='https://ee-degarmocjd.projects.earthengine.app/view/clipdems'>DEM Clipping and Export Tool</a> - User-drawn AOI extraction
- <a href='https://ee-degarmocjd.projects.earthengine.app/view/vegetationhealths1-s2'>Hurricane Helene Vegetation Health Monitor</a> - Pre/post disaster assessment

**Technologies:** Google Earth Engine, JavaScript, Python

---

### Global-Scale RGB Composite Generation
**Scalable Satellite Image Processing**

<img src="images/RGB_Image_SanFrancisco.png"/>
<img src="images/rgb_showing_urbanhotspots.png"/>

Developed cloud-based pipeline for generating global-scale RGB composites from Sentinel-2 imagery using distributed computing frameworks.

<a href='https://github.com/geodegarmo/maxar_project'>GitHub Tutorial</a>

**Technologies:** Python, DASK, AWS, Sentinel-2, Visual Studio Code

---

### GeoGarmeux Spatial Industries
**Founder | Asheville, NC**

My geospatial company, focused on drone surveying, custom geospatial software, and 3D-printed terrain models. Registered with SAM.gov for federal contracting (2026).

- **3D-printed topographic models:** climbing-area terrain models sold through the <a href='https://geogarmeux-shop.vercel.app'>GeoGarmeux shop</a> (Next.js with Stripe checkout), including a Shortoff Mountain model with hypsometric shading and climbing route markers designed in Blender
- **sUAS surveying:** drone LiDAR and photogrammetry services in North Carolina
- **GovConHouse:** AI agent platform for federal contract matching and bid drafting (FastAPI, Next.js, LangGraph, pgvector)

<a href='https://geogarmeux-spatial-industries.pages.dev'>Company Website</a>

**Technologies:** Blender, 3D printing, Next.js, Stripe, FastAPI, LangGraph, PostgreSQL/pgvector

---

### Professional Development and Community

**Education and Credentials**

- M.S. Geospatial Technologies, University of Oklahoma (December 2025)
- B.S. Geology
- FAA Part 107 Remote Pilot Certificate
- GISP exam scheduled for January 2027
- FME (Safe Software) training and certification in progress

**GPN Carolina Chapter (Geospatial Professional Network)**

- Chapter Treasurer
- Helping plan the chapter's February conference and leading outreach to speakers and partner organizations
- Leading the rebrand from Carolina URISA to GPN Carolina, including a new logo and website
- Preparing a hands-on workshop on geospatial foundation models (Prithvi, Clay) covering fine-tuning and embeddings with TorchGeo and TerraTorch

**AI Readiness in Government GIS Workshop**

- Co-leading a half-day interactive workshop with Christina Hupy (GTG) for North Carolina local and state government GIS programs; attendees complete an AI Readiness Assessment for their organization, with a Hurricane Helene damage assessment case study

---

<a href="https://www.linkedin.com/in/christopher-degarmo-m-s-856ba758/">Connect with me on LinkedIn</a>
