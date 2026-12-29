({id,extra})=>{
 const S=carById(id),files={},checks=[];
 stand169(S);
 const dialog=document.querySelector('#stand169'),q=s=>dialog.firstElementChild.shadowRoot.querySelector(s);
 try{
   const c=q('canvas');
   for(const t of dialog.firstElementChild.shadowRoot.querySelectorAll('nav button')){
     if(t.hidden)continue;
     t.click();
     for(const a of ['now','old']){
       q('#'+a).click();
       const name=t.dataset.k+'_'+a;
       checks.push([name,c.width,c.height,t.getAttribute('aria-pressed'),q('#'+a).getAttribute('aria-pressed')]);
       if(a==='now'||['engine','front','underbody','full'].includes(t.dataset.k))files['_'+name+'.png']=c.toDataURL().split(',')[1];
     }
   }
   q('#now').click();q('#prev').click();q('#next').click();
   for(const [s,v] of [['#travel',33],['#steer',-26]]){q(s).value=v;q(s).oninput()}
   q('[data-k=front]').click();files['_steer.png']=c.toDataURL().split(',')[1];
   return {files,checks,log:checks.length+' '+q('#spec').textContent+' '+q('#mode').textContent};
 }finally{dialog.close()}
}
