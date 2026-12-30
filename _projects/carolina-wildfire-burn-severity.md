---
title: "Wildfire Burn Severity: March 2025 Carolinas Fires"
subtitle: "Independent Project | Sentinel-2 Burn Severity Analysis"
date: 2025-03-26
tags: [Disaster Response]
thumbnail: images/thumbs/carolina-wildfire-burn-severity.jpg
image: images/wildfire/black-cove-complex-burn-severity.jpg  # social preview image
summary: "Sentinel-2 burn severity maps of six fires from the March 2025 wildfires in North and South Carolina."
description: "Sentinel-2 burn severity maps of six fires from the March 2025 wildfires in North and South Carolina."
featured: false
---

<a href="images/wildfire/black-cove-complex-burn-severity.jpg"><img alt="Black Cove Complex wildfires, Polk and Henderson counties, North Carolina: Sentinel-2 false color before (March 11, 2025) and during the fire (March 26, 2025), and burn severity (dNBR) for the Black Cove, Deep Woods and Fish Hook fires" src="images/wildfire/black-cove-complex-burn-severity.jpg"/></a>
*Black Cove Complex, NC: before (March 11) and during the fire (March 26), with burn severity (dNBR) for the Black Cove, Deep Woods and Fish Hook fires*

**What I did:** compared Sentinel-2 images from before and during each fire using the change in Normalized Burn Ratio (dNBR), corrected the Sentinel-2 reflectance offset, and mapped six fires: Black Cove, Deep Woods and Fish Hook in North Carolina, and Covington Drive, Table Rock and Persimmon Ridge in South Carolina.

<a href="images/wildfire/covington-drive-burn-severity.jpg"><img alt="Covington Drive wildfire, Carolina Forest, Horry County, South Carolina: Sentinel-2 false color before (February 28, 2025) and during the fire (March 3, 2025), and burn severity (dNBR)" src="images/wildfire/covington-drive-burn-severity.jpg"/></a>
*Covington Drive fire, Carolina Forest, SC: before (February 28) and during the fire (March 3), with burn severity (dNBR)*

<a href="images/wildfire/table-rock-complex-burn-severity.jpg"><img alt="Table Rock Complex wildfires, Pickens and Greenville counties, South Carolina: Sentinel-2 false color before (March 11, 2025) and during the fire (March 26, 2025), and burn severity (dNBR) for the Table Rock and Persimmon Ridge fires, with smoke over part of the burns" src="images/wildfire/table-rock-complex-burn-severity.jpg"/></a>
*Table Rock Complex, SC: before (March 11) and during the fire (March 26), with burn severity (dNBR) for the Table Rock and Persimmon Ridge fires; smoke hides part of the burns*

**Limits:**

- Every "after" image was taken while the fire was still burning, so these are not final perimeters or final severity.
- Smoke hides part of the Table Rock Complex.
- Not field validated.

**Technologies:** Python, Rasterio, NumPy, SciPy, Matplotlib, Sentinel-2

*Contains modified Copernicus Sentinel data 2025.*
