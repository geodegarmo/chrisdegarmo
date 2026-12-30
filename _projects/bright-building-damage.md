---
title: "Instance-Level Building Damage Mapping: CVPR 2026 BRIGHT Challenge"
subtitle: "Computer Vision Challenge Entry"
date: 2026-05-01  # approximate (CVPR 2026), used for sort order only
tags: [Machine Learning, SAR/InSAR, Disaster Response]
thumbnail: images/thumbs/bright-building-damage.jpg
image: images/bright-building-damage/optical-sar-fusion-illustration.png  # social preview image
summary: "All-weather, instance-level building damage mapping with Mask R-CNN adapted to fuse optical RGB and SAR input."
description: "All-weather, instance-level building damage mapping with Mask R-CNN adapted to fuse optical RGB and SAR input."
featured: false
community: true  # also listed on the Community page
---

Entered the BRIGHT challenge (CVPR 2026 workshop) for all-weather, instance-level building damage mapping. Adapted Mask R-CNN to a 4-channel input that fuses optical RGB with SAR, so damage can be detected through cloud cover.

- Reached about 0.17 segmentation AP after 30 epochs, trained on a single RTX 4070 SUPER
- Custom data loading and model changes for multimodal (optical + SAR) input

**Technologies:** PyTorch, Mask R-CNN, SAR/optical fusion, Python
