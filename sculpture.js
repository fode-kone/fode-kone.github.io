// A three-dimensional point cloud sampled on a trefoil, a sphere and a helicoid.
function sculpture(){
 const canvas=document.querySelector('#sculpt'), ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), tau=2*Math.PI;
 let W,H,phase=0,speed=1,zoom=1,mode=0,spin=0,tilt=0,ax=0,ay=0,visible=true,frame=0,last=0;
 let playing=!reduced.matches,drag=null;
 const {cos:C,sin:S}=Math;
 function sample(f){
 const arr=[];
 for(let i=0;i<240;i++)for(let j=0;j<68;j++)arr.push(f(i*tau/240,j*tau/68,i,j));
 return arr
 }
 function knot(u){return [S(u)+2*S(2*u),C(u)-2*C(2*u),-1.23*S(3*u)]}
 const norm=a=>{let r=Math.hypot(...a);return a.map(x=>x/r)};
 const all=[sample((u,v)=>{
 const a=knot(u),[x,y,z]=norm(knot(u+.001).map((q,i)=>q-a[i])),r=.67+.09*C(3*u);
 const d=Math.hypot(x,y),c=r*C(v),s=r*S(v);
 return [a[0]+c*y/d+s*x*z/d,a[1]-c*x/d+s*y*z/d,a[2]-s*d]}),
 sample((u,v,i,j)=>{let a=j*Math.PI/67,r=2.49+.26*S(6*u+4*a)*S(a)**2;return [r*C(u)*S(a),r*C(a),r*S(u)*S(a)]}),
 sample((u,v,i,j)=>{let s=j/67-.5,a=2*u+s*2.9,r=1.36+.7*C(v*2);return [(u-Math.PI)*1.12,r*S(a),r*C(a)]})];
 const cloud=all[0].map(p=>p.slice()),dust=Array.from({length:560},()=>[Math.random(),Math.random(),Math.random()]);
 let morph=0;
 function draw(now){
 frame=0;if(!visible||!W)return;
 if(now-last<32&&playing){request();return}
 let dt=Math.min(.06,(now-last)/1000);last=now;
 if(playing&&!drag)phase+=dt*speed;
 ax+=(tilt-ax)*.15;ay+=(spin-ay)*.15;
 let a=ay+.38*S(phase*.47)+.15,b=ax-.28+C(phase*.34)*.19,c=-.34+phase*.087;
 if(mode===2)c=-.35+.09*S(phase);
 const ca=C(a),sa=S(a),cb=C(b),sb=S(b),cc=C(c),sc=S(c);
 ctx.clearRect(0,0,W,H);
 const R=Math.min(W/8.5,H/8.45)*zoom,buckets=Array.from({length:36},()=>[]);
 ctx.fillStyle='#618efa';
 for(let i=0;i<dust.length;i++){let [x,y,z]=dust[i];ctx.globalAlpha=z*.68;ctx.fillRect(x*W,(y*H+4*S(i+phase*.5)),z*1.6,z*1.6)}
 for(let i=0;i<cloud.length;i++){
 const p=cloud[i];
 if(morph>0)for(let k=0;k<3;k++)p[k]+=(all[mode][i][k]-p[k])*(reduced.matches||morph===1?1:.115);
 let [x,y,z]=p;
 let X=x*ca+z*sa,Z=z*ca-x*sa,Y=y*cb-Z*sb;
 Z=y*sb+Z*cb;
 let q=R*12/(12-Z),sx=W*.5+(X*cc-Y*sc)*q,sy=H*(mode===0?.49:.47)+(Y*cc+X*sc)*q;
 const depth=Math.max(0,Math.min(11,Math.floor((Z+3.1)*1.96)));
 const color=sx/W+sy/H*.28+.058*S(phase+i*.0924);
 buckets[depth*3+(color>.76?2:color>.46?1:0)].push(sx,sy);
 }
 if(morph)morph--;
 ctx.globalCompositeOperation='lighter';
 const colors=[['#0249ff','#0058ff','#5622e1'],['#158bff','#205dff','#883fff'],['#50e5ff','#599aff','#be8cff']];
 for(let i=0;i<36;i++){
 const depth=Math.floor(i/3),list=buckets[i],size=(.76+depth*.135)*Math.min(1.34,Math.max(.7,R/61));
 ctx.fillStyle=colors[depth>8?2:depth>4?1:0][i%3];
 ctx.globalAlpha=.38+depth*.052;
 for(let j=0;j<list.length;j+=2)ctx.fillRect(list[j],list[j+1],size,size);
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
 if(playing||morph||Math.abs(ax-tilt)+Math.abs(ay-spin)>.001)request();
 }
 function request(){if(!frame&&visible)frame=requestAnimationFrame(draw)}
 function resize(){const d=Math.min(2,devicePixelRatio);W=canvas.clientWidth;H=canvas.clientHeight;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);request()}
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(canvas);
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,spin,tilt];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag){spin=drag[2]+(e.clientX-drag[0])*.012;tilt=drag[3]-(e.clientY-drag[1])*.012;request()}};
 canvas.onlostpointercapture=()=>drag=null;
 function change(i){mode=i;spin=tilt=0;morph=reduced.matches?1:55;document.querySelectorAll('[data-shape]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));request()}
 document.querySelectorAll('[data-shape]').forEach((b,j)=>b.onclick=()=>change(j));
 canvas.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){spin+=e.key==='ArrowRight'?.35:-.35;request();e.preventDefault()}};
 const pause=document.querySelector('#motion');
 function label(){pause.innerHTML=playing?'Ⅱ':'▶';pause.setAttribute('aria-label',playing?'Pause':t('Animer','Play'));pause.setAttribute('aria-pressed',!playing)}
 pause.onclick=()=>{playing=!playing;label();request()};label();resize();
 
 const studio=$('#studio'),visual=$('.visual');
 $('#expand').onclick=()=>{
   $('#space').append(visual);studio.showModal();resize();
 };
 $('#leave').onclick=()=>studio.close();
 studio.onclose=()=>{$('.hero').append(visual);zoom=1;$('#zoom').value=100;resize();$('#expand').focus({preventScroll:true})};
 $('#rate').oninput=e=>speed=Number(e.target.value)/100;
 $('#zoom').oninput=e=>{zoom=Number(e.target.value)/100;request()};
 $('#hue').oninput=e=>canvas.style.filter='hue-rotate('+e.target.value+'deg)';
 $('#png').onclick=()=>{
 const tmp=document.createElement('canvas');tmp.width=canvas.width;tmp.height=canvas.height;
 const g=tmp.getContext('2d');g.fillStyle='#07090e';g.fillRect(0,0,tmp.width,tmp.height);
 g.filter=canvas.style.filter||'none';g.drawImage(canvas,0,0);
 const a=document.createElement('a');a.href=tmp.toDataURL();a.download='FK-studio-'+(mode+1)+'.png';a.click();
 };
 return label;
}
