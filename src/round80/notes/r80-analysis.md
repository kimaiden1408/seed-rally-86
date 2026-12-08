# Round 80 working notes: the tyre bank (bettertiresounds.bank, its Lua driver, GUIDs.txt)

Tools: tools/fev80.py (the bank's events, sheets, curves), survey80.py, ana80.py, imp80.py, sheet80.py; clips decoded to
/home/claude/fmod80/wav (FSB5 Vorbis, 48 kHz; nothing of them goes in the game). Game renders: harness/scenes80.js,
results/r80/base (round 79 build).

## The bank as the designer built it (decode80.txt)

8 events, 62 clips. Parameters set per wheel by the Lua (CSP app "Better Tire Sounds"):
- asphalt: roll_asph_low / med / high crossfaded by timbre (low 0-0.48, med 0.05-0.95, high 0.52-1); timbre = tyre's
  profile (aspect 0.2 -> 0.35 ... 1.2 -> -0.2) + 0.25 + 0.2 if treaded. speed = v x 0.015 (v m/s; 1 at 240 km/h) ^1.1;
  track volume -42 dB at 0 -> 0 dB at speed 0.3 (72 km/h); EQ mid -9 dB -> 0 over 0-0.25, top -6 -> -12 dB over 0-1.
  No pitch change with speed: level only (volume = speed x 0.7 +-0.1 by load).
- skid: skid_long_noise (timbre 0-0.2), skid_med_noise_pingpong (0.02-0.6), skid_long_hq (0.25-0.95),
  skid_med_chatter (0.65-1); timbre = tyre pressure (0.1 low .. 0.7 high) + wheel speed (+0.2 at 200 rad/s) + profile.
  pitch -1..1 -> each clip +-0.65..0.75 octave; pitch = width (0.55 at 5 cm .. 0 at 50 cm) - 0.3 over ndSlip 1->8
  - load (up to 0.6, ^1.5) - slip angle (0.1) - low pressure (0.2) + slip ratio (0.3, ^0.35) + Perlin wander at large
  slip angles. volume from ndSlip 0.4-3.2 (^0.25) x load (0-500 N, ^0.5); distortion with load.
- rumble (kerb): synthetic pulse trains '5hz' (on pitch 1-260) and '20hz' (20-600), auto-pitched: pitch = v / 0.81 m
  (ribs per second); 'concrete' (rough rolling) by ndSlip. Distortion 0.4.
- suspension: 'GreenNoise' (a synthetic noise, hump at 500 Hz) by |suspension velocity| / 10 m/s ^0.7; 'rattle_old' by
  |suspension acceleration| / 80 m/s2 ^2.
- grass: 'dirt' at low slip -> 'leaves' at high slip (ndSlip 0-5); sand (and gravel at half slip): 'gravel_fine' ->
  'sand'.
- brakes: 'brakes' (0.15 road cars) and 'Ferruccio_trans' (0.6 race cars) by pedal x bias, EQ opened by pressure.
- impact: plastic (timbre 0: cars under 250 kg) / metal (0.5) / carbon (1: race cars after 1985), small (strength
  0-0.3) / medium (0.2-0.7) / large (0.5-1); strength from collision depth 0.002-0.04 m ^1.5.
- every event: inside = a convolution reverb (cabin) -28 dB -> 0, dry -3 dB.

## Measured (ana80 / imp80)

Rolling (third octaves against the strongest; all three steady Gaussian noise, modulation index 0.52-0.55 in every
band, i.e. no rotation or tread beat; engine lines in the low end: 34.4/68.8 Hz, 54-56 Hz):
- low  : 250-315 Hz 0; 1 kHz -2; 2 kHz -8; 2.5 -13; 3.15 -18; 4 -19; 6.3 -22; 10 k -26. centroid 428 Hz.
- med  : 1 kHz 0; 1.25 -1; 1.6 -5; 2 -11; 2.5 -17; 3.15 -22; 4 -24; 6.3 -30; 10 k -35. 125-800 Hz -4 to -8. 691 Hz.
- high : 1 kHz 0; 1.6 -5; 2 -5; 2.5 -9; 3.15 -14; 4 -18; 6.3 -24; 10 k -28. 905 Hz.
- all three share a hump at 950-1200 Hz (peak 960 Hz), and fall 8-12 dB an octave above 1.25 kHz (as the TRL's lorry
  tyres: level to 800 Hz, then about 30 dB a decade).
Game (round 79) tarmac outside, 30 m/s: flat 630 Hz-2 kHz, 4 kHz -6, 6.3 k -8, 10 k -11: 10-20 dB too bright above
2.5 kHz; centroid 567 Hz at 10 m/s -> 2365 Hz at 60 m/s (the roar band slides with speed); level +11.7 dB 10->20 m/s
but only +5.4 dB 30->60 m/s (sm(3,45,v) caps it). Physics: p^2 = A2(f) U^2 (tyre vibration) + A4(f) U^4 (air flow:
air pumping, dominant above 1 kHz) (Chalmers); 9-13 dB per doubling of speed (TRL); peak near 1 kHz.

Skid (squeal):
- skid_long_hq (clean): tone 994 Hz (track median 1014, p5-p95 980-1078), wander 3.4%, level wander 2.9 dB; H2 1987 Hz
  -20 dB, H3 2915 -33 dB; lines at 1427/1553 Hz -17 dB; nothing under 600 Hz (-49 dB at 500).
- chatter: tone 926 Hz, H2 1841 -10 dB, sidebands +-40 Hz; amplitude beat 42.2 Hz (modulation index 0.62), wander 5.2%,
  level wander 4.9 dB. 42 Hz is a car tyre's first in-plane rotational mode (the tread ring turning against the rim:
  sqrt(4 kcy / mBelt) / 2 pi - the game's own tyre sheets give 35-41 Hz for its gravel tyres, 42-61 Hz for its tarmac tyres).
- skid_long_noise: tone 1502 Hz in noise (band 1.25-4 kHz), H2 3026 -6.7 dB, wander 5.1%, level wander 2.1 dB.
- skid_med_noise: band 1.5-1.7 kHz and 3.15 kHz, intermittent (modulation index 1.07), level wander 6.6 dB.
Game: one regime only: tone 1090-1220 Hz, H2 -15, H3 -31..-34, wander 3.6%, level wander 3.0-3.8 dB, the same at 8 and
25 m/s, sliding or locked or spinning (locked +12%).
Literature: squeal starts once the lateral slip velocity reaches 0.8-1.0 m/s (Sakai 1994); braking squeal rises about
180 Hz as the car slows from 100 km/h (from 670 Hz; Li, NOISE-CON 2019); cornering squeal lower than braking squeal.
A tread block's shear quarter-wave: f = sqrt(G / rho) / (4 (tread + base)) - 960 Hz for the game's soft tarmac tyre.

Surfaces:
- dirt: 50-125 Hz strongest (63.7 Hz engine line), -15 dB at 400 Hz, -18..-20 from 630 Hz to 3 kHz.
- gravel_fine: the same low end, a dip 160-800 Hz (-7..-14), a plateau 1.6-6.3 kHz (-6..-8), grainy above 4 kHz.
- sand: flat 100 Hz-6.3 kHz (within 4 dB), Gaussian.
- leaves (grass at high slip): 125 Hz-8 kHz, peak 1-1.25 kHz, -6..-8 dB from 2.5 to 8 kHz.
- concrete (kerb roughness): 25-250 Hz rumble, -13..-16 plateau to 2 kHz.
Game grass sliding outside: peak 630 Hz-1 kHz, -10 at 3.15 k, -17 at 6.3 k, -22 at 10 k (leaves: -6, -7, -9).
Game gravel: left as round 41 fitted it (see round 78's note).

Suspension: GreenNoise is synthetic (smooth hump at 500 Hz, -5 dB at 250 Hz and 1 kHz, -11 at 2 kHz). rattle_old: 16
knocks a second (gaps median 47 ms, CV 0.78), each strongest 100-315 Hz, -8 dB 400 Hz-1 kHz, -16 at 1.25-1.6 kHz,
-23 at 2.5 kHz, -40 at 8 kHz, 10 dB down in 5 ms, 20 in 18 ms. (Round 76's knocks, fitted to onboard footage, are
brighter; footage outranks.) Literature: dampers give airborne 'swish' (oil through the valves) and structure-borne
'chuckle' at 200-500 Hz; their non-linear forces 50-1000 Hz under road input (Van Haver 1995); radiated noise up to 1 kHz.

Brakes: 'brakes' is a real squeal: 1724 Hz steady to 0.52%, level wander 2.6 dB, with a period-doubled family: f/2
(864 Hz) -21 dB, 3f/2 -23, 2f -22, 3f -27 (6f etc. weaker); its loudness beats 2.16 times a second (41 dB peak in the
envelope's spectrum: once a wheel turn at about 15 km/h), modulation index 0.37. Game: 2323/3328 Hz squeals, 2f -26 dB,
steady 0.28%, beat once a turn, modulation index 0.21. 'Ferruccio_trans' is a gearbox's whine (1270 Hz mesh, 2nd -1 dB,
4th -4 dB, shaft sidebands +-55 Hz -7..-15 dB), high-passed at 1 kHz: not a brake.

Impacts (crash sequences, not single blows; median over each group):
- plastic: small t20 0.10-0.18 s, medium 0.16-0.38, large 0.67-1.31; centroid (first 0.1 s) 560-1150 Hz (median 790);
  above 4 kHz -12..-20 dB.
- metal: small t20 0.32 s (t40 0.63), large 0.93 (1.28); centroid 1310 Hz; above 4 kHz -11..-12 dB.
- carbon: small t20 0.53 (t40 1.29), large 1.73 (2.46); centroid 1660-1790 Hz; above 4 kHz -8.4..-8.6 dB; 5-13
  fragments a second in the tail.
Game crash (car on car): centroid 590-880 Hz, above 4 kHz -15..-17.5 dB, t20 0.10-0.65, t40 0.38-0.71 (round 78 fitted
it to recorded car-on-car contacts: centroid 256-329 Hz, 19 ms). Use the bank's materials as differences only:
carbon against metal +25-35% centroid, +3.4 dB above 4 kHz, about twice as long; plastic -35% centroid, -3..-5 dB above
4 kHz, half as long.
