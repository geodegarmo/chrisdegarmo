---
title: "Topographic Data Store (TDS) Production Tooling"
subtitle: "Geospatial Analyst | GeoOwl | June 2026 to Present"
date: 2026-06-01  # start date: June 2026 to Present
tags: [Software]
thumbnail:  # no image yet: the card shows a generated placeholder
summary: "C# ArcGIS Pro add-ins, Arcade attribute rules and validation tools that automate Topographic Data Store editing and QC."
description: "C# ArcGIS Pro add-ins, Arcade attribute rules and validation tools that automate Topographic Data Store editing and QC."
featured: false
---

Production and QC of Topographic Data Store (TDS) vector data, with a focus on automating repetitive editing and validation in ArcGIS Pro.

**Tools built:**

- **QAC auto-fix add-in (C#):** repairs QC-flagged geometry errors (coverage failures, duplicate vertices) by snapping noisy vertices to the authoritative QC coordinates; offers a batch fix inside a single undoable edit operation plus a step-through mode that zooms to each record for review, and reports any invalid geometries it skips
- **Feature-creation add-in (C#):** ribbon tool that automates building a common feature type
- **Arcade attribute rules:** geodesic-area validation that classifies water bodies by size thresholds
- **Offline specification browser:** Python terminal app for searching the TDS extraction guide in air-gapped environments
- Evaluated ArcGIS Pro's GeoAI embeddings tools for automated QC

**Technologies:** ArcGIS Pro SDK, C#, .NET, Arcade, ArcPy, Python
