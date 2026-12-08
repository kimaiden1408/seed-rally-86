# Round 81 working notes: the space round the car

Tools: tools/ir81.py (per octave: EDT, T20, T30, the tail's own decay over its last 40 dB, C50/C80, the 50-300 ms late
field against the direct, echo density, flutter), parts81.py (early cloud 3-50 ms and late field 50 ms on, against the
direct's first 3 ms), env81.py (energy per ms over time windows), early81.py (distinct arrivals), cal81.py (the game's
places rendered offline: decay times, cloud and late levels, the steady gain of a pink sound in dB and dBA).
References in /home/claude/ir81: mit/ (Traer & McDermott 2016, 271 IRs at 1.5 m), et/ (EchoThief), oa/ (OpenAIR: Koli
summer and winter, Innocent Railway Tunnel, Trollers Gill), car/ (IR64-CAR, Peugeot 208, speaker 1.5 m outside, 8
directions, the 64 capsules averaged).

## The references (1 kHz octave unless marked)

Forest:
- Koli summer (9-11 m): T30 1k 1.45 / 1.09 / 1.04 / 1.21; 2k 0.58-0.86; 4k 0.49-0.66; 8k 0.32-0.47. Cloud -9.0..-14.5,
  late -13.8..-20.3 (1k); broadband cloud -8.5..-11.0, late -15.6..-22.8. The decay slows with time (energy per ms at
  site 2: 50-100 ms -27.5 dB, 100-200 -32.3, 200-400 -40.7, 400-800 -52.7, 800-1600 -68.2: T60 0.94 -> 2.3 s): the slow
  tail. Shelley et al. (DAFx 2013): 1.3-1.7 s at 1 kHz, the energy round 1 kHz where the trunks (10-60 cm) match the
  wavelength.
- Koli snow: T30 1k 0.98-1.13, 2k 0.65-0.80, 4k 0.39-0.55, 8k 0.28-0.37; cloud -6.8..-13.9, late -16.3..-20.9.
- MIT deciduous forests (1.5 m): T30 0.1-0.2 s (short files), cloud -9.8..-13.0 broadband (with the ground's
  reflection at 5 ms), late -30..-41 (-> about -18 at 10 m: as Koli).

Tunnels and underpasses:
- Innocent Railway Tunnel middle (10 m): T30 250 2.43, 500 1.97, 1k 1.88, 2k 1.46, 4k 1.03, 8k 0.71; cloud +2.5, late
  +1.4; mouths (5 m in): T30 0.4-1.0, late -17..-20.
- Portage Creek tunnel (rock road tunnel): T30 1k 3.16, late +21.3. Concrete tunnels: T30 1k 1.43-1.88.
- Freeway underpasses: T30 1k 1.24-2.14; echoes at 28, 57, 114 ms (I-5) and 44, 81, 119 ms (Valencia).
- Li et al. 2024 (Coatings 14(9) 1213): cabin noise +3.4..+6.6 dBA in highway tunnels against the open road, same
  pavement; the tyre's own noise (OBSI) within 1 dBA. Roadside noise in tunnels more than 10 dBA over open areas (traffic;
  TU Wien 2025).

Gorge and cliffs: Trollers Gill (5.5 m) T30 1k 0.47-1.05, late -11.6..-28.8; slot canyons 0.2-0.45 s; Stanley Park
cliffs 0.25 s with a 152 ms echo at -38 dB.

Streets and fields (MIT, 1.5 m): streets T30 0.1-0.6 s, late -4.5 (dense) .. -34; fields T30 < 0.1 s, late -49..-61,
their 3-50 ms energy (-12..-16) the ground's reflection.

Cabins: MIT cars T30 1k 0.05, 2k-4k 0.05; the late field (from 10 ms) about -15 dB against the direct (one car). IR64-CAR
(outside -> inside): T30 1k 0.20, 2k 0.07-0.10, 125-250 Hz 0.4-0.6 (the panels ringing).

## The model

- The late field's 50-300 ms level at 1 kHz for a unit input, by decay time: 0.25 s -22.3, 0.5 -15.7, 1 -11.0, 2 -7.8,
  3 -6.6, 5 -5.5 dB (SP81.K). (A first table read the 500 Hz column by mistake: 8 dB too low; corrected.)
- The top's decay: each line's own one-pole designed at 3 kHz; measured 4k/1k 0.5, 8k/1k 0.34 with the ratio 0.45.
- Reflection glide: aimed at where the path will be by the next settings (the rate of the last two kept), so a steady
  approach is a steady pitch (1175.0 Hz for 1174.9 expected; before, glides and holds gave 1190).
- The cabin network was first left unnormalised (input to all six lines, outputs summed): live it came out louder than its
  input; normalised (1/sqrt 6, the sign patterns) it is -21 dB (trim) / -19 dB (stripped) on white noise at the first
  gains, then set to 0.5 with the low decay 1.6 x the middle: +0.5 dBA on the open road.
- Tunnel: decay 2.0 s (box) / 1.8 (vault) at full depth, top ratio 0.36, level +9 / +7 dB at 10 m, tail 0.15 x 1.4.

## Footage watched (Dailymotion; contact sheets in /home/claude/vid81)

x4hetq2 (Abarth 500 onboard, Italian motorway tunnels, pops), x6jhslu (A45 onboard, London tunnels), x6jhsaz (Gallardo
onboard, Dubai tunnels), x6jhpjk (Noble M600, Monaco tunnel and streets, outside), x6jhodr (Ferrari 458, a long tunnel),
xllbx (F1 onboard, Monaco 2005), x95mm04 (WRC Rally Finland 2021, spectators), x6a4r0b (Audi S1, 1000 Lakes). The tunnel
stretches were found by the frames' sodium light (tools/scene81.py); the pops' decays (pops81.py) and the offsets
(offs81.py) gave no usable difference between tunnel and road: music beds, compression and phone level control, and the
cars never quiet long enough. Not used for any number.
