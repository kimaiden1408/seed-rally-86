"""Run beside the Build 169 Solo page, audit169.js and the two CSV baselines.
Install Playwright and Chromium first. CHROME may point to a local Chromium.
"""
import csv, os, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).parent.resolve()
html=(root/'Seed-Rally-86-169-Mechanics-Solo.html').read_text()
with tempfile.TemporaryDirectory() as temp,sync_playwright() as pw:
    p=Path(temp)/'test.html'
    p.write_text(html.replace('\ninit();\n</script>','\n</script>'))
    browser=pw.chromium.launch(headless=True,executable_path=os.getenv('CHROME'),args=['--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page=browser.new_page(locale='en-US')
    page.route('https://**/*',lambda r:r.abort())
    page.goto(p.as_uri(),timeout=75000)
    page.evaluate("CarLights.init();true")
    audit=(root/'audit169.js').read_text()
    expected=list(csv.reader((root/'audit169.csv').open()))[1:]
    assert len(expected)==108
    for j,row in enumerate(expected):
        out=page.evaluate(audit,[j%54,row[2]])
        assert not out[-1] and [str(x).lower() for x in out]==[x.lower() for x in row],(out,row)
        if j%9==8: print('Mechanical checks',j+1,flush=True)
    closed=list(csv.DictReader((root/'baseline169.csv').open()))
    assert len(closed)==216
    for j,row in enumerate(closed):
        res=page.evaluate("""([i,level,night])=>{
           Gfx.level=level;const s=CARS[i],r=factoryFor(s.id).debugInspectCar(s.id,{quiet:true,night});
           return [s.id,r.sourceTriangles,r.detailRender.triangles,r.triangles,r.drawCalls,r.shell.boundaryEdges,r.issues.join(' / ')]
        }""",[j%54,row['quality'],row['kit']=='Night'])
        assert [str(x) for x in res]==[row[k] for k in ('id','source_triangles','detail_triangles_with_crew','road_peak','calls_peak','shell_edges','issues')],(res,row)
        if j%54==53: print('Closed checks',j+1,flush=True)
    browser.close()
