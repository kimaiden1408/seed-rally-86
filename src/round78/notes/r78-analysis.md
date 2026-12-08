# Round 78 working notes: the miscellaneous recordings (two FMOD banks, 58 clips)

Measures: tools/ana78.py (summary78.jsonl in /home/claude/fmod78), zoom78.py sheets in /home/claude/fmod78/sheets.
burst = loudest 1% of 5 ms windows over the median (2-3 dB steady noise, 6+ clatter); on/s = onsets a second;
env = [peak of the envelope's spectrum Hz, its height dB].

## Families, what makes each, what was measured

- Kerb (A kerb; B "kerb p", kerb3_p6; kerb_rumble_digital is synthetic): a tyre rolling over ribs. Each rib a blow at
  f0 = v / pitch; harmonics shaped by the tyre's vertical mode (~75-82 Hz), its cavity (~210 Hz), the body (~430 Hz).
  kerb A f0 71.5 Hz, harmonics to 1 kHz (-20 dB), strongest 431 Hz; kerb p f0 36.8 (73 strongest); kerb3_p6 f0 100.6
  (203 strongest, 303 -10 dB); digital 56.7 Hz comb. Game kerbs: ribs 0.5 m apart (rwKerbY), depth 0.3 H, H 3-4 cm;
  kerb paint maps to tarmac (SURF_CODE paint 1): no kerb sound at all.
- Wheel guns (A s1-s3 screw, un1-un3 unscrew; B pitstop_wheel_gun_on/off): an air motor driving a rotary hammer onto an
  anvil. Free running (nut spinning): the motor's tone and the air exhaust (broadband, flat to 12.5 kHz). Under load:
  hammer blows. Envelope peaks (blow rate) 21.5-32 Hz (s2 21.5; s1 tail, un2, un3, on2 26.9; off1, off2 32.3); motor
  lines 88-124 Hz (off: 88, 91, 105, 124) and 155 Hz (on2); s1/s3 162 Hz with 206/284/628; un1 234 (447/474, 939).
  The gun's whole sound -10 dB span 100 Hz-12.5 kHz (the air). Real rally crews on a stage: an electric (battery) impact
  wrench, a spare battery and a manual brace (Skoda Motorsport). The game's stage repairs: silent but for one 'rip'.
- Wheel off / on (B pitstop_wheel_off2/3, on2/3): the wheel slid off its studs or centre lock and set down; on: slid
  on and seated. off3 0.2 s, 125 Hz-10 kHz peak 250; on2 0.53 s, 125-4000 peak 200, 9.5 on/s; on3 125-315.
- Crashes: car_hit(_2) (car on car) 0.35 s, 125/160-800/1000 Hz, peak 160-250; crash2/3 (track hit) 0.56-0.76 s,
  125-6300 Hz, peak 315/800; hit/hit2 63-315 (2000), peak 125, bursts 24 dB; crash_wall_p 100-400 peak 200;
  crash_wall_p2 25-2500 peak 125; crash_wall_2unp 160-2500 peak 200; crash_hit_nascar 100-3150 peak 630;
  impact_2 63-630 peak 100; crash_squeak_unp 160-400 peak 200, env 8.6 Hz (a squeak 1 s). Game: circuit walls (rw,
  pitw, slw boxes) all kind 'wall' = "a stone wall" (mortar and stones coming off for 0.3-0.9 s): wrong for concrete.
- Cones (cone1/2, cone_hit): 125-250/400 Hz, peak 160-200, 12-18 onsets/s. The game has no traffic cones.
- Stones (stone hits p short, 2unp, unp): 125-3150 Hz (unp 250-2000), peak 315-500, bursts 11-20 dB, 4-7 on/s.
- Dirt (dirt, dirt2, dirt3; 'dirtiness'): steady (burst 2.9-4.5), peak 630 Hz, 100 Hz-8 kHz / 2-2.5 kHz.
- Surfaces: gravel A flat 100 Hz-8 kHz peak 2.5 kHz burst 2.7; tyres_gravel 80-2000 peak 1 kHz burst 8.5, 6 on/s;
  sand A 63-8000 peak 3150 burst 2.5; sand2_p 50-12.5k peak 800 burst 12.9; grass A 25-4000 peak 25 env 36.6 Hz;
  grass_4_p 63-200 peak 80 env 9 Hz 18.6 on/s; grass_5_p 50-12.5k peak 500; extraturf 50-250 peak 63 (57 Hz rumble,
  env 113.8 Hz); old 25-1250 peak 200 env 17.6 Hz. The game: sand drives as gravel; no 'turf' surface.
- Tyre rolling flutter_1 ('decay'): 25-250 peak 100, env 9.8 Hz, 18.8 on/s, burst 10.
- Rattles (rattle_cockpit_p/p2, floorboard_indy): 50-250/500 peak 100-125, ~18 on/s, burst 15-16.
- Scrape (scrape3): 100-4000 peak 800, steady (burst 3.6).
- Ambience: ambient1 (77 s, 25-1250, peak 80); ambience_mix (48 s, 50-2000, peak 1 kHz); a distant aircraft passing
  over (19.5 s): rises from 1 s to 7 s, energy below 1 kHz: 100-400 Hz hump with ripples ~110 Hz apart (the ground's
  reflection: a path difference of 3.1 m, an ear 1.5 m up under it), then -25 dB an octave above 500 Hz (the air
  takes the top); 0.2-0.4 s broadband swells (the air's turbulence).
