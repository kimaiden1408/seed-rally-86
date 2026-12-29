# Caisson 6x6 · Round 330

[Compare 30 views](study.html) · [Drive offline](Seed-Rally-86-330-Fleet-Solo.html) · [Opened panels](open.jpg) · [Previous round](../round329)

![Caisson exterior, cockpit and mechanical details](details.jpg)

The long-wheelbase truck carries a 2,500-litre tank, a folding jib, stowage under the deck and two groups of removable service racks. The bonnet projects past the separate headlamp carriers. The canvas cab top rises behind a split windscreen. Caisson markings and the C6 cover plate are original.

The chassis carries an 11.149-litre turbo diesel six, an in-line pump and six pipes, a five-speed gearbox, transfer case and three driven axles. The earlier engine data were for a lighter vehicle. The parking valve and air gauge share the brake system. The dashboard now reads 0–3,000 rpm and 0–120 km/h. The seats, pedal pivots, linkages, wheel, stalks and door hardware follow the cab dimensions.

## References and uncertainty

- [K10 vehicle and elevated view](https://baarticleaf.tistory.com/entry/K10-%EC%A0%9C%EB%8F%85%EC%B0%A8-Decontamination-truck-Vehicle) · [2008 photographs](https://m.blog.naver.com/wkfyd0188/220163555309) · [Front, left and right views](https://m.blog.naver.com/wkfyd0188/150047653946) · [Equipment and rear](https://m.blog.naver.com/wkfyd0188/220162538427).
- [K711A1 family and long chassis](https://namu.wiki/w/K-711) · [Cab and column](https://m.bobaedream.co.kr/board/bbs_view/best/28203) · [Related K511 panel](https://bemil.chosun.com/nbrd/bbs/view.html?b_bbs_id=10159&pn=0&num=22695) · [6D22 engine views](https://www.mylittlesalesman.com/mitsubishi-6d22-engine-14672957). The 270 PS and 98 kgf·m ratings guide the torque curve. The family reference supports 11.00–20 tyres and an 85 km/h top speed.
- The exact K721 equipment-body drawing, fitted turbo plumbing, axle tracks, transmission ratios and laden axle weights remain unverified. The retained envelope is 8.32 × 2.50 m. Front axle to tandem centre is 4.83 m with a 1.22 m tandem spacing. Track, mass with equipment and water, cab fittings and component placement include estimates. The two rear pairs on each side share a bogie contact model. Wheel loss is still grouped by bogie side.
- [Landmark data](stations.csv) use manual picks and a [camera fit](cameras.json) anchored on the wheels. Coordinates run right, aft of the front axle, and up in mm. Divide by 1,000, append a 1, multiply by the matrix for that view and divide by depth. The average projected distance fell from 13.75 to 6.95 pixels at 21 marks in the 640 × 415 side photograph and from 12.57 to 9.72 pixels at nine marks in the 650 × 314 elevated illustration. These are fit residuals on the working references. Perspective, lens distortion, picked corners and the illustration limit accuracy.

## Verification

- A closed 1,536-triangle shell with glazing. Zero open edges, conflicting winding, non-manifold edges or detected shell intersections. All ten road tyres and the spare have closed carcasses. The inner steel dishes have separate face ranges.
- [3,672 wheel poses](wheeltravel.csv) include both tandem axles, ±0.35 rad beam tilt, −90 to +100 mm travel, four rotational phases and ±0.44 rad steering. Zero intersections with the sampled fixed surfaces. [17 suspension positions](axles.csv) and [252 bonnet and door positions](travel.csv) also cleared the checked surfaces.
- [Wipers](glazing.csv) · [Pane ownership](panes.csv) · [44 instrument and pedal cases](instruments.csv) · [78 release, articulation and impact cases](impact.csv). The 26 fittings include individual wings, mirrors, steps, locker panels, rack units, air cleaner and exhaust. Replay and independent releases were checked separately from wall impacts. Browser checks run in the Solo page with the scene initialised and the frame loop paused.
- The four road mesh variants use four draws and 4,159–5,325 triangles depending on viewing sector. Cockpit, damage, workshop, effects and surroundings have additional costs. The comparison gallery passed all 30 pairs at 360 and 1,120 px. The Solo build reached countdown with zero script errors. The project build and 535 tests passed.
