# Round 82 analysis: the real roads' plants and signs from the map

Request: "Every vegetation and road signs, etc on Real roads should be modeled and placed at what they're in real life
detailed and accurately." Mid-round: "Not only default maps but every vegetation, road signs, etc at places on the world
made by map editor should be implemented accurately ... Aren't there vegetation, road signs, etc data on OSM?"

## The first approach, dropped
Trees per crown from Meta's CHMv2 1.2 m canopy height (dataforgood-fb-data S3), leaf cycle from Sentinel-2 leaf-on/off
NDVI (validated against the map's mapped leaf types at Turini: broadleaved woods 71% deciduous, needleleaved 86% evergreen),
French species from IGN BD Foret V2. It placed the trees well against aerial imagery (checked at Turini), but:
- it ran offline here (Python, rasterio), so only the 42 bundled packs could get it;
- the canopy bucket sends no CORS headers (preflight 403), so the game's map editor can never read it in a browser;
- the user asked for the editor's courses to be as accurate, from the map's own data.
Nothing of it is shipped (tools kept in tools/chm82.py, trees82.py, leaf82.py, veg82.py, fr82.py, align82.py only as a record).

## What the map has (42 bundled packs, enriched through the game's own code)
See the doc's table. In short: woods are areas (often with leaf_type / leaf_cycle), single trees are rare outside
towns and circuits' parks, mapped signs are few (0-45 a course), but road tags (maxspeed per way, its source/type,
overtaking, height/weight/width limits, hazards, one-way) are common and say where signs stand.

## What the builder keeps now (rw82Extras; the editor's rwBuildPack and harness/enrich82.js alike)
vg (tagged vegetation areas), tr (trees with species/height/crown/girth/leaf tags), trw (rows of trees), sg (level crossings,
traffic calming, hazards, milestones, guideposts, passes, places, signs hung on ways), nt (each road's sign-relevant tags by
id). The builder's box query gains way[traffic_sign], level crossings, traffic calming, hazards, shrubs, places, passes.

## Planting (real courses only; the game's own stages hash the same)
- Woods: round 46's planting stopped some 32 m from the road (fieldAt finds no nearest road point past its 32 m search and
  clearOf refused such points), leaving a bare ring to the far woods at 115 m. On a real course trees now stand out past it
  (clearOf's far flag), thinned by distance and graphics setting (rw82Thin), the far woods taking over from 85 m.
- Each woods tree of the kind the map's wood says (rw82Kind: genus/species, else leaf type x cycle among the country's own
  trees, else the country's mix); far stands evergreen or deciduous likewise.
- The map's trees at their places (set back to the verge if over the road's edge), height, crown and girth as tagged; rows
  along their lines; orchards in rows of the tagged fruit along the plot's longest side; vineyards in vine rows.

## Signs (rw82Signs, replacing round 59's three catalogues)
- Every mapped sign: point signs (round 59's), signs hung on ways; codes read in 20+ national numberings and OSM's words.
- Implied at exact points from road tags: speed limit changes per direction (a town's boards where the change is a town's
  rule - tagged urban, or to/from the country's town limit at the edge of the houses - with the limit sign after the town's
  end where it is not the country's own), zone signs, no overtaking and its end, height/weight/width limits and hazards where
  they begin, level crossings (crosses at the rails, the warning ahead), no entry at one-way roads that may not be entered
  from the course, mountain passes with name and height, milestones, guideposts. None on circuits' tracks.
- Faces per country (RW82_CC): warning style (white/yellow triangles, yellow diamonds), speed (disc, JP blue figures, US/CA
  boards), stop/give-way words, town boards' colours, chevrons, milestones.
