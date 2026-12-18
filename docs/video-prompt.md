# Seed-to-Export Video & Facility Media Guide

## 1. AI Video Generation Prompt (Google Veo / Runway Gen-3 / Kling)
Use the prompt below to generate your custom cinematic video, then save the exported MP4 file to:
`public/videos/seed-to-processing.mp4`

> **Prompt:**
> `Cinematic 4K photorealistic time-lapse macro video: red chilli seeds planted in rich Indian soil sprouting into lush green plants with bright red chillies, transitioning smoothly into sun-drying in Guntur, stainless-steel Buhler optical color sorting, clean HTST steam sterilization mist, and crisp red chilli pods filling export jute sacks stamped ABHI GLOBAL EXPORTS, warm natural sunlight, shallow depth of field, 24fps filmic motion.`

The **"From Seed to Global Container"** showcase on the homepage and `/processing-plant` automatically detects `/videos/seed-to-processing.mp4` when present, and also includes an interactive 7-stage Framer Motion timeline + Before/After Sortex comparison slider that works seamlessly even before the video file is uploaded.

---

## 2. Custom Processing Facility Photos
To display real photographs of your plant on `/processing-plant`, drop your 8 JPG files into `public/images/facility/` with these exact filenames:

1. `cold-storage.jpg` — Step 01: Cold Storage & Warehousing
2. `air-cleaning.jpg` — Step 02: Aspirated Air Cleaning
3. `destemming.jpg` — Step 03: Automated Destemming
4. `sortex.jpg` — Step 04: Optical Color Sorting (Buhler Sortex)
5. `milling.jpg` — Step 05: Milling & Pulverization
6. `htst-sterilizer.jpg` — Step 06: Continuous HTST Steam Sterilization
7. `metal-detector.jpg` — Step 07: Metal Detection & Quality Lab
8. `packing.jpg` — Step 08: Sanitary Automated Packing
