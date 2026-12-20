    // The asymmetric flutes in the Carrack's H4 point outwards on both sides.
    caH4(x,y,w,h,lit){
      const X=t=>x+t*w,Y=t=>y+t*h;
      const fill=(a,b,c,d,k)=>{g.fillStyle=k;g.fillRect(X(a),Y(b),w*c,h*d)};
      g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
      fill(0,0,1,1,lin(x,y,x,Y(1),[
        [0,'#404348'],[.058,'#e2e7e9'],[.12,'#848987'],[.39,'#393c3f'],
        [.57,'#6d7476'],[.65,'#292b30'],[.89,'#cdd2d1'],[1,'#42494c']]));
      const cx=X(.516),cy=Y(.52);
      // Silver bowl. Alternating facets break the horizon reflection.
      for(let j=0;j<40;j++){
        const a=j*Math.PI/20, b=a+Math.PI/20+.004;
        const l=151+69*Math.sin(a+.12)+30*Math.sin(5*a)+23*Math.cos(17*a);
        g.fillStyle=rad(cx,cy,0,h*.62,[[0,'#25282d'],[.18,'#b5bcbf'],[.3,rgba(l*.61,l*.63,l*.66)],[.65,rgba(l,l+5,l+9)],[1,'#e0e3e3']]);
        g.beginPath();g.moveTo(cx,cy);
        for(const t of [a,b])g.lineTo(cx+.477*w*Math.cos(t),cy+.463*h*Math.sin(t));
        g.closePath();g.fill();
      }
      fill(.057,.56,.887,.027,rgba(34,41,53,.68));
      fill(.226,.46,.27,.12,rgba(45,54,63,.56));
      fill(.267,.584,.225,.19,rgba(227,237,238,.39));
      fill(.514,.57,.23,.099,rgba(72,75,79,.48));
      fill(.147,.665,.178,.074,rgba(239,246,255,.36));
      fill(.543,.06,.132,.37,rgba(240,249,255,.28));
      bulb(cx,cy,h*.105,lit,true);
      // The two prismatic bands have different pitch and split the
      // central reflector with a bright lower return.
      fill(.12,.828,.73,.041,rgba(239,246,255,.72));
      fill(.106,.166,.034,.511,rgba(243,247,255,.74));
      fill(.781,.149,.031,.384,rgba(226,236,247,.78));
      if(lit)ell(cx,cy,w*.62,h*.69,[[0,'#fff'],[.45,'#fff9df'],[1,'#e6b986']],[x,y,w,h]);
      for(const [a,b,c,d,n] of [[0,0,.235,1,9],[.235,0,.423,.56,17],[.658,0,.342,1,11],[.235,.56,.423,.44,25]]){
        g.save();g.beginPath();g.rect(X(a),Y(b),w*c,h*d);g.clip();
        flutes(X(a),Y(b),c*w,d*h,c*w/n,true,lit?.24:.88,false);
        g.restore();
      }
      prisms(X(.245),Y(.36),w*.33,h*.21,w*.021,h*.043,.25);
      fill(.035,.031,.93,.023,rgba(252,252,253,.76));
      fill(.04,.916,.9,.03,rgba(245,249,252,.74));
      fill(.066,.932,.85,.028,rgba(10,20,23,.8));
      g.restore();
    },
