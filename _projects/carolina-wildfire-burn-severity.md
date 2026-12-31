---
title: "Wildfire Burn Severity: March 2025 Carolinas Fires"
subtitle: "Independent Project | Sentinel-2 Burn Severity Analysis"
date: 2025-03-26
tags: [Disaster Response]
thumbnail: images/thumbs/carolina-wildfire-burn-severity.jpg
image: images/wildfire/black-cove-complex-burn-severity.jpg  # social preview image
summary: "Sentinel-2 burn severity maps of six fires covering about 25,700 acres from the March 2025 wildfires in North and South Carolina."
description: "Sentinel-2 burn severity maps of six fires covering about 25,700 acres from the March 2025 wildfires in North and South Carolina."
featured: false
---

<a href="images/wildfire/black-cove-complex-burn-severity.jpg"><img alt="Black Cove Complex wildfires, Polk and Henderson counties, North Carolina: Sentinel-2 false color before (March 11, 2025) and during the fire (March 26, 2025), and burn severity (dNBR) for the Black Cove, Deep Woods and Fish Hook fires" src="images/wildfire/black-cove-complex-burn-severity.jpg"/></a>
*Black Cove Complex, NC: burn severity, March 11 to March 26, 2025*

**What I did:** compared Sentinel-2 images from before the fires, during or soon after them, and one year later, using the change in Normalized Burn Ratio (dNBR). Corrected the Sentinel-2 reflectance offset, and compared the results with the official fire outlines.

<a href="images/wildfire/black-cove-complex-after.jpg"><img alt="Black Cove Complex wildfires, Polk and Henderson counties, North Carolina, one year later: Sentinel-2 false color on March 11, 2025, March 26, 2025 and March 28, 2026, and the change still visible (dNBR) from March 11, 2025 to March 28, 2026 inside the official outlines of the Black Cove, Deep Woods and Fish Hook fires" src="images/wildfire/black-cove-complex-after.jpg"/></a>
*Black Cove Complex, NC (Black Cove 3,502, Deep Woods 3,969 and Fish Hook 199 acres): one year later, March 11, 2025 to March 28, 2026*

<a href="images/wildfire/covington-drive-after.jpg"><img alt="Covington Drive wildfire, Carolina Forest, Horry County, South Carolina: Sentinel-2 false color on February 28, 2025, April 17, 2025 and February 23, 2026, and burn severity (dNBR) from February 28 to April 17, 2025 inside the official fire outline" src="images/wildfire/covington-drive-after.jpg"/></a>
*Covington Drive fire, Carolina Forest, SC (2,059 acres): February 28 to April 17, 2025*

<a href="images/wildfire/table-rock-complex-after.jpg"><img alt="Table Rock Complex wildfires, upstate South Carolina and Transylvania County, North Carolina, one year later: Sentinel-2 false color on March 11, 2025, March 26, 2025 and March 28, 2026, and the change still visible (dNBR) from March 11, 2025 to March 28, 2026 inside the official outlines of the Table Rock and Persimmon Ridge fires" src="images/wildfire/table-rock-complex-after.jpg"/></a>
*Table Rock Complex, SC and NC (Table Rock 13,845 and Persimmon Ridge 2,128 acres): one year later, March 11, 2025 to March 28, 2026*

**Limits:**

- The first Black Cove Complex map was made before the fires were out, so it isn't final severity.
- The one-year maps show change that lasted, not peak severity.
- The west tip of the Table Rock fire is cropped.
- Not field validated.

**Technologies:** Python, Rasterio, NumPy, SciPy, Matplotlib, Sentinel-2

*Contains modified Copernicus Sentinel data 2025, 2026. Fire outlines and sizes: National Interagency Fire Center.*
