const out = { have: ['ko','ja','zh','es','fr','de'].filter(l => I18N.have(l)).join(','), build: SR86_BUILD, mpv: MP_V, art: !!window.SR86_ARTIFACT };
for (const l of ['ko', 'ja', 'de']) { I18N.set(l, true); out[l] = [I18N.text('Road surface about 31 °C.'), I18N.text('Reading the road from the survey… 42%'), I18N.text('Single stage'), I18N.text('Front wing torn off')]; }
I18N.set('en', true); return out;
