// ---- round 91: the open aerial photographs - each country's mapping agency's, where they serve them openly - shared by
// the page (the land's pictures) and the worker (the roofs' colours). Each: its id, its darkening k for the land (see
// e91Image), the box it's looked for in, its finest zoom, its tiles' address ----
const E91SRC = [
  { id: 'ch', k: 0.51, box: [45.8, 5.95, 47.81, 10.5], max: 17, tpl: 'https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg' },
  { id: 'nl', k: 0.48, box: [50.75, 3.35, 53.56, 7.23], max: 17, tpl: 'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0/Actueel_orthoHR/EPSG:3857/{z}/{x}/{y}.jpeg' },
  { id: 'at', k: 0.48, box: [46.37, 9.53, 49.02, 17.16], max: 17, tpl: 'https://mapsneu.wien.gv.at/basemap/bmaporthofoto30cm/normal/google3857/{z}/{y}/{x}.jpeg' },
  { id: 'by', k: 0.49, box: [47.27, 8.97, 50.57, 13.84], max: 17, tpl: 'https://wmtsod1.bayernwolke.de/wmts/by_dop/smerc/{z}/{x}/{y}' },
  { id: 'jp', k: 0.4, box: [24.0, 122.9, 45.6, 146.0], max: 17, tpl: 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg' },
  { id: 'es', k: 0.42, box: [35.95, -9.4, 43.8, 4.35], max: 17, tpl: 'https://www.ign.es/wmts/pnoa-ma?service=WMTS&request=GetTile&version=1.0.0&layer=OI.OrthoimageCoverage&style=default&tilematrixset=GoogleMapsCompatible&tilematrix={z}&tilerow={y}&tilecol={x}&format=image/jpeg' },
  { id: 'fr', k: 0.375, box: [41.3, -5.2, 51.1, 9.6], max: 17, tpl: 'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=image/jpeg' },
  { id: 'us', k: 0.38, box: [24.5, -125.0, 49.4, -66.9], max: 16, tpl: 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}' }];
function e91LatLon(z, x, y) { const n = Math.pow(2, z); return [Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + 0.5) / n))) * 180 / Math.PI, (x + 0.5) / n * 360 - 180]; }
function e91Srcs(z, x, y) { const [lat, lon] = e91LatLon(z, x, y); return E91SRC.filter(s => { const b = s.box; return lat >= b[0] && lat <= b[2] && lon >= b[1] && lon <= b[3]; }); }
function e91Url(s, z, x, y) { return s.tpl.replace('{z}', z).replace('{x}', x).replace('{y}', y); }
// (a tile that is mostly the service's empty fill - plain white or black past its border - isn't a picture of the place)
function e91Blank(bm) { if (typeof OffscreenCanvas === 'undefined') return false;
  try { const c = new OffscreenCanvas(32, 32), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bm, 0, 0, 32, 32); const d = g.getImageData(0, 0, 32, 32).data; let w = 0, k = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i] >= 253 && d[i + 1] >= 253 && d[i + 2] >= 253) w++; else if (d[i] <= 2 && d[i + 1] <= 2 && d[i + 2] <= 2) k++; }
    return w > 60 || k > 60; } catch (e) { return false; } }
