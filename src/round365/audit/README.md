# Checking lamp visibility

Run this from the audit folder with Python 3, Node, the project’s Playwright dependency and Chromium. The game and the renderer are read from the checkout. Use the accompanying Round 365 page to reproduce these results from a later checkout.

```sh
export CHROMIUM=/usr/bin/chromium
node ../../round346/audit/capture.cjs visibility.js /tmp/lenses ../../../index.html '1[789]|2[0-9]|3[012]' h,l,v
python3 summarize.py /tmp/lenses current.csv
```

For the baseline, substitute the Round 364 game page, use `h` and pass `--baseline` after the CSV path. The model tests also exercise concave outlines, winding and the match between the illuminated cover and the backing.

The capture reads daylight geometry with the vehicle in its neutral pose. It selects the main lamp facets and the corresponding front or rear half of the body. It projects both onto planes normal to the viewing direction, once for each end and side at 0°, 20°, 38°, 50° and 68°. The side is the visible side of the car in vehicle coordinates. At 0° left and right are checked separately.

For each overlapping pair of projected triangles the script clips the footprint, interpolates depth on both triangles and clips again at a depth difference of 0.1 mm. Areas of 0.0001 mm² or less are ignored. The backing column includes the seal, the return and the dark surface below the glass. The other column covers nearby body mesh parts. An intersection can involve several triangles. Projected areas and overlap areas are sums over triangle pairs and can include duplicates. They are unsuitable for estimating how many screen pixels are visible.

The probe checks daylight geometry at the listed directions. It excludes the separate glass mesh, undercarriage, optional night equipment and the consequences of collision damage. The wing, bumper, grille and other opaque structures in the body mesh are included. The wheel clearance and hinge tests use different checks.
