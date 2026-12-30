# Driver clearance checks

Run from this directory after installing the project dependencies. The scan also uses Chromium, a C++17 compiler and Python with NumPy. Each run retains the binary captures under the temporary directory printed to stderr.

```sh
CHROMIUM=/usr/bin/chromium sh audit.sh > /tmp/driver-fit.csv
git show models/fleet-361:index.html > /tmp/round361.html
CHROMIUM=/usr/bin/chromium sh audit.sh /tmp/round361.html h '23' > /tmp/linnet.csv
```

For an earlier build, use its unbundled index.html from the corresponding branch. The optional second argument selects detail levels and the third selects roster numbers. The test reads the car factory in that build. It uses the capture wrapper from Round 346 and the edge-to-triangle intersection code from Round 168.

A car has two reference poses, 17 positions each for clutch, throttle, right brake, left brake and clutch with a throttle blip, then five 14-frame transitions at 60 Hz. The controls are driven directly through the crew animator with a stationary body. Positions come from the skeleton and skin weights. High and Low use the full crew in this test. Very Low uses the coarse crew.

Each line covers one car at one quality setting.

- `door_pairs` counts door trim triangles crossing cage triangles. `seat_pairs` checks bucket shells against the cage. Straps and tube sleeves have their own materials and are excluded.
- `control_pairs` checks the neutral lever, handbrake and steering wheel against the cage, footwell, trays, fascia, instrument and tunnel surfaces identified in the script.
- `strokes` counts the sampled positions of three individual pedals. `pedal_hits` counts positions that cross the interior. The shaft and bearing are allowed to meet the end of the shank within 25 mm of its pivot.
- `leg_frames` counts poses in which a thigh, shin or boot crosses a rigid interior surface or a lever. `shoe_frames` includes leg or boot contacts with the pedals and contacts between boots. `rim_frames` counts contacts with the steering wheel.
- `head_pairs` checks helmet geometry against cage tubes. `navigator_pairs` checks the navigator's boots against rigid interior surfaces. Both are measured in the reference pose.

This checks surface crossings. Seat cushions, head pads, hand contact and restraint webbing are outside the leg test. The routine does not determine occupant safety, detect every coplanar or contained surface, simulate a crash or cover every combination of movement.
