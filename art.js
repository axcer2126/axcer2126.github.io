/* Small, self-contained SVG illustrations for the portfolio. */
const Art = (() => {
  const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const grad=(id,colors,x=1,y=1)=>'<linearGradient id="'+id+'" x2="'+x+'" y2="'+y+'">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  const box=(x,y,w,h,c,r=0,ext='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" '+ext+'/>';
  const dot=(x,y,r,c,extr='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+extr+'/>';
  const path=(d,c,attr='')=>'<path d="'+d+'" fill="'+c+'" '+attr+'/>';
  const line=(d,c,w=1,attr='')=>path(d,'none','stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+attr);
  const g=(transform,inner,more='')=>'<g transform="'+transform+'" '+more+'>'+inner+'</g>';
  function svg(content,view,id){
    const defs=grad('top',['#9ee1ff','#498dff','#2061ff','#143ec9'])+
      grad('sapphire',['#5ca2ff','#1d69fe','#1146ec','#042697'],.94,.6)+
      grad('lid',['#90c0ff','#2463ff','#123fcb','#4c9aff'],.3,.98)+
      grad('silver',['#effaff','#b1ccff','#6289e8','#d7ecff'],.84,.6)+
      grad('pearl',['#ffffff','#f3faff','#d9e7ff'],.25,1)+
      grad('metal',['#fbfdff','#c3d9ff','#f6faff','#93b7ff'],0,1)+
      grad('front',['#284d91','#102a62','#0a1b45','#0c2364'],.8,.35)+
      grad('side',['#153275','#2052bc','#3984ff','#154ebc'],1,.3)+
      grad('flank',['#a2baff','#f7fdff','#889fed'],.7,.2)+
      grad('edge',['#37c4ff','#adcfff','#eafaff','#72d7ff'],1,.1)+
      grad('panel',['#0b1870','#1340ce','#227eff'],.7,.8)+
      grad('night',['#091c52','#123992','#0750f2'],1,.5)+
      grad('cool',['#e6efff','#c2d7ff','#9abdfd'],.8,.9)+
      grad('mist',['#ebf9fd','#bbebf3','#7cccdc'],.9,.7)+
      '<filter id="blur" x="-70%" y="-90%" width="240%" height="280%"><feGaussianBlur stdDeviation="15"/></filter>'+
      '<filter id="glow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="3"/></filter>'+
      '<pattern id="lattice" width="68" height="34" patternUnits="userSpaceOnUse">'+line('M0 17L34 0L68 17L34 34Z','#7aabed',.65,'opacity=".38"')+'</pattern>'+
      '<pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse">'+dot(2,2,.95,'#fff','opacity=".46"')+'</pattern>';
    return '<svg viewBox="'+view+'" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">'+('<defs>'+defs+'</defs>'+content).replaceAll('id="','id="'+id+'-').replaceAll('url(#','url(#'+id+'-')+'</svg>';
  }
  function layer(i){
    const y=i*76;
    const upper=i==0;
    const top='M0 0 Q0 -3 5 -5 L164 -84 Q170 -87 176 -84 L394 25 Q401 29 394 33 L233 114 Q227 117 220 114 L5 6 Q0 4 0 0Z';
    const front='M0 0 L226 113V165 Q222 165 218 163L5 56Q0 53 0 47Z';
    const side='M226 113 L398 27V76Q398 82 392 85L233 164Q229 166 226 165Z';
    const leds=rep(3,j=>dot(192+j*8,23,2.15,j==2?'#5c94ff':'#42f7d2','class="led" style="animation-delay:-'+(j*.72+i*.33)+'s"')+dot(192+j*8,23,3.8,'#47f8ec','filter="url(#glow)" opacity=".66"'));
    const drives=rep(5,j=>g('translate('+(10+j*20.5)+' 11)',box(0,0,18,29,'#050e2a',2.4,'stroke="#5278bc" stroke-width=".7"')+box(2,2,13.5,24,'url(#front)',1.2)+box(3.3,3,1.5,20,'#355894')+box(7,6,5,12,'#061533',1)+box(7,21,6,1.9,j%3==1?'#55aaff':'#43f5d5',.6)));
    const face=g('matrix(1 .5 0 1 0 0)',box(3.7,3.6,219,44,'url(#front)',3.7,'stroke="#709af3" stroke-width=".9"')+drives+
      box(120,12,54,22,'#060e2d',2.2,'stroke="#345aa7" stroke-width=".8"')+rep(13,j=>box(123+j*3.8,14,1.4,18,'#203a76',.6))+
      leds+box(189,32,21,1.8,'#436bac',.9)+line('M7 46H216','#22469b',.9)+line('M6 50H219','#f4fbff',1.6,'opacity=".83"'));
    const sidepanel=g('matrix(1 -.5 0 1 226 113)',box(3,4,166,43,'url(#side)',2.6)+
       box(9,11,128,26,'#0c2f77',2.8)+rep(32,j=>box(11+j*3.92,10.6,1.7,27,'#4e91db',.6))+box(141,12,22,4,'#0a2e7a',.7)+box(141,20,22,4,'#0a2e7a',.7)+box(141,28,22,4,'#0a2e7a',.7)+line('M4 48H166','#78b3f7',1.1));
    const slab=path(front,'url(#metal)')+path(side,'url(#silver)')+face+sidepanel+
      path(top,upper?'url(#top)':'url(#side)','stroke="#bbdfff" stroke-width="1.7"')+
      path('M2 1L225 113L397 27V34L227 121L2 8Z',upper?'#1760e0':'#2a79fc')+line('M3 4L225 116L395 31','#81dbff',1.6);
    const plate=g('matrix(1 .5 -1 .5 170 -84)',
      box(0,0,228,170,'url(#lid)',6,'stroke="#effaff" stroke-width="2"')+
      box(4,4,220,162,'url(#sapphire)',5,'stroke="#9bdbff" stroke-width="1.2"')+
      box(10,10,208,150,'none',3,'stroke="#a9dbff" stroke-width=".65" opacity=".52"')+
      path('M10 14H142L80 159H14Q10 159 10 156Z','#b3e8ff','opacity=".11"')+
      rep(4,j=>dot(j%2?210:18,j>1?152:18,2.1,'#b6ddff')+dot(j%2?210:18,j>1?152:18,1.25,'#4270cb'))+
      rep(12,j=>box(28+j*3.6,135,1.5,15,'#02388d',.7)+box(156+j*3.6,20,1.5,15,'#02388d',.7))+
      rep(12,j=>box(156+j*3.6,135,1.45,15,'#043a9e',.7)+box(28+j*3.6,20,1.5,15,'#0948b8',.7)));
    const brand=g('translate(202 11)',rep(3,j=>path('M-43 0L0 -21.5L43 0L0 21.5Z', ['#70b7ff','#afdfff','#ffffff'][j],'transform="translate(0 '+(14-j*14)+')" stroke="#1e60e3" stroke-width="2.6"')));
    return g('translate(160 '+(155+y)+')',slab+(upper?g('translate(0 -3)',plate+brand):''),'class="rack rack'+i+'"');
  }
  function hero(){
    let d=box(-80,-24,880,670,'url(#lattice)',0,'opacity=".56"');
    const wires=[
      'M311 385L174 317L95 356L-23 297',
      'M351 400L183 484L65 425L-55 485',
      'M320 407L181 477L181 518L56 580',
      'M324 325L100 213L100 166',
      'M376 389L586 284L680 331L802 270',
      'M458 349L595 417L741 344',
      'M452 377L590 446L703 390L809 443',
      'M448 389L550 440L550 493L625 530',
      'M403 274L639 156L639 109L774 42',
      'M342 377L79 245L-70 319',
      'M374 225L191 134L191 98L80 42',
      'M494 262L620 199L702 240L792 195',
      'M386 405L386 524L300 567',
      'M373 431L490 490L490 530L585 578'
    ];
    wires.forEach((p,i)=>{
      d+=line(p,i%3?'#5b97fe':'#316aff',i%2==0?1.5:1,'opacity="'+(i<9?.73:.4)+'"');
      if(i%2==0||i==3||i==5)d+='<g class="packets"><animateMotion path="'+p+'" dur="'+(3+i%5*.65)+'s" repeatCount="indefinite" begin="-'+i*.7+'s"/>'+dot(0,0,6,'#507eff','filter="url(#glow)"')+dot(0,0,3.2,'#205efa','stroke="#d8fcff" stroke-width="1.5"')+'</g>';
    });
    [[95,356],[174,317],[181,518],[65,425],[490,530],[550,493],[300,567],[586,284],[680,331],[620,199],[191,98],[79,245],[625,530],[386,524],[100,213],[590,446],[639,109]].forEach(([x,y],i)=>{
      d+=g('translate('+x+' '+y+')',dot(0,0,4.2,'#f4fbff','stroke="#4786f6" stroke-width="1.15"')+dot(0,0,2.2,i%3?'#3465f6':'#00b5cf'));
    });
    const s='M129 365L332 264L594 395L390 497Z';
    d+=g('translate(0 18)',path(s,'#2f61ce','opacity=".27" filter="url(#blur)"'));
    d+=path('M132 365V376L390 505L592 404V394L390 493Z','url(#silver)')+path(s,'#d3eaff','stroke="#eefaff" stroke-width="2"');
    d+=path('M139 365L332 269L583 395L390 491Z','url(#cool)','stroke="#91b7ff" stroke-width="1.1"');
    d+=path('M158 370L334 282L562 396L387 484Z','#0c3785','filter="url(#blur)" opacity=".65"');
    d+='<g class="machine">'+layer(2)+layer(1)+layer(0)+'</g>';
    return svg(d,'0 0 720 580','hero');
  }
  function illustration(id,serial=''){
    const bg=({infra:'night',iq:'cool',device:'mist',net:'cool',ops:'mist',tools:'night'})[id];
    let d=box(0,0,440,232,'url(#'+bg+')')+box(0,0,440,232,'url(#'+(bg==='night'?'dots':'lattice')+')',0,'opacity="'+(bg==='night'?'.30':'.66')+'"');
    const shade='<ellipse cx="224" cy="192" rx="122" ry="20" fill="#052663" filter="url(#blur)" opacity=".24"/>';
    const spark='M0 -52C8 -12 13 -7 48 0C13 7 8 12 0 52C-8 12 -13 7 -48 0C-13 -7 -8 -12 0 -52Z';
    const chip=(x,y,scale,color='url(#sapphire)')=>g('translate('+x+' '+y+') scale('+scale+')',box(-40,-19,80,46,'#0b328e',5)+box(-40,-24,80,46,color,5,'stroke="#ceefff" stroke-width="1.2"')+rep(6,i=>box(-27+i*9.5,2,5.3,8,'#69dcff',1))+line('M-28 -9H14','#c9e8ff',2));
    if(id==='infra'){
      const ball=dot(0,0,129,'url(#panel)','stroke="#88c5ff" stroke-width="1.4"')+rep(8,i=>'<ellipse rx="'+(8+i*15.9)+'" ry="129" fill="none" stroke="#aeebff" opacity=".46" stroke-width=".8"/>')+
        rep(15,i=>{const y=-119+i*17;let l=Math.sqrt(129**2-y*y);return line('M-'+l+' '+y+'Q0 '+(y+28*l/129)+' '+l+' '+y,'#a2d7ff',.95,'opacity=".46"')})+
        rep(4200,i=>{let x=-153+(i%70)*4.4,y=-120+Math.floor(i/70)*4.4;let n=(cx,cy,w,h)=>((x-cx)/w)**2+((y-cy)/h)**2<1+.14*Math.sin(x*2+y/6);if(x*x+y*y<125**2&&(n(-91,-44,36,33)||n(-82,-16,22,25)||n(-54,29,23,39)||n(-60,57,14,37)||n(-21,-90,21,16)||n(38,1,30,40)||n(34,-39,31,26)||n(82,-49,43,38)||n(90,-15,16,25)||n(115,36,23,12)))return dot(x,y,1.28,'#a7deff','opacity=".85"');return ''});
      d+=g('translate(221 155) rotate(-15)',ball);
      [['M130 125 Q182 -16 323 113',130,125],['M130 125 Q215 38 257 158',257,158],['M257 158 Q298 45 323 113',323,113]].forEach(([p,x,y])=>{d+=line(p,'#afeaff',1.65)+dot(x,y,15,'#80f8ff','filter="url(#glow)" opacity=".6"')+dot(x,y,8,'#fff','stroke="#55efff" stroke-width="2.7"')+dot(x,y,4,'#2360ff')});
      d+=line('M18 195Q144 117 333 120T393 180','#9adaff',1.35,'opacity=".68"')+dot(64,171,3,'#dfffff');
    }
    if(id==='iq'){
      const sheet=box(0,4,185,154,'#789dea',14)+box(0,0,185,154,'url(#pearl)',14,'stroke="white" stroke-width="2"')+
        box(19,19,32,32,'url(#sapphire)',7)+line('M28 35L34 41L43 29','white',3)+box(62,23,79,8,'#4a77ee',3)+box(62,38,47,5,'#9ab8ff',2)+
        rep(4,j=>box(20,70+j*18,[133,88,144,66][j],6,'#9bb9f7',3));
      d+=shade+g('translate(83 62) rotate(-13)',box(0,7,174,143,'#183da2',15)+box(0,0,174,145,'url(#top)',15))+
        g('translate(140 33) rotate(6)',sheet)+g('translate(300 139)',path(spark,'#023aad','transform="translate(3 6)"')+path(spark,'url(#sapphire)','stroke="#f1fbff" stroke-width="2"')+g('translate(35 -46) scale(.38)',path(spark,'white'))+g('translate(-34 35) scale(.28)',path(spark,'#80a4ff')));
    }
    if(id==='device'){
      d+=shade;
      const screen=box(-5,-5,201,125,'url(#silver)',8)+box(0,0,198,123,'#172f62',8)+box(7,7,184,109,'url(#sapphire)',4)+
        path('M7 7H191L7 116Z','#67dff8','opacity=".54"')+path('M191 7V116H58Z','#5d98ff','opacity=".62"')+
        box(58,47,78,37,'none',6,'stroke="white" stroke-width="3"')+box(140,57,4,15,'white',1)+rep(3,i=>box(64+18*i,53,15,25,'#85ffe6',2));
      d+=g('matrix(1 -.27 .16 .97 92 68)',screen)+path('M110 187L309 133L380 163L380 170L182 225L110 194Z','url(#side)')+
        g('matrix(1 -.27 .72 .32 110 187)',box(0,0,199,98,'url(#metal)',6)+rep(14*5,i=>box(9+i%14*13,7+Math.floor(i/14)*11,11,9,'#335584',1.5))+box(67,65,65,27,'#e4eeff',3,'stroke="#7d9fcd"'));
      d+=g('translate(325 78)',dot(0,5,35,'#0377ad')+dot(0,0,35,'#00b9b0','stroke="#efffff" stroke-width="2"')+path('M3 -24L-16 4H-2L-4 23L16 -5H3Z','white'));
    }
    if(id==='net'){
      d+=shade;
      for(let y of [87,118,149]){
        d+=line('M0 '+y+'H110L152 '+(y-21)+'H290L357 '+(y+12)+'H445','#548dff',2)+dot(78,y,5,'#2660f3','stroke="white" stroke-width="2"')+dot(376,y+12,5,'#2660f3','stroke="white" stroke-width="2"');
      }
      d+=g('translate(217 104) scale(.6) translate(-360 -168)',layer(0));
    }
    if(id==='ops'){
      d+=shade+g('translate(210 118) rotate(-8)',box(-120,-73,240,158,'#4d8cc7',13)+box(-120,-78,240,158,'url(#pearl)',13,'stroke="white" stroke-width="2"')+
       rep(3,i=>dot(-100+12*i,-61,3.4,['#a6c2ef','#739ffc','#336cf3'][i]))+
       box(-105,-43,210,107,'url(#night)',7)+rep(8,i=>line('M'+(-86+i*24)+' -43v106','#5090ee',.6))+
       line('M-104 16H-65L-54 3L-39 26L-21 -16L-3 39L11 6L20 16H90','#66f9df',3))+
       g('translate(325 156)',dot(0,4,37,'#16677b')+dot(0,0,37,'#009c9c','stroke="#d0ffff" stroke-width="3"')+line('M-16 0L-5 11L16 -11','white',6));
    }
    if(id==='tools'){
      d+=line('M30 120H410M220 14V218','#66d8ff',1.6,'stroke-dasharray="4 6"');
      for(let n=0;n<3;n++){
        let x=96+124*n;d+=g('translate('+x+' 114) rotate(-12)',box(-47,-41,94,104,'url(#silver)',17)+box(-47,-48,94,101,'url(#pearl)',17)+
        (n===0?line('M-25 -20H24M-25 -3H9M-25 14H19','#1a5afb',6):n===1?path(spark,'url(#sapphire)','transform="scale(.68)"'):line('M-24 0L-7 17L22 -15','#0953ec',8)));
      }
    }
    return svg(d,'0 0 440 232',id+serial);
  }
  return {hero,illustration};
})();

// Public-domain Natural Earth 1:50m land polygons, sampled into runs by latitude.
// https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/
function createAtlas(root,openCase){
 const strips=[[3,0,3],[9,0,9],[16,0,16],[22,0,22],[28,0,28],[34,1,34],[41,1,2,3,40],[47,3,15,18,45],[53,4,17,21,51],[59,5,17,19,20,21,22,26,56],[66,3,4,5,18,20,21,24,26,27,63],[72,4,20,26,27,29,69],[78,8,23,33,75],[84,8,27,36,80],[90,11,18,20,30,41,86],[96,15,16,21,27,28,32,42,43,44,92],[102,32,34,48,70,71,100],[108,31,36,50,74,75,105],[114,35,38,59,65,67,79,80,110],[120,36,39,71,72,73,83,85,113],[126,40,41,78,88,91,116,117,118],[132,41,42,84,88,97,119],[137,44,45,88,91,107,110,111,113,118,121],[143,46,47,111,113],[149,50,51],[154,52,53],[160],[166,57,58],[171],[177],[182],[187],[192],[198,62,63],[203,62,64],[208,61,64],[213,63,66,71,73],[218,64,67,209,210],[222,65,70],[227,67,71],[232,68,74],[236,68,74,228,229],[241,71,76,233,235],[245,73,78,237,239],[250,75,80,227,228,243,245],[254,76,81,229,231,248,250],[258,77,83,233,236,253,254],[262,77,86,259,260],[266,79,87,262,264],[270,80,92,241,243,244,246,266,269],[274,82,94,244,252],[278,83,95,247,255,273,274],[282,85,96,233,234,250,260,277,278],[285,86,100,157,160,161,162,234,237,250,262],[289,88,103,159,167,238,245,253,267],[292,88,104,161,170,240,250,253,270],[295,89,107,162,173,242,273],[298,90,108,163,175,244,276],[302,92,110,165,178,248,280],[304,92,111,165,180,248,282],[307,94,112,167,182,251,285],[310,94,113,168,183,253,287],[313,96,116,170,187,195,198,256,289],[315,96,118,170,188,196,199,257,290],[318,97,122,172,191,198,202,260,292],[320,98,124,172,191,199,203,263,293,307,308],[322,99,125,173,193,201,205,267,295,308,309],[325,99,127,174,195,203,207,272,295],[327,100,128,175,197,204,209,275,297],[328,99,128,175,199,204,209,275,276,277,291,292,297],[330,98,130,176,202,206,211,280,292,295,299,319,320],[332,97,130,177,203,209,213,281,291,297,300],[334,97,131,179,205,212,214,285,286,288,294,299,301],[335,96,131,179,205,213,214,289,295,299,301],[336,96,133,181,206,292,294,301,302],[338,96,134,182,207,302,303],[339,96,136,183,207,283,284,286,287,309,311],[340,96,137,182,207,280,281,284,285,288,289,303,305,308,310],[341,96,138,183,208,275,279,290,291,302,307,309,311,321,322],[342,95,138,183,208,271,274,276,277,298,299,303,311],[342,95,138,183,208,278,279,299,300,303,311,312,315,318,319],[343,94,136,183,209,270,272,285,286,287,288,301,310,316,317],[343,95,135,182,210,269,273,281,282,286,289,292,293,296,297,300,309],[344,96,129,130,131,181,211,269,274,277,283,286,289,299,300,302,307,315,316],[344,95,125,126,130,182,212,269,272,276,277,278,284,287,289,290,291,294,295,299,301],[344,95,123,124,126,181,213,268,271,276,284,286,287,298,299,331,332],[344,96,125,181,214,267,271,277,285,287,291,294,295],[344,97,124,181,215,266,270,271,272,276,285,291,292],[344,98,124,182,217,266,268,270,272,279,285],[343,98,123,181,216,264,266,268,270,280,283],[343,98,122,164,166,177,218,263,265,268,271,281,285],[342,98,120,162,171,176,217,266,269,281,284],[342,98,116,161,218,247,249,266,268,282,283,289,291],[341,93,94,96,115,158,218,246,248,264,266,286,290],[340,92,93,94,95,96,97,98,113,158,218,243,244,246,247,263,265,269,270,281,282,288,290],[339,90,91,98,111,156,217,241,244,262,263,268,270,285,287],[338,89,91,99,102,103,105,109,110,155,211,214,218,241,244,262,263,266,271,284,285,286,287],[336,87,90,101,103,153,208,238,243,254,255,260,261,263,270,283,285],[335,87,90,152,210,238,243,254,255,260,261,262,270,280,281,282,283],[334,82,90,151,206,207,212,236,241,258,268,279,281],[332,81,90,151,203,206,214,235,240,257,267,277,279],[330,75,78,79,84,108,109,150,201,204,213,232,239,251,253,254,264,275,277],[328,72,84,150,200,203,215,231,240,251,262,274,276],[327,70,83,92,94,96,100,102,104,149,198,201,215,230,240,249,260,273,275],[325,22,23,68,76,81,84,89,90,97,100,148,197,200,215,229,240,247,259,261,263],[322,66,74,80,83,92,94,146,194,197,213,226,239,244,256,259,260],[320,67,74,82,83,91,92,145,193,195,213,223,238,242,256,257,259],[318,66,73,85,86,87,89,144,191,194,212,221,239,240,259,265,266],[315,61,62,65,72,144,189,192,209,218,260,263,264],[313,59,60,63,72,88,89,143,187,189,201,204,206,215,259,261,262],[310,59,60,61,72,143,185,187,200,203,204,205,258],[307,57,58,60,71,84,85,86,87,142,182,184,196,202,256],[304,55,57,59,70,83,85,141,181,182,194,197,254],[302,55,56,57,71,82,83,142,192,194,253],[298,54,55,56,76,80,82,141,176,177,189,191,250],[295,52,53,55,81,139,162,164,171,172,247],[292,52,81,139,159,163,167,175,244,252,253],[289,50,81,137,154,173,242,249,250],[285,49,81,138,151,171,238,247,248,249,251],[282,47,81,136,150,160,162,166,168,169,234,240,242,245,250],[278,46,81,140,148,167,233,237,239,245,248],[274,44,79,130,131,132,136,144,145,147,149,153,154,158,175,178,230,233,235,242,244],[270,43,78,129,135,147,148,153,154,155,172,176,224,229,232,240,241],[266,42,78,126,133,139,140,145,146,148,150,152,169,173,221,226,227,236,238],[262,41,78,125,132,138,139,142,145,146,149,151,168,170,219,220,225,233,235],[258,40,78,123,131,138,141,143,150,152,155,159,164,168,222],[254,40,77,121,130,136,138,141,147,157,161,165,220,226,227,228,229],[250,39,76,119,123,124,128,129,130,132,134,137,145,153,158,161,219,223,226],[245,39,77,78,79,122,131,133,143,149,155,157,216,219,220,222,223],[241,38,79,120,129,130,140,142,144,146,152,156,212],[236,37,77,78,79,117,139,140,142,143,151,153,209,211,213],[232,36,74,79,80,81,82,114,206,207,208],[227,35,70,71,73,77,80,111,112,113,202,203,204],[222,33,34,35,70,75,76,111,198,199,200],[218,33,74,75,76,107,109,110,195],[213,31,59,60,73,100,102,103,107,109,191,199,200],[208,30,57,59,72,99,101,102,105,107,187,195,196,204,205],[203,7,8,26,27,28,55,57,69,96,98,100,101,107,179,180,181,189,192],[198,9,10,27,54,56,67,95,96,97,99,104,105,111,174,185,189],[192,10,11,25,49,55,63,93,95,100,101,102,104,107,169,179,182],[187,12,13,23,47,54,62,91,93,98,99,100,104,105,166,175,179],[182,11,14,23,44,52,59,87,89,94,95,97,99,103,162,171,173],[177,9,13,21,22,23,42,51,55,57,58,92,94,95,98,101,159,163,164,168,169],[171,6,13,14,15,17,41,49,52,64,65,88,94,96,97,100,159,162,165],[166,7,40,48,51,61,64,86,91,93,156,157,158,159,163],[160,6,39,44,47,50,51,58,61,82,88,89,158],[154,8,39,47,48,49,50,56,60,81,86,87,154],[149,8,38,39,41,42,43,44,48,53,58,66,68,79,83,84,89,90,148],[143,0,1,2,4,6,37,41,45,46,47,51,56,63,67,77,81,82,86,88,143],[137,0,4,8,37,40,45,48,55,73,81,82,84,85,95,96,137],[132,0,2,6,31,32,34,35,37,38,39,40,43,47,54,72,82,84,93,94,132],[126,5,24,25,26,30,31,33,34,37,39,44,53,68,76,81,126],[120,6,14,16,18,19,20,22,26,29,30,32,33,35,37,42,53,67,71,81,82,83,114,115,120],[114,6,9,20,24,27,28,29,34,41,50,64,65,66,67,78,80,81,108],[108,17,18,19,23,28,32,39,48,70,71,75,76,77,79,80,93,96,99],[102,16,17,18,19,20,21,22,23,27,28,35,43,44,45,66,67,71,72,73,88],[96,15,18,22,24,25,26,34,43,63,64,71,77,86,87],[90,21,25,31,40,59,60,67,73,82,83],[84,14,15,17,20,21,22,29,38,56,58,64,69,75,76],[78,13,14,18,19,20,22,24,35,42,43,53,54,61,62],[72,13,15,16,17,19,21,22,32,39,40],[66,16,17,18,19,20,29,35,37],[59,14,16,17,18,19,27,33,34],[53,13,25,40,41],[47,13,20],[41,16,17],[34],[28],[22],[16],[9],[3]];
 const regions=[
  {name:['한국','Korea'],lon:127.3,lat:36.7,caseId:'infra',part:1,work:['서울·수원 파일 게이트웨이 구축','File gateways in Seoul and Suwon']},
  {name:['인도','India'],lon:78.3,lat:21,caseId:'infra',part:2,work:['인도 지역 포털과 사업장 게이트웨이 연결','Regional portal and site gateways in India']},
  {name:['북미','North America'],lon:-111,lat:40,caseId:'infra',part:3,work:['북미 등 지역별 스토리지 사용량 분석','Regional storage analysis']}
 ];
 const area=root.querySelector('.atlas-map'), base=area.querySelector('.land'),fx=area.querySelector('.routes');
 const geo=base.getContext('2d'),ctx=fx.getContext('2d'),labels=Array.from(area.querySelectorAll('[data-place]'));
 const home=root.querySelector('.recenter'),work=root.querySelector('.station-work'),hint=root.querySelector('.guide');
 const rad=Math.PI/180,pi=Math.PI,tau=2*pi,rx=310,ry=223,r=194;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=v=>v-360*Math.floor((v+180)/360);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const initial=[152,40];
 let [lon,lat]=initial;
 let fling=null;
 let selected=-1,hover=-1,lang=0,dirty=true,active=true,frame=0,tween=null,grab=null,free=false,anchors=[],pinned=[],routes=[],last=0;
 const xyz=(lng,phi)=>[Math.cos(phi)*Math.sin(lng),Math.sin(phi),Math.cos(phi)*Math.cos(lng)];
 const earth=[];
 strips.forEach(([n,...runs],row)=>{
  const phi=((row+.5)/strips.length-.5)*pi;
  for(let i=0;i<runs.length;i+=2)for(let k=runs[i];k<runs[i+1];k++)earth.push(...xyz(((k+.5*(row%2))/n-.5)*tau,phi));
 });
 const land=new Float32Array(earth);
 const grid=[];
 for(let i=-75;i<=75;i+=15)grid.push(Array.from({length:241},(_,j)=>xyz(j*pi/120,i*rad)));
 for(let i=0;i<360;i+=15)grid.push(Array.from({length:121},(_,j)=>xyz(i*rad,(j-60)*pi/120)));
 const nodes=regions.map(p=>xyz(p.lon*rad,p.lat*rad));
 // The curves show coverage, not individual sites or network traffic.
 const greatCircles=nodes.slice(1).map((end,n)=>{
  const a=nodes[0],dot=a[0]*end[0]+a[1]*end[1]+a[2]*end[2],angle=Math.acos(clamp(dot,-1,1));
  return Array.from({length:101},(_,i)=>{
   const t=i/100,scale=(1+Math.sin(pi*t)*(n ? .33 : .22))/Math.sin(angle);
   return a.map((x,k)=>scale*(Math.sin((1-t)*angle)*x+Math.sin(t*angle)*end[k]));
  })
 });
 const circle=(c,x,y,d,fill,stroke,w=1)=>{
  c.beginPath();c.arc(x,y,d,0,tau);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 };
 function render(){
  dirty=false;
  const sl=Math.sin(lon*rad),cl=Math.cos(lon*rad),sp=Math.sin(lat*rad),cp=Math.cos(lat*rad);
  const project=([x,y,z])=>{
   const u=x*sl+z*cl;
   return [rx+r*(x*cl-z*sl),ry-r*(y*cp-u*sp),u*cp+y*sp]
  };
  geo.clearRect(0,0,620,446);
  const shade=geo.createRadialGradient(rx-50,ry-62,40,rx,ry,r+1);
  shade.addColorStop(0,'#ffffff');shade.addColorStop(.65,'#f8fbff');shade.addColorStop(.92,'#edf4ff');shade.addColorStop(1,'#dde9fd');
  circle(geo,rx,ry,r,shade,'#8ba9dd',1.05);
  geo.save();geo.clip();
  geo.lineWidth=.78;geo.strokeStyle='#afc4e7';geo.beginPath();
  for(const line of grid){
   let live=false;
   for(const v of line){
    const [x,y,z]=project(v);
    if(z<0){live=false;continue}
    if(live)geo.lineTo(x,y);else geo.moveTo(x,y);
    live=true;
   }
  }
  geo.stroke();
  const inks=['#183b9a','#214bc0','#2958dc','#3462e3'];
  const paths=inks.map(()=>new Path2D());
  for(let i=0;i<land.length;i+=3){
   const x=land[i],y=land[i+1],z=land[i+2],u=x*sl+z*cl,v=u*cp+y*sp;if(v<=0)continue;
   const dx=x*cl-z*sl,dy=u*sp-y*cp,px=rx+r*dx,py=ry+r*dy;
   const size=.61+.73*Math.sqrt(v);
   const path=paths[Math.min(3,Math.max(0,Math.floor((1+v*.95-.61*dx-.46*dy)*1.45)))];
   path.moveTo(px+size,py);path.arc(px,py,size,0,tau)
  }
  paths.forEach((path,i)=>{geo.fillStyle=inks[i];geo.fill(path)});
  geo.restore();
  pinned=nodes.map(project);
  routes=greatCircles.map((route,k)=>{
   const alpha=clamp(Math.min(pinned[0][2],pinned[k+1][2])*5,0,1);
   if(alpha===0)return null;
   const line=route.map((v,i)=>{
    const p=project(v),lift=Math.sin(i*pi/100);
    p[1]-=lift*(k?43:54); p[0]+=lift*(k?6:-12);
    const size=Math.hypot(p[0]-rx,p[1]-ry);
    if(size>r){
     const factor=(r+17*Math.tanh((size-r)/17))/size;
     p[0]=rx+(p[0]-rx)*factor;p[1]=ry+(p[1]-ry)*factor;
    }
    return p
   });
   geo.save();geo.globalAlpha=alpha;
   geo.beginPath();line.forEach(([x,y],i)=>i===0?geo.moveTo(x,y):geo.lineTo(x,y));
   geo.lineWidth=5;geo.strokeStyle='#ffffffdc';geo.stroke();
   geo.lineWidth=2.1;geo.strokeStyle='#153dda';geo.stroke();
   geo.restore();
   return {line,alpha}
  });
  pinned.forEach(([x,y,z],i)=>{
    if(z<0||!anchors[i]||free||(selected>=0&&selected!==i))return;
    const [a,b,side]=anchors[i];
    geo.beginPath();geo.moveTo(a,b);geo.lineTo(a+side*23,b);geo.lineTo(x,y);
    geo.strokeStyle='#fffffff0';geo.lineWidth=3.35;geo.stroke();
    geo.strokeStyle='#1e2a47';geo.lineWidth=1.12;geo.stroke();
  });
 }
 function adorn(t){
  ctx.clearRect(0,0,620,446);
  const unit=Math.max(1,470/(area.clientWidth||620));
  routes.forEach((route,i)=>{
   if(!route)return;const {line,alpha}=route;ctx.globalAlpha=alpha;
   const step=reduced.matches?55:Math.floor(((t/(i?3950:2900)+.3*i)%1)*100);
   const [x,y]=line[step];
   circle(ctx,x,y,3.6*unit,'#103bc9','#fff',1.65*unit);ctx.globalAlpha=1
  });
  pinned.forEach(([x,y,z],i)=>{
   if(z<0)return;
   const focused=i===selected||i===hover,s=unit*(focused?1.25:1);
   const phase=reduced.matches?0:((t/2850)+i*.19)%1;
   if(!reduced.matches)circle(ctx,x,y,(9+12*phase)*s,null,'rgba(24,68,226,'+(.55-.55*phase)+')',1.7);
   circle(ctx,x,y,8.4*s,'white','#163eca',1.8*s);
   circle(ctx,x,y,4.6*s,focused?'#111725':'#1746ee');
  })
 }
 function run(t){
  frame=0;
  if(!active||document.hidden)return;
  if(fling){
   const dt=Math.min(40,Math.max(0,t-fling.t));fling.t=t;
   lon=wrap(lon+fling.rate*dt);fling.rate*=Math.exp(-dt/220);dirty=true;
   if(Math.abs(fling.rate)<.003||reduced.matches)fling=null;
  }
  if(tween){
   const p=reduced.matches?1:Math.min(1,(t-tween.t)/830),f=p*p*(3-2*p);
   lon=tween.x+tween.dx*f;lat=tween.y+tween.dy*f;dirty=true;
   if(p>=1){lon=wrap(lon);tween=null}
  }
  if(dirty||t-last>32||reduced.matches){if(dirty)render();adorn(t);last=t}
  if(tween||!reduced.matches)wake();
 }
 function wake(){if(!frame&&active&&!document.hidden)frame=requestAnimationFrame(run)}
 function measure(){
  const rect=area.getBoundingClientRect();if(!rect.width)return;
  const ratio=clamp((window.devicePixelRatio||1)*rect.width/620,1.85,2.7);
  for(const c of [base,fx]){
   const w=Math.round(620*ratio),h=Math.round(446*ratio);
   if(c.width!==w||c.height!==h){c.width=w;c.height=h;c.getContext('2d').setTransform(w/620,0,0,h/446,0,0)}
  }
  anchors=labels.map((el,i)=>{
   const b=el.getBoundingClientRect(),dir=i===1?1:-1;
   return [((dir===1?b.right:b.left)-rect.left+dir*3)*620/rect.width,(b.top+b.height*.5-rect.top)*446/rect.height,dir]
  });
  dirty=true;wake()
 }
 const txt=(ko,en)=>lang?en:ko;
 function describe(){
  labels.forEach((a,i)=>{
   a.textContent=regions[i].name[lang];a.setAttribute('aria-pressed',String(selected===i));
   a.setAttribute('aria-label',a.textContent+txt(' 지역 보기',' region'));
  });
  base.setAttribute('aria-label',txt('지구본 회전. 화살표 키로 이동, Home 키로 초기화','Rotate the globe with arrow keys. Use Home to reset.'));
  home.setAttribute('aria-label',txt('전체 지역 보기','Show all regions'));home.title=home.getAttribute('aria-label');
  home.hidden=selected<0&&!free;work.hidden=selected<0;hint.hidden=selected>=0;
  root.classList.toggle('selected',selected>=0);
  if(selected>=0){
   const data=regions[selected];work.textContent=data.work[lang];
   work.setAttribute('aria-label',work.textContent+txt(' 사례 열기',', open project'));
  }else hint.textContent=free?txt('지역을 선택해 프로젝트 보기','Choose a region to see its project'):txt('드래그로 회전 · 지역을 눌러 프로젝트 보기','Drag to spin · Select a region to explore');
  measure();
 }
 function aim(index){
  grab=null;fling=null;free=false;selected=index;
  const dest=index<0?initial:[regions[index].lon,regions[index].lat];
  tween={t:performance.now(),x:lon,y:lat,dx:wrap(dest[0]-lon),dy:dest[1]-lat};
  describe();if(reduced.matches){lon=dest[0];lat=dest[1];tween=null;render();adorn(performance.now())}wake()
 }
 function manual(){
  fling=null;tween=null;if(!free){free=true;selected=-1;describe()}
 }
 const near=e=>{
   const b=base.getBoundingClientRect(),x=(e.clientX-b.left)*620/b.width,y=(e.clientY-b.top)*446/b.height;
   return pinned.findIndex(([a,d,z])=>z>=0&&Math.hypot(a-x,d-y)<Math.max(18,18*620/b.width))
 };
 labels.forEach((el,i)=>{
  el.addEventListener('click',()=>aim(selected===i?-1:i));
  el.addEventListener('pointerenter',()=>{hover=i;wake()});
  el.addEventListener('pointerleave',()=>{hover=-1;wake()})
 });
 home.addEventListener('click',()=>{aim(-1);base.focus({preventScroll:true})});
 work.addEventListener('click',()=>{if(selected>=0){const item=regions[selected];openCase(item.caseId,item.part)}});
 base.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  base.setPointerCapture(e.pointerId);tween=null;fling=null;
  grab={id:e.pointerId,x:e.clientX,y:e.clientY,lon,lat,pan:false,idx:near(e),lastX:e.clientX,lastTime:e.timeStamp,rate:0};
 });
 base.addEventListener('pointermove',e=>{
  if(!grab){const i=near(e);if(hover!==i){hover=i;base.style.cursor=i>=0?'pointer':'';wake()}return}
  if(grab.id!==e.pointerId)return;
  const dx=e.clientX-grab.x,dy=e.clientY-grab.y;
  if(!grab.pan&&Math.hypot(dx,dy)<5)return;
  grab.pan=true;hover=-1;manual();
  const speed=(grab.lastX-e.clientX)*208/(base.clientWidth*Math.max(8,e.timeStamp-grab.lastTime));
  grab.rate=clamp(grab.rate*.45+speed*.55,-.33,.33);grab.lastX=e.clientX;grab.lastTime=e.timeStamp;
  lon=wrap(grab.lon-dx*208/base.clientWidth);lat=clamp(grab.lat+dy*185/base.clientWidth,-85,85);dirty=true;wake()
 });
 base.addEventListener('pointerup',e=>{
  if(!grab||grab.id!==e.pointerId)return;
  const end=grab;grab=null;base.style.cursor='';
  if(!end.pan&&end.idx>=0)aim(end.idx);
  else if(end.pan&&!reduced.matches&&e.timeStamp-end.lastTime<95){fling={t:performance.now(),rate:end.rate};wake()}
 });
 base.addEventListener('lostpointercapture',()=>{grab=null});
 base.addEventListener('pointerleave',()=>{hover=-1;wake()});
 base.addEventListener('keydown',e=>{
  if(e.key==='Home'||e.key==='Escape'){e.preventDefault();aim(-1);return}
  const d={ArrowUp:[0,12],ArrowDown:[0,-12],ArrowLeft:[-15,0],ArrowRight:[15,0]}[e.key];
  if(!d)return;
  e.preventDefault();manual();lon=wrap(lon+d[0]);lat=clamp(lat+d[1],-85,85);dirty=true;wake();
 });
 new ResizeObserver(measure).observe(area);
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)wake()}).observe(root);
 document.addEventListener('visibilitychange',wake);
 reduced.addEventListener('change',()=>{dirty=true;wake()});
 return {language(english){
   lang=Number(english);selected=-1;free=false;hover=-1;
   grab=null;fling=null;tween=null;[lon,lat]=initial;describe();
 }};
}
