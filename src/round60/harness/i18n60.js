// Round 60: the new texts in each of the game's languages, as the page puts them (I18N.text for what the page shows
// as English and translates, I18N.say for the room's list). node harness/i18n60.js PAGE.html
const L = require('./lib46');
(async () => {
  const H = await L.open(process.argv[2] || 'work/site60/index.html', { net: false, w: 800, h: 600 }), page = H.page;
  await page.waitForFunction(() => typeof I18N === 'object' && typeof MP60 === 'object', { timeout: 180000 });
  const r = await page.evaluate(() => { const out = {}, T = ['Ready once the course is in', 'Ready ✓ once the course is in (tap to undo)', 'Sitting this one out (tap to race)', 'Start when everyone has the course', 'Starting when everyone has the course (tap to start now)', '1 of 2 ready. A driver not ready waits for the next race. 1 still getting the course. Starting as soon as everyone has the course.', 'The host starts the race as soon as everyone has the course.'];
    for (const l of ['ko', 'ja', 'zh', 'es', 'fr', 'de']) { I18N.set(l, true); out[l] = T.map(t => I18N.text(t)).concat([I18N.say('race|getting the course {0}%', 45) + ' · ' + I18N.say('race|ready once it is in'), I18N.say('Getting the course… {0}%', 45), I18N.say('Laying the course out…')]); }
    I18N.set('en', true); out.miss = I18N.miss; return out; });
  for (const l in r) console.log(l, JSON.stringify(r[l], null, 0)); await H.close();
})();
