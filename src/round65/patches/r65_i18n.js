// (round 65: an air-cooled engine's holed oil cooler)
{ const K = ["Oil cooler holed: watch the temperature"];
  const L = {"ko": ["오일 쿨러에 구멍: 온도를 지켜보세요"], "ja": ["オイルクーラーに穴：油温に注意"], "zh": ["机油冷却器破洞：注意油温"], "es": ["Radiador de aceite agujereado: vigila la temperatura"], "fr": ["Radiateur d'huile percé : surveillez la température"], "de": ["Ölkühler leck: Temperatur im Auge behalten"]};
  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K); for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }
