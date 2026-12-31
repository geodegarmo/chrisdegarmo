---
title: "Water Quality Prediction: EY AI & Data Challenge 2026"
subtitle: "Competition Entry | Optimizing Clean Water Supply"
date: 2026-03-01  # approximate (2026 challenge), used for sort order only
tags: [Machine Learning]
thumbnail: images/thumbs/ey-water-quality.jpg
image: images/ey-water-quality/vaal-river-drainage-sample-sites.jpg  # social preview image
summary: "Machine learning prediction of river water quality at sampling sites across South Africa, including the Vaal River area, with a top-ten leaderboard submission."
description: "Machine learning prediction of river water quality at sampling sites across South Africa, including the Vaal River area, with a top-ten leaderboard submission."
featured: true
community: true  # also listed on the Community page
---

Built a machine learning model to predict river water quality (alkalinity, conductance and phosphorus) at sampling sites across South Africa, including the Vaal River area, reaching a top-ten leaderboard submission.

- Mosaicked Copernicus DEM tiles and ran a full hydrological workflow (fill, flow direction, flow accumulation, stream extraction, basin delineation and slope) with ArcPy and GDAL
- Used watershed delineation and terrain analysis to give each sampling site its upstream landscape context
- Acquired, cleaned and integrated in-situ water chemistry and environmental data from multiple public sources into a single training dataset

**Technologies:** Python, machine learning, ArcPy (Spatial Analyst), GDAL, Copernicus DEM
