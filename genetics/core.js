'use strict';
const catalogue = [];
function lesson(spec){ catalogue.push(spec); }
const Art=(()=>{
const C={ink:'#163550',muted:'#526e85',blue:'#2866ae',teal:'#00877f',green:'#288452',red:'#c44c4e',gold:'#b2690d',purple:'#8052ad',pink:'#be517a',light:'#e3edf5'};
const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const txt=(x,y,str,size=20,color=C.ink,weight=600,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${esc(str)}</text>`;
const rect=(x,y,w,h,fill,r=10,stroke='none',sw=1.5)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const circ=(x,y,r,fill,stroke='none',sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${Math.max(0,r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const ellipse=(x,y,rx,ry,fill,stroke='none',sw=1.5)=>`<ellipse cx="${x}" cy="${y}" rx="${Math.max(0,rx)}" ry="${Math.max(0,ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const line=(x1,y1,x2,y2,color=C.muted,sw=3,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const path=(d,stroke=C.muted,sw=3,fill='none',dash='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${sw}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
function arrow(x1,y1,x2,y2,color=C.muted,sw=3){let dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<.2)return '';let h=Math.min(L,7+sw*1.75),a=h*dx/L,b=h*dy/L;return line(x1,y1,x2-a*.78,y2-b*.78,color,sw)+path(`M${x2} ${y2}l${-a-b*.48} ${-b+a*.48}l${b*.96} ${-a*.96}Z`,'none',0,color)}
const group=(svg,opacity=1,transform='')=>`<g opacity="${Math.min(1,Math.max(0,opacity))}" transform="${transform}">${svg}</g>`;
const mix=(a,b,f)=>a+(b-a)*f;
function phase(t,start,end){let f=Math.min(1,Math.max(0,(t-start)/(end-start)));return f*f*(3-2*f)}
const box=(x,y,w,h,label,fill=C.blue,color='#fff',size=18)=>rect(x,y,w,h,fill,Math.min(11,h*.28))+txt(x+w/2,y+h/2+size*.34,label,size,color);
return {txt,rect,circ,line,path,arrow,group,phase,mix,box,ellipse,C,esc};
})();
