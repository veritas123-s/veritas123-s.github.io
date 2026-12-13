// Chapter 103. Positions are continuous functions of the shared playhead.
(()=>{
const navy='#16354f',blue='#28699c',teal='#008174',amber='#b95d09',red='#b23d52',violet='#7454a4',muted='#516d83',pale='#c6d5de',white='#fff';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),clamp=a=>Math.min(1,Math.max(0,a)),mix=(a,b,t)=>a+(b-a)*t,
  run=(t,a,b)=>clamp((t-a)/(b-a)),smooth=(t,a,b)=>{let x=run(t,a,b);return x*x*(3-2*x)},
  pulse=(t,a,b,d=.25)=>smooth(t,a,a+d)*(1-smooth(t,b-d,b)),
  fading=(o,s)=>o<.0001?'':o>=.9999?s:'<g opacity="'+o+'">'+s+'</g>',
  shift=(x,y,s,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+s+'</g>',
  path=(d,c=navy,w=4,f='none',ext='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="'+f+'" '+ext+'/>',
  line=(x,y,X,Y,c=blue,w=6)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w),
  ball=(x,y,r,c,edge='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+Math.max(r,0)+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+w+'"/>',
  oval=(x,y,rx,ry,c,edge='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+w+'"/>',
  text=(x,y,s,c=navy,z=20,b=650)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="'+z+'" font-weight="'+b+'">'+s+'</text>',
  rect=(x,y,w,h,f,c='none',r=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="2"/>',
  chip=(x,y,w,s,c=navy,z=19)=>rect(x-w/2,y-19,w,38,c,'none',19)+text(x,y+6.5,s,white,z),
  arrow=(x,y,X,Y,c=teal,w=4)=>line(x,y,X,Y,c,w)+shift(X,Y,path('M-12 -7L0 0L-12 7',c,w),Math.atan2(Y-y,X-x)*180/Math.PI),
  helix=(x,X,y,h=24,c=blue,k=blue)=>seq(Math.max(0,Math.floor((X-x)/16)),i=>line(x+8+i*16,y-h,x+8+i*16,y+h,pale,3))+line(x,y-h,X,y-h,c,7)+line(x,y+h,X,y+h,k,7);

// Enzyme approaches its binding site and returns to solution after catalysis.
const bind=(x,y,d,t,a,b,w,label,c=violet)=>{const q=pulse(t,a,b,.32);return fading(q,chip(x+(1-q)*35,y+(1-q)*d,w,label,c))};
function scene(id,code,title,question,note,steps,draw,opts={}){lesson({id:'dna-'+id,ch:103,code,title,question,note,steps,draw:(t,m=0)=>shift(30,34,draw(t,m)),...opts})}
scene('flow','10301','遗传信息如何传递','DNA、RNA 与多肽之间，哪一步改变了信息的载体？','RNA 在某些体系中也可复制。图中箭头表示信息传递方向。',[
 ['复制','DNA 两条链分别作为模板，产生两份双链 DNA。'],
 ['转录','RNA 聚合酶读取模板链，在转录本的 3′ 端逐个接上核苷酸。'],
 ['翻译','核糖体沿 mRNA 逐个读取密码子，氨基酸依次接入多肽。'],
 ['逆转录','某些体系中，RNA 也可以作为模板合成 DNA。图中用紫色表示这条路径。']
],t=>{
 let a=smooth(t,0,.95),b=run(t,1,1.95),d=run(t,2,2.95),e=run(t,3,3.9);
 let x=85+255*b,xx=85+250*d;
 return helix(85,340,108,14)+text(212,61,'DNA',blue,23)+fading(a,helix(85+425*a,340+425*a,108,14,teal,blue)+text(638,61,'DNA 副本',teal,22))+
 fading(a,arrow(365,108,482,108,blue)+text(423,88,'复制',blue))+
 fading(b,arrow(210,143,210,184)+line(85,221,x,221,teal,8)+text(210,263,'mRNA',teal,22)+text(160,170,'转录',teal))+
 bind(x,221,-88,t,.88,2.14,133,'RNA 聚合酶',blue)+
 fading(d,seq(9,i=>{let q=smooth(t,2+i/11,2.15+i/11);return fading(q,ball(85+i*30+400*smooth(t,2.75,3.16),314+13*Math.sin(i*1.85)*q-(1-q)*54,13,amber,white))})+arrow(374,241,452,290,amber)+text(432,239,'翻译',amber)+text(610,367,'多肽链',amber,22))+
 bind(xx,221,70,t,1.9,3.14,107,'核糖体',amber)+
 fading(e,arrow(305,188,305,141,violet)+text(358,168,'逆转录',violet));
});

const legend=(...list)=>list.map(([s,c],i)=>{let x=(i+.5)*900/list.length;return ball(x-s.length*10-15,18,7,c)+text(x,25,s,c,19)}).join('');
const end=(x,y,s,c=blue)=>text(x,y+7,s,c,21);

scene('semi','10301','半保留复制','两个子代 DNA 分别保留了亲代的哪一部分？','半保留描述亲链的去向。半不连续描述同一复制叉上两条新链的合成方式。',[
 ['分开亲链','先看蓝色的两条亲链。解链时，碱基之间的氢键被打开，糖磷酸骨架保持完整。'],
 ['互补配对','每条亲链都能作为模板。图中把两组配对过程展开，观察两条新链各自的合成方向。'],
 ['追踪去向','两份子代 DNA 各包含一条蓝色亲链和一条绿色新链。']
],t=>{
 const a=smooth(t,0,1),b=run(t,1,2),d=smooth(t,2,3),dy=37+67*a+25*d;
 return legend(['亲代模板',blue],['新合成的 DNA',teal])+seq(2,i=>{
 const s=i*2-1,y=217+s*dy,Y=y-s*72,x=145+610*i,X=x-s*b*610;
 return line(145,y,755,y)+end(112,y,i?'5′':'3′')+end(788,y,i?'3′':'5′')+
 fading(b,line(x,Y,X,Y,teal,7)+end(x+s*29,Y,'5′',teal)+end(X-s*29,Y,'3′',teal))+
 seq(12,j=>{const u=175+j*50,q=smooth(b,(i?11-j:j)/12,(i?12-j:j+1)/12),base='ATGGTACACTGA'[j];
 return line(u,y-s*29,u,y-s*43,pale,2).replace('<path','<path opacity="'+Math.max(1-a,q)+'"')+
 text(u,y-s*24+7,i?{A:'T',T:'A',G:'C',C:'G'}[base]:base,blue)+
 fading(q,text(u,Y+s*24+7+(1-q)*s*29,i?base:{A:'T',T:'A',G:'C',C:'G'}[base],teal))})+
 fading(d,rect(75,217+s*93-61,750,122,'none','#99cbbf',15))
 })+fading(a,text(450,224,t<2?'两条模板反向平行，子链均沿 5′ → 3′ 合成':'每个双链分子都保留一条亲链',navy,20))
});

scene('oric','10302、10304','大肠杆菌复制起始','从双链 oriC 到一对复制叉，谁先到，谁负责做引物？','DnaA 识别起点，DnaC 装载 DnaB，DnaB 解链，DnaG 引发。SSB 保持单链状态。',[
 ['识别 oriC','DnaA 结合复制起点，在邻近富含 A–T 的区域形成局部开口。'],
 ['装载解链酶','DnaC 协助把 DnaB 装到两股单链上。装载完成后，DnaC 离开。'],
 ['双向打开','两个 DnaB 消耗 ATP，向相反方向推进。SSB 结合暴露的单链，防止它们重新配对。'],
 ['合成引物','DnaG 用 NTP 从头合成短 RNA，提供可供 DNA 聚合酶延伸的 3′-OH。']
],t=>{
 const a=smooth(t,.35,1),b=smooth(t,1,1.67),q=smooth(t,2,3),p=smooth(t,3.2,4),hw=95*a+185*q,h=72*a+17*q;
 return legend(['起点识别',violet],['解链',amber],['SSB',blue],['RNA 引物',red])+
 seq(46,i=>{let x=90+i*16;return fading(1-smooth(hw,Math.abs(x-450),Math.abs(x-450)+23),line(x,197,x,233,pale,3))})+
 seq(2,i=>{let s=i*2-1,y=215+s*(18+h),x=450+s*hw;
 return path('M75 '+(215+s*18)+' H'+(450-hw-51)+' Q'+(450-hw)+' '+(215+s*18)+' '+(450-hw+18)+' '+y+' H'+(450+hw-18)+' Q'+(450+hw)+' '+(215+s*18)+' '+(450+hw+51)+' '+(215+s*18)+' H825',blue,7)+
 end(47,215+s*18,i?'5′':'3′')+end(853,215+s*18,i?'3′':'5′')+
 fading(b,chip(x,y-(1-b)*80*s,88,'DnaB',amber))+
 fading(pulse(t,1,2.12,.3),chip(x+105*s,y+s*50,89,'DnaC',muted))+
 fading(q,arrow(x-48*s,215,x+60*s,215,amber))+
 seq(4,j=>{let f=smooth(q,j*.19,j*.19+.33);return fading(f,ball(450+s*(36+j*46),y+s*(1-f)*49,15,blue,white))})+
 fading(p,line(450,y-s*29,450-s*85*p,y-s*29,red,9)+text(450-s*149,y-s*28+6,'3′-OH',red,18))+
 bind(450-s*85*p,y+s*49,25*s,t,3.04,3.99,90,'DnaG',red)
 })+bind(450,187,-105,t,-.1,1.65,103,'DnaA')+fading(1-smooth(t,2.7,3),text(450,60,'oriC',navy)+fading(.4,line(450,72,450,108,pale,2)))
});

scene('clamp','10302','Pol Ⅲ 全酶装配','DNA 聚合酶怎样沿着模板持续前进？','α 负责聚合，ε 校读，θ 稳定 ε。环形 β 夹提高续进性，τ 将多个核心聚合酶组织在同一复制体中。',[
 ['找到引物端','引物和模板构成双链区，右端暴露的 3′-OH 是合成起点。'],
 ['装上 β 夹','夹装载复合物利用 ATP 打开 β 夹，让它环抱引物与模板形成的双链，再释放闭合的夹。'],
 ['对接核心酶','α、ε、θ 组成的核心酶结合滑动夹。图中只展开一个核心，τ 还可连接其他核心。'],
 ['滑动延伸','核心酶向 3′ 端添加 dNTP。β 夹沿已合成的双链滑动，使聚合酶不易脱离。']
],t=>{
 let f=smooth(t,.04,.77),a=smooth(t,1,1.65),b=smooth(t,1.63,2),q=smooth(t,2,2.85),x=330+425*run(t,3,4),cx=x-76,cy=202-(1-a)*78;
 return legend(['模板',blue],['引物',red],['子链',teal],['β 夹',amber])+
 line(74,182,822,182)+end(43,182,'3′')+end(853,182,'5′')+
 fading(f,line(75,222,75+255*f,222,red,8)+end(43,222,'5′',red))+
 seq(39,i=>fading(smooth(x,75+i*17,92+i*17)*(i<15?f:1),line(82+17*i,187,82+17*i,217,pale,3)))+
 fading((1-q)*f,end(x+53,222,'3′-OH',red))+
 fading(run(t,3,3.04),line(330,222,x,222,teal,8))+
 shift(cx,cy,path('M-22 36 C-55 -85 55 -85 22 36',amber,13)+fading(b,path('M-22 36Q0 70 22 36',amber,13)))+
 bind(cx,cy-67,-20,t,1.06,2.16,164,'夹装载复合物',violet)+
 fading(q,shift(x,215+96*(1-q),
 oval(0,0,54,43,teal,white)+text(0,7,'α',white,23)+ball(-33,49,31,violet,white)+text(-33,57,'ε',white,23)+ball(17,64,24,blue,white)+text(17,71,'θ',white,22)+
 line(7,-46,7,-74,pale,3)+chip(7,-89,68,'τ',muted)))+
 fading(pulse(t,2.95,4.06),arrow(x+68,253,x+105,253,teal))+
 text(450,392,'α · 聚合　　 ε · 校读　　 θ · 稳定 ε　　 β · 滑动夹',navy,20)
});

const topSteps=type=>[
 ['抓住 DNA',type===2?'酶先抓住蓝色双链 G 段，再捕获另一段绿色双链 T 段。这里从侧面看穿越过程。':type===0?'以细菌 Topo Ⅰ 为例，酶识别局部打开的单链区域。蓝色为被切链，绿色为待通过的另一条单链。':'以人 Topo Ⅰ 为例，超螺旋张力使双链存在旋转趋势。酶环抱 DNA，准备释放张力。'],
 [type===2?'暂时切开双链':'暂时切开一股',type===2?'蓝色 G 段的两条链被暂时切开，断端由酶固定。ATP 结合和水解参与构象循环。':'酶与切口一端形成暂时的共价键，另一端仍被约束。'],
 [type===1?'受控旋转':'通过切口',type===2?'绿色 T 段保持双链完整，整体从蓝色双链的断口穿过。':type===0?'绿色单链经过蓝色单链上的切口，改变两段 DNA 的缠绕关系。':'被切开的一股绕完整模板转动。图中的箭头表示旋转方向，转动由酶限制。'],
 ['重新封口',type===2?'G 段重新连接，T 段释放。这样的循环也能让两个套连的 DNA 环分开。':'酶重新连接暂时断开的那一股，恢复连续的磷酸二酯骨架。']
];
const topNote=i=>['ⅠA 型切一股、过一股。典型细菌 Topo Ⅰ 松弛负超螺旋，通常不耗 ATP。','ⅠB 型通过受控旋转松弛超螺旋，通常不耗 ATP。','Ⅱ 型切两股、过双链，通常需要 ATP。图中断口与通过段都按便于观察的比例放大。'][i];
scene('topo','10302','拓扑异构酶的三种动作','“切开再旋转”和“另一条 DNA 穿过去”分别发生在哪一种酶上？',topNote(0),topSteps(0),(t,m)=>{
 const double=m===2,rotate=m===1,a=pulse(t,-.16,4.13,.76),b=pulse(t,.97,3.82,.74),p=smooth(t,2,3),gap=(rotate?24:86)*b,y=195+202*p-101;
 const half=(yy,s)=>line(450+s*gap,yy,450+s*328,yy,blue,8)+fading(b,ball(450+s*gap,yy,8,red,white));
 const enzyme=seq(2,i=>{let x=450+(i*2-1)*(107+gap*.4);return fading(a,oval(x,203+45*(1-a),83,88,'#ede5f5',violet,3))});
 const rot=seq(2,i=>{const s=i*2-1,c=i?teal:blue;let angle=4*Math.PI*p;
 return path('M'+seq(122,j=>{let xx=450+gap+2.65*j,yy=204+s*37*Math.sin(.041*j+angle);return (j?'L':'')+xx+' '+yy}),c,7)});
 return legend(['暂时切开的链',blue],[rotate?'完整链':'通过段',teal],['酶',violet],['断端',red])+enzyme+
 (rotate?
 path('M126 204Q206 137 287 204T'+(450-gap)+' 204',blue,7)+
 path('M126 204Q206 271 287 204T450 204L'+(450+gap)+' '+(204+37*Math.sin(4*Math.PI*p)),teal,7)+rot+
 fading(b,ball(450-gap,204,8,red)+ball(450+gap,204-37*Math.sin(4*Math.PI*p),8,red)+
 path('M528 145 C581 128 595 286 525 273',amber,4)+arrow(543,274,525,273,amber)) :
 seq(double?2:1,j=>{let yy=double?189+j*30:204;return half(yy,-1)+half(yy,1)})+
 (double?seq(28,i=>{let x=130+i*24;return fading(smooth(Math.abs(x-450),gap,gap+10),line(x,193,x,215,blue,2))}):'')+
 shift(450,y,oval(0,0,61,double?26:15,'#e5f6f3',teal,2)+
 seq(double?2:1,j=>{let yy=double?j*22-11:0;return line(-45,yy,45,yy,teal,7)})+
 (double?seq(6,j=>line(-39+15*j,-9,-39+15*j,9,teal,2)):'') )+
 fading(pulse(t,1.35,3),arrow(727,128,727,268,amber)))+
 text(450,384,['ⅠA · 单链穿越','ⅠB · 受控旋转','Ⅱ · 双链穿越'][m],navy,23)+
 (double?fading(a,chip(757,87,160,t<2.72?'ATP':'ADP + Pᵢ',amber)):'')
},{modes:['ⅠA 型','ⅠB 型','Ⅱ 型'],variants:[0,1,2].map(i=>({steps:topSteps(i),note:topNote(i)}))});

scene('euk','10303、10304、10305','真核染色体的多个复制起点','多个复制起点必须同时启动吗？','从一个起点复制出的 DNA 区域是一个复制子。真核核 DNA 由多组复制子分时完成复制。',[
 ['标记潜在起点','G₁ 期，ORC 等因子帮助装载 MCM 解旋酶前体。这里跟踪三个随后会启用的起点。'],
 ['第一批启动','进入 S 期，部分 MCM 与 Cdc45、GINS 组装成活性 CMG。每个启动的起点发出两个复制叉。'],
 ['后续起点启动','中间的起点较晚启动。亲代核小体在叉前解开，子代 DNA 上重新装配核小体。'],
 ['相邻复制叉汇合','相向而行的复制叉相遇，间隙完成填补和连接，得到两份双链 DNA。']
],t=>{
 const f=smooth(t,0,1),q=smooth(t,1,2),m=smooth(t,2,3),b=smooth(t,3,4);
 const origins=[173,450,727],r=[81*q+26*m+32*b,95*m+44*b,81*q+26*m+32*b];
 const relief=x=>Math.max(smooth(t,3.63,4),...origins.map((u,j)=>smooth(r[j],Math.abs(u-x),Math.abs(u-x)+24)));
 return legend(['亲代 DNA',blue],['子代新链',teal],['核小体',violet])+
 seq(2,i=>{const s=2*i-1,yy=x=>207+s*(17+65*relief(x));
 return path('M'+seq(205,k=>{let x=42+4*k;return (k?'L':'')+x+' '+yy(x)}),blue,6)+
 seq(102,k=>{let x=42+8*k,u=relief(x);return fading(u,line(x,yy(x)-s*30,x+8,yy(x+8)-s*30,teal,6))})+
 seq(14,k=>{let x=67+k*59,u=relief(x),zz=yy(x)-s*15;return fading(u,ball(x,zz,16,violet,white))+(!i?fading(1-u,ball(x,207,16,violet,white)):'')})})+
 seq(3,k=>{let x=origins[k],a=k===1?m:q;return line(x,84,x,110,pale,2)+text(x,71,'起点 '+(k+1),navy)+fading(f*(1-smooth(a,0,.2)),chip(x,207,82,'MCM',blue))+
 fading(smooth(a,0,.15)*(1-b),seq(2,i=>{let u=x+(i?1:-1)*(r[k]-10);return ball(u,207,11,amber,white)}))})+
 fading(1-b,chip(450,370,260,'橙色圆点 · 复制叉',amber))+
 fading(b,text(450,375,'相邻复制子已接合',teal,22))
});

const forkSteps=(e)=>[
 ['解开双链',(e?'CMG':'DnaB')+' 在前方解开双链。'+(e?'RPA':'SSB')+' 结合单链，暂时防止重新配对。'],
 ['前导链连续延长',(e?'Pol ε 与 PCNA':'Pol Ⅲ 与 β 夹')+' 沿上方模板前进，把新链的 3′ 端推向右侧。'],
 ['随从链反向合成',(e?'Pol α–引物酶先合成 RNA–DNA 引物，Pol δ 接手。':'DnaG 先在叉旁合成 RNA 引物，Pol Ⅲ 接手。')+'下方新链的 3′ 端向左前进。'],
 ['重复引发','复制叉持续向右打开，随从链便要在靠近叉的位置重新引发。绿色短段就是冈崎片段。']
];
const forkNote=e=>'两条新链都是 5′ → 3′。图中展开两股模板以看清方向。'+(e?'蓝色椭圆为 PCNA 滑动夹。真核冈崎片段常约 100～200 nt。核内 Pol β 主要参与修复，线粒体复制主要由 Pol γ 负责。':'蓝色椭圆为 β 滑动夹。大肠杆菌冈崎片段约 1 000～2 000 nt。');
scene('fork','10301、10302、10303、10305','复制叉与冈崎片段','两条新链都只能按 5′ → 3′ 合成，为什么只有一条能跟着复制叉走？',forkNote(false),forkSteps(false),(t,m)=>{
 const f=399+80*run(t,0,1)+96*run(t,1,2)+105*run(t,2,3)+120*run(t,3,4),lead=316+176*run(t,1,2)+105*run(t,2,3)+120*run(t,3,4),s=run(t,2.22,2.91),r=run(t,3.26,3.97);
 const seg=(x,b,q)=>{let p=smooth(t,b,b+.23),X=x-p*42-120*q;
 return fading(p,line(x,291,x-p*42,291,red,8)+fading(1-smooth(t,b+.94,b+1.15),end(x+15,291,'5′',red))+
 fading(q,line(x-42,291,X,291,teal,8)+fading(1-smooth(q,.74,1),end(X-20,291,'3′',teal)))+
 bind(x-42*p,251,-57,t,b-.08,b+.32,m?98:84,m?'Pol α':'DnaG',red)+
 bind(X,251,-49,t,b+.15,b+1.11,95,m?'Pol δ':'Pol Ⅲ',teal))
 };
 return legend(['亲链',blue],['新链',teal],['引物',red],['解链酶',amber])+
 seq(2,i=>{let z=i*2-1,y=210+z*116;return path('M58 '+y+' H'+(f-41)+' Q'+(f-20)+' '+y+' '+f+' '+(210+z*18)+' H845',blue,6)+end(31,y,i?'5′':'3′')+end(870,210+z*18,i?'3′':'5′')})+
 seq(42,i=>{let x=82+i*18;return fading(smooth(x-f,8,37),line(x,194,x,226,pale,3))+
 fading(smooth(lead-x,0,13),line(x,98,x,125,pale,3))+
 fading(smooth(278-x,-3,9)*smooth(x-81,-2,11) +smooth(t,2,2.13)*smooth(x-278,-3,8)*smooth(440-x,-5,5)*smooth(x-440+42*smooth(t,2,2.23)+120*s,-5,11)+smooth(t,3,3.13)*smooth(x-440,-6,6)*smooth(602-x,-5,5)*smooth(x-602+42*smooth(t,3,3.23)+120*r,-5,9),line(x,296,x,321,pale,3))+
 fading(smooth(f-x,39,70)*smooth(x-(278+162*smooth(t,1.9,2.35)+162*smooth(t,2.9,3.35)),-17,22),ball(x,326,11,'#649bc0',white)+ball(x-2,323,4,'#9cc5dd'))})+
 line(58,129,98,129,red,8)+line(98,129,lead,129,teal,8)+end(31,129,'5′',red)+end(lead+21,129,'3′',teal)+oval(lead-42,111,13,31,'none','#285b80',6)+line(lead-38,139,lead-22,156,'#285b80',4)+chip(lead,166,97,m?'Pol ε':'Pol Ⅲ',teal)+
 end(59,291,'3′',teal)+fading(1-smooth(t,2,2.32),end(299,291,'5′',red))+line(82,291,239,291,teal,8)+line(239,291,278,291,red,8)+seg(440,2,s)+seg(602,3,r)+
 arrow(f-35,59,f+52,59,amber)+text(f-100,66,'复制叉',amber,18)+
 seq(6,i=>ball(f+31*Math.cos(i*1.047),210+24*Math.sin(i*1.047),14,'#ffc678',white))+
 chip(f,210,83,m?'CMG':'DnaB',amber)+
 fading(1-smooth(t,1.42,1.92),text(710,131,'未解开的亲代双链',blue,20)+line(710,145,710,176,'#7497ad',2))+
 fading(1-smooth(t,1.67,2.05),text(149,243,'冈崎片段',teal,19)+line(149,251,149,278,'#739c99',2))+
 text(f-73,368,m?'RPA':'SSB',blue,18)+line(f-73,342,f-73,349,blue,2)+
 text(115,61,'前导链 →',teal)+text(142,371,'← 随从链',teal)+text(485,403,m?'Pol α 先引发，Pol δ 延长':'DnaG 先引发，Pol Ⅲ 延长',navy,19)
},{modes:['大肠杆菌','真核细胞'],variants:[false,true].map(e=>({steps:forkSteps(e),note:forkNote(e)}))});

scene('proofreading','10301、10302、10305','聚合、错配与即时校读','3′ → 5′ 校读时，聚合酶真要往回退吗？','回退的是正在延长的子链 3′ 端。外切活性去掉末端错误碱基，聚合活性随后继续向 3′ 端延伸。',[
 ['正确延伸','以大肠杆菌 Pol Ⅲ 为例。新 dNTP 加到引物 3′-OH 上，形成磷酸二酯键并释放焦磷酸。'],
 ['末端发生错配','本应与 G 配对的 C 被 T 取代。末端扭曲，继续延伸变慢。'],
 ['退回一个碱基','错配的子链 3′ 端进入 ε 亚基的校读位点，3′ → 5′ 外切活性切掉错误的 T。'],
 ['重新延长','校正后的 3′ 端回到 α 亚基的聚合位点，补入 C，再接着向右延长。']
],t=>{
 const a=smooth(t,.04,.85),w=smooth(t,1.04,1.79),x=smooth(t,2.02,2.86),c=smooth(t,3,3.53),d=smooth(t,3.53,3.97);
 const n=2+a+w-x+c+d,X=138+n*89;
 return legend(['模板',blue],['匹配的 dNTP',teal],['错配',red])+
 line(98,103,804,103)+end(61,103,'3′')+end(838,103,'5′')+
 line(98,245,X+20,245,teal,8)+end(61,245,'5′',teal)+text(X+69,284,'3′-OH',teal,18)+
 seq(8,i=>{let u=138+i*89,b='GCTAGTCG'[i],p=[1,1,1,a,c,d,0,0][i];return text(u,148,b,blue,27)+
 fading(p,line(u,157,u,189,pale,3)+text(u+(1-p)*49,222-(1-p)*39,'CGATCAGC'[i],teal,27))})+
 fading(w*(1-x),text(494+(1-w)*53+151*x,222-(1-w)*47+x*41,'T',red,27))+
 fading(pulse(t,1.59,2.42),path('M484 159l20 24m0 -24l-20 24',red,4))+
 chip(X,308,138,t>=2&&t<3?'ε · 校读':'α · 聚合',t>=2&&t<3?violet:teal)+
 fading(pulse(t,.2,1.3),text(581,323-54*a,'PPᵢ',amber,21))+
 (t>=2&&t<3?arrow(493,368,405,368,violet):arrow(405,368,493,368,teal))+
 text(635,375,t>=2&&t<3?'3′ → 5′ 切除':'5′ → 3′ 合成',navy,20)
});

const ligSteps=e=>[
 ['接近上一个片段','沿新链的 5′ → 3′ 方向看。左侧 DNA 的 3′-OH 将接近右侧片段的 5′ 引物。'],
 [e?'顶出引物':'逐步移除引物',e?'Pol δ 继续合成，把下游片段的 5′ 端推成一条翘起的单链，称为瓣状结构。':'Pol Ⅰ 的 5′ → 3′ 外切活性从下游引物的 5′ 端逐步切除 RNA，同时聚合活性填入 DNA。'],
 [e?'切瓣后留下切口':'补到相邻片段',e?'FEN1 切下短瓣。处理后留下相邻的 3′-OH 和 5′-磷酸，二者尚未形成共价键。':'Pol Ⅰ 继续补入 DNA。两端现在已经相邻，只差一个连接骨架的磷酸二酯键。'],
 ['封闭切口','DNA 连接酶封住切口。若中间还有碱基缺失，须先由 DNA 聚合酶补齐。']
];
const ligNote=e=>e?'这里展示真核短瓣途径。较长的瓣还会用到其他核酸酶，RNase H 也可参与 RNA 去除。':'Pol Ⅰ 的小片段承担 5′ → 3′ 外切功能。Klenow 大片段保留聚合和 3′ → 5′ 校读功能。';
scene('nick','10302、10303、10306','冈崎片段的成熟与连接','引物去掉后，DNA 聚合酶和连接酶各自补什么？',ligNote(false),ligSteps(false),(t,m)=>{
 let p=smooth(t,.12,.9),u=m?smooth(t,1,2):smooth(t,1,2.52),q=smooth(t,2.05,2.65),j=smooth(t,3.32,3.8),x=280+79*p+177*u;
 return legend(['模板',blue],['DNA 片段',teal],['RNA 引物',red])+
 line(87,146,813,146)+end(52,146,'3′')+end(847,146,'5′')+
 seq(29,i=>{let xx=98+25*i;return fading(Math.max(smooth(x,xx-5,xx+8),xx>360?1:0),line(xx,153,xx,201,pale,3))})+
 line(87,209,x,209,teal,9)+end(52,209,'5′',teal)+line(548,209,813,209,teal,9)+end(847,209,'3′',teal)+
 (m?fading(1-q,path('M542 '+(209+q*33)+' Q'+(454+56*u)+' '+(209+96*u+q*33)+' '+(369+28*u)+' '+(209+112*u+q*33),red,8)):
 seq(6,i=>{let a=smooth(u,i/6,(i+1)/6);return fading(1-a,line(368+29*i+a*22,209+a*98,393+29*i+a*22,209+a*98,red,8))}))+
 bind(x,100,-38,t,-.25,m?2.22:2.8,120,m?'Pol δ':'Pol Ⅰ',teal)+
 (m?bind(536,255,70,t,1.92,2.72,98,'FEN1',red):'')+
 fading(pulse(t,2.48,3.44),text(486,269,'3′-OH',teal)+text(593,269,'5′-P',teal)+line(519,245,535,221,pale,2)+line(567,245,549,221,pale,2))+
 fading(j,line(534,209,552,209,teal,9))+
 bind(542,169,-82,t,3,3.99,155,'DNA 连接酶',violet)+
 fading(j,text(450,323,'磷酸二酯键已形成',teal,22))+
 text(450,383,m?'真核细胞 · 短瓣处理途径':'大肠杆菌 · Pol Ⅰ 缺口平移',navy,19)
},{modes:['大肠杆菌','真核细胞'],variants:[false,true].map(e=>({steps:ligSteps(e),note:ligNote(e)}))});

scene('circle','10304、10306','θ 型复制与终止','圆环上只有一个起点，两个复制叉在哪里相遇？','终止还包括补齐缺口、封口和分开相互套连的环。这里用分离的轨迹表示去连环。',[
 ['形成复制泡','在环形染色体的 oriC 处打开一个小泡，两端各形成一个复制叉。'],
 ['双向推进','两叉沿环的相反方向推进。已复制区域有两条子代双链，未复制区域仍是一条亲代双链。'],
 ['复制叉汇合','大肠杆菌的 Tus–Ter 系统会从特定方向限制复制叉。两叉在终止区附近相遇。'],
 ['分开子环','剩余缺口补齐并连接。拓扑异构酶 Ⅳ 通过双链穿越解除两条子环之间的套连。']
],t=>{
 const q=.09*smooth(t,0,1)+.67*smooth(t,1,2)+.24*smooth(t,2,3),sep=smooth(t,3.18,4),a=196*sep;
 const arc=(off,from,to,c,w,delta=0)=>path('M'+seq(89,i=>{let th=Math.PI*2*mix(from,to,i/88),k=Math.max(sep,smooth(q,.87,1),smooth(q,Math.abs(th/Math.PI),Math.abs(th/Math.PI)+.125));return (i?' L':'')+(450+delta+(127+off*k)*Math.sin(th))+' '+(213-(127+off*k)*Math.cos(th))}),c,w);
 return legend(['旧链',blue],['新链',teal],['复制叉',amber])+fading(1-smooth(q,.98,1),arc(0,q/2,1-q/2,blue,8))+
 seq(2,i=>{let s=i*2-1,dr=32*s*(1-sep);return arc(dr+6*s,-q/2,q/2,blue,6,a*s)+arc(dr-6*s,-q/2,q/2,teal,6,a*s)+
 fading(pulse(t,0,3.19),ball(450+s*127*Math.sin(q*Math.PI),213-127*Math.cos(q*Math.PI),12,amber,white))})+
 fading(1-sep,text(716,98,'起点 oriC',blue)+line(644,90,505,68,pale,2)+text(162,338,'终止区',red)+line(213,332,404,351,pale,2))+
 bind(450,214,110,t,3,4.1,132,'Topo Ⅳ')+text(450,400,q<1?'同一起点 · 两个方向':'两个子代 DNA 分子',navy)
});

scene('end','10307、10308','为什么线性 DNA 末端会缩短','去掉随从链最外侧的 RNA 引物，为什么这里补不上？','这是末端复制问题的简化模型。多数体细胞的端粒酶不足以完全补偿缩短，端粒还会受到末端加工和损伤的影响。',[
 ['补内部引物','内部引物外侧有另一段 DNA，能提供一个朝左延伸的 3′-OH。'],
 ['移除末端引物','最外侧的引物也被去掉，右端留下空位。'],
 ['缺少起始端','左边子链露出的是 5′ 端。DNA 聚合酶不能在它上面反向加核苷酸，于是留下富 G 的 3′ 突出端。'],
 ['多轮累积','再复制时，较短的那条链也要当模板。没有足够的补偿，多轮分裂后端粒逐渐变短。']
],t=>{
 const p=smooth(t,0,1),q=smooth(t,1,2),u=smooth(t,2,3);
 return legend(['富 G 链',blue],['富 C 链',teal],['RNA 引物',red])+
 line(76,120,820,120)+end(41,120,'5′')+end(858,120,'3′')+
 seq(29,i=>fading(i<25?1:1-q,line(90+25*i,126,90+25*i,176,pale,3)))+
 line(76,183,294,183,teal,8)+end(41,183,'3′',teal)+line(400-p*106,183,704,183,teal,8)+
 fading(1-p,line(298,183+57*p,400-p*102,183+57*p,red,8))+
 fading(1-q,line(711,183+65*q,820,183+65*q,red,8))+
 bind(400-p*106,229,71,t,-.1,1.17,110,'DNA Pol',teal)+
 fading(q,end(725,183,'5′',teal)+rect(744,160,84,45,'none',red,8))+
 fading(u,text(678,250,'右侧没有可用的 3′-OH',red)+arrow(740,228,774,208,red))+
 seq(3,i=>{let f=smooth(t,3+i*.28,3.3+i*.28);return fading(f,text(113,303+41*i,'第 '+(i+1)+' 轮',muted,17)+helix(193,790-116*i*f,297+41*i,10,blue,teal))})+
 fading(pulse(t,2,3.24),text(450,344,'DNA 聚合酶只能在已有的 3′-OH 上继续延伸',navy,21))
});

scene('telomerase','10307、10308','端粒酶转位与互补链回填','端粒酶究竟延长哪一股，又拿什么当模板？','端粒酶延长富 G 链的 3′ 端。人类富 C 链主要靠 CST–Pol α–引物酶回填，末端仍保留 3′ 突出端。',[
 ['RNA 模板配对','TERT 提供逆转录活性，TERC 提供 RNA 模板。模板的一段先与富 G 链的 3′ 末端配对。'],
 ['延长一次','利用酶自带的 RNA 模板，从原有 DNA 的 3′-OH 出发，合成新的一组 TTAGGG 重复序列。'],
 ['顺延转位','端粒酶松开原配对，移到新形成的末端重新对齐。跟着紫色的 RNA 模板看。'],
 ['再次延长','再合成一组重复序列后，端粒酶解离。富 G 链现在比原来更长。'],
 ['合成互补链','CST 招募 Pol α–引物酶，在靠外侧的位置起始，再沿模板朝染色体内部合成富 C 链。'],
 ['处理末端','内部切口被封闭，最外侧引物移除。最后留下适当长度的 G 链单链突出端。']
],t=>{
 const a=smooth(t,.05,.83),p=run(t,1,2),q=smooth(t,2.08,2.87),r=run(t,3,3.82),u=smooth(t,3.72,4.19),w=smooth(t,4,4.29),v=smooth(t,4.29,5.06),rem=smooth(t,5.22,5.92);
 let x=402+168*(p+r),X=402+168*q+78*(1-a+u),dy=-20*Math.sin(Math.PI*q);
 return legend(['富 G 的 DNA',blue],['端粒酶 RNA',violet],['新合成的 C 链',teal],['引物',red])+
 shift(0,33,line(69,162,402,162)+end(40,162,'5′')+end(x+26,162,'3′',blue)+
 fading(p,line(402,162,x,162,blue,7))+
 seq(18,i=>{let f=clamp(6+6*(p+r)-i);return fading(f,text(248+i*28,146-22*(1-f),'TTAGGG'[i%6],blue,21))})+
 fading(a*(1-u),shift(X,91+dy,
 rect(-96,-48,272,74,'#efe9fa',violet,18)+text(40,-19,'TERT · 逆转录酶',violet,18)+
 seq(9,i=>text(-70+28*i,17,'CCCAAUCCC'[i],violet,19))+end(-117,8,'3′',violet)+end(197,8,'5′',violet)))+
 line(69,229,301,229,teal,8)+end(40,229,'3′',teal)+
 seq(8,i=>line(81+29*i,168,81+29*i,223,pale,3))+
 fading(w*(1-rem),line(685,229+78*rem,685-w*62,229+78*rem,red,8))+
 fading(v,line(623,229,623-318*v,229,teal,8)+seq(11,i=>fading(smooth(v,i/11,(i+1)/11),line(608-28*i,168,608-28*i,222,pale,3))))+
 bind(659-352*v,281,72,t,3.94,5.18,184,'CST / Pol α',teal)+
 bind(303,276,50,t,5.02,5.84,127,'连接酶',violet)+
 fading(rem,end(648,229,'5′',teal)+text(717,301,'3′ 突出端',blue)+arrow(730,274,703,183,blue,3))+
 text(450,374,t<4?'富 G 链延长方向 →':'← 富 C 链合成方向',navy,22))
});

scene('primer','10307、10308','端粒反折能充当引物吗','只要把 3′ 末端折回来，DNA 聚合酶就能延伸吗？','图为检验自引发条件的教学模型。人端粒富 G 的 TTAGGG 重复本身不提供这种完整的反向互补配对。端粒保护性 T 环与这里的发夹结构也不同。',[
 ['标出自由端','上方是模板的一段，右侧为它自己的 3′ 末端。看清 3′-OH 在哪一头。'],
 ['折回','把末端折回后，3′-OH 虽然朝左，但还要看末端碱基能否与模板反向互补配对。'],
 ['检查引发条件','在这个人端粒重复示例中，末端不能与自己的这一段互补配对。仅靠反折不足以给聚合酶提供合适的引物端。'],
 ['回到真实机制','在人端粒中，CST–Pol α–引物酶帮助回填富 C 链。具体过程可看“端粒酶转位与互补链回填”。']
],(t,m)=>{
 const q=smooth(t,1,1.99),f=smooth(t,2,2.84),p=m?smooth(t,3.1,4):0;
 const sn=Math.sin(q*Math.PI),cs=Math.cos(q*Math.PI),xs=555+63*sn,ys=152+107*q-72*sn,xx=xs+208*cs,yy=ys+208*sn;
 return legend(['模板一侧',blue],['折回的末端',violet],['新延伸链',teal])+
 text(450,73,m?'假设存在反向互补的序列':'人端粒序列 · 仅测试反折条件',navy,20)+
 line(93,152,555,152)+end(57,152,'5′')+
 seq(12,i=>text(125+i*37,190,'TTAGGG'[i%6],blue,23))+
 path('M555 152 C'+(555+q*142)+' 152 '+(xs-99*q*cs)+' '+(ys-55*q*sn)+' '+xs+' '+ys,blue,6)+
 line(xs,ys,xx,yy,violet)+
 seq(6,i=>{let n=23+37*i;return text(xs+n*cs+30*sn,ys+n*sn+28*cs+7,(m?'CCCTAA':'TTAGGG')[i],violet,22)})+
 fading(f,seq(6,i=>{let x=532-37*i;return m?line(x,197,x,216,teal,3):path('M'+(x-6)+' 201l12 12m-12 0l12 -12',red,3)}))+
 fading(1-p,text(xx+64*cs-7*sn,yy+8+53*sn,'3′-OH',violet,19))+
 fading(p,line(347,259,347-222*p,259,teal,7)+end(347-222*p-24,259,'3′',teal)+
 seq(6,i=>fading(smooth(p,i/6,(i+1)/6),text(310-37*i,238,'CCCTAA'[i],teal,22))))+
 (m?bind(347-222*p,315,49,t,3,4.07,142,'DNA 聚合酶',teal):'')+
 fading(f,text(450,377,m?'已配对的 3′-OH 可以引发延伸':'末端未配对，不能直接引发延伸',m?teal:red,22))
},{modes:['人端粒重复','假设有互补序列'],variants:[{},{
 steps:[['标出自由端','为了看懂假设，换成一条末端具有反向互补序列的示例 DNA。这里只改变尾端序列。'],
 ['折回','把尾巴转回去，末端最后一个 A 正好与模板上的 T 配对。'],
 ['形成发夹茎','两段反向互补序列配成短双链，3′ 末端紧贴模板，朝向尚未复制的一侧。'],
 ['向左延伸','满足引发条件后，DNA 聚合酶就能利用这段配好的 3′-OH 向左延伸。新链仍按 5′ → 3′ 合成。']],
 note:'第二种条件是演示自引发所需配对的假设序列。它不能作为人端粒依赖反折回填的证据。'
}]});

const base=(x,y,b,c=blue)=>rect(x-18,y-17,36,34,c,'none',7)+text(x,y+8,b,white,21);
const pos=i=>90+60*i;
const repairBase=(seqD,show,colour=teal,wrong=()=>false)=>{const paired={A:'T',T:'A',G:'C',C:'G'};
 return line(61,289,839,289,blue,7)+end(29,289,'3′')+end(870,289,'5′')+
 end(29,163,'5′',colour)+end(870,163,'3′',colour)+
 seq(13,i=>{let x=pos(i),q=show(i);return base(x,259,paired[seqD[i]],blue)+
 fading(q,base(x,191,wrong(i)||seqD[i],wrong(i)?red:colour)+
 (wrong(i)?path('M'+(x-7)+' 216l14 16m-14 0l14 -16',red,3):line(x,213,x,238,pale,3)))})};
const cut=(x,f)=>fading(f,line(x-7,144,x+7,181,red,4)+line(x+7,144,x-7,181,red,4));
const nick=(x,f)=>fading(f,ball(x,163,10,white,red,3));
const damage='CTAGCTTGCTAGC';
const bridge=(x,y,f=1)=>fading(f,line(x+13,y,x+47,y,red,8)+line(x+13,y+12,x+47,y+12,red,6));
const ray=(x,y,t,a,c)=>{let q=smooth(t,a,a+.62);return fading(pulse(t,a,a+.79,.15),shift(x+q*74-74,y-55+q*55,path('M-56 -33L-25 -29L-31 -13L0 0',c,6)))};

const injury=[
 {s:'嘌呤脱落',start:'G',end:'AP',agent:'自发水解',step:'水解糖苷键',why:'连接嘌呤与脱氧核糖的糖苷键发生水解，碱基脱落。骨架暂时还是连续的。',effect:'AP 位点缺少碱基，不能给复制酶提供正常配对信息。可进入 BER 途径。',note:'AP 位点可以由碱基自发脱落形成，也可由 DNA 糖苷酶作用产生。'},
 {s:'氧化损伤',start:'G',end:'8-oxoG',agent:'活性氧',step:'鸟嘌呤氧化',why:'细胞代谢产生的活性氧可氧化鸟嘌呤，形成 8-氧代鸟嘌呤（8-oxoG）。',effect:'复制时，8-oxoG 有时会与 A 配对。若未能纠正，后续复制可将 G–C 碱基对变成 T–A。',note:'一种氧化产物就可能改变碱基配对偏好。损伤经过复制后才有可能成为稳定的突变。'},
 {s:'电离辐射',start:'G',end:'断裂',agent:'电离辐射',step:'骨架断裂',why:'电离辐射及其产生的自由基可破坏糖磷酸骨架。这里展示两条链上彼此接近的断点。',effect:'相邻双链断裂可使 DNA 分成两段。细胞可经同源重组或末端连接途径修复。',note:'电离辐射还可造成单链断裂和碱基损伤。双链断裂只是其中一种后果。'},
 {s:'烷基化损伤',start:'G',end:'O⁶-MeG',agent:'烷基化',step:'碱基修饰',why:'甲基进入鸟嘌呤的 O⁶ 位，形成 O⁶-甲基鸟嘌呤，改变其配对特性。',effect:'复制时它可能错误地与 T 配对。若不纠正，后续复制可将 G–C 变为 A–T。',note:'MGMT 可将该甲基转移到自身，直接恢复鸟嘌呤。图中展示未先修复的情况。'}
];
const injurySteps=i=>[['正常配对','先定位中间的 G–C 碱基对。蓝色和绿色横线代表两条糖磷酸骨架。'],[injury[i].step,injury[i].why],['可能后果',injury[i].effect]];
scene('injury','10309','DNA 损伤怎样改变配对','一个损伤一定会变成能传下去的突变吗？',injury[0].note,injurySteps(0),(t,m)=>{
 const {agent,end:label}=injury[m],a=smooth(t,1.12,1.93),p=smooth(t,2.08,2.91),breaks=m===2,delta=breaks?p*86:0;
 const part=(x,X)=>line(x,140,X,140,blue)+line(x,274,X,274,teal);
 return legend(['上方模板',blue],['互补链',teal],['损伤',red])+
 part(114-delta,496-delta)+part(496+delta,788+delta)+
 seq(7,i=>{let x=151+100*i+(i<=3?-delta:delta),b='ATCGTAA'[i],c='TAGCATT'[i],q=i===3&&!breaks?a:0;
 return fading(1-q,base(x,176,b,blue)+line(x,201,x,219,pale,3))+
 fading(1-(i===3&&!breaks&&m!==0?p:0),base(x,240,c,teal))})+
 fading(pulse(t,.84,2.12),chip(451,78,153,agent,red)+arrow(451,102,451,131,red,3))+
 (breaks?fading(a*(1-p),path('M489 123l21 25 -24 27 24 46 -21 27 21 44',red,4)):
 m===0?fading(a,ball(451,140,10,white,red,3)+text(451,188,'AP',red,22)+fading(1-p,base(451+137*a,176-70*a,'G',red))):
 fading(a,chip(451,177,90,label,red,17)+fading(p,base(451,240,m===1?'A':'T',red)+path('M445 203l12 11m-12 0l12 -11',red,3))))+
 text(450,343,t<1?'G 与 C 互补配对':t<2?agent+' → '+label:['碱基脱落后留下 AP 位点','复制时可能误配 A','双链断裂后需重新接合','复制时可能误配 T'][m],navy,22)+
 fading(p,text(450,391,['BER 可处理 AP 位点','未纠正时可能出现 G–C → T–A','同源重组可利用完整模板','未纠正时可能出现 G–C → A–T'][m],muted,19))
},{modes:injury.map(i=>i.s),variants:injury.map((item,i)=>({steps:injurySteps(i),note:item.note}))});

const mutSteps=mode=>[
 ['定位编码区','上方显示 DNA 编码链，下面是其对应的密码子分组。按每三个碱基一组来读。'],
 mode===0?['替换一个碱基','把第二组的 A 换成 T，GAG 变为 GTG。A 是嘌呤，T 是嘧啶，属于颠换。']:mode===1?['插入一个碱基','在第一个密码子之后插入一个 C，其后的每个碱基都向右移动一格。']:['缺失一个碱基','删去第二个密码子的第一个 G，后面的碱基向左补位。'],
 mode===0?['局部改变','GAG 编码谷氨酸，GTG 对应的 mRNA 密码子 GUG 编码缬氨酸。后续读框不变。']:['重新分组','三联体的分界线固定，碱基位置却改变了。下游多个密码子被重新分组，甚至可能提前遇到终止密码子。']
];
const mutNote=i=>i===0?'同类碱基间替换为转换，嘌呤和嘧啶间互换为颠换。替换也可能同义，或产生终止密码子。':'编码区插入或缺失的碱基数若为 3 的整数倍，通常不会产生移码。图中只显示部分编码序列。';
scene('mutation','10309','碱基替换与移码','替换、插入、缺失都只涉及一个碱基，为什么后果不同？',mutNote(0),mutSteps(0),(t,m)=>{
 const a=smooth(t,1,1.88),q=smooth(t,2,2.94),seq0='ATGGAGTTCGCCAAA',offset=[0,1,-1][m],seq1=['ATGGTGTTCGCCAAA','ATGCGAGTTCGCCAAA','ATGAGTTCGCCAAA'][m],X=i=>86+49*i;
 return text(452,47,'原来的读框 · DNA 编码链 5′ → 3′',navy,21)+
 seq(5,i=>rect(X(i*3)-23,71,144,53,'#e9f2fb','none',10)+text(X(i*3+1),106,seq0.slice(i*3,i*3+3),blue,24))+
 arrow(451,142,451,187,muted)+
 seq(5,i=>rect(X(i*3)-23,211,144,65,'none',i===0||(!m&&i>1)?pale:'#dd9ca5',9))+
 seq(15,i=>{let removed=(!m&&i===4)||(m===2&&i===3);return fading(removed?1-a:1,base(X(i+(i>=3?offset*a:0)),243+(removed?57*a:0),seq0[i],i>=3&&(m||i===4)&&a>.2?teal:blue))})+
 fading(a,m!==2?base(X(m?3:4),243-63*(1-a),m?'C':'T',red):'')+
 seq(5,i=>{let s=seq1.slice(i*3,i*3+3);return fading(q,text(X(i*3+1),319,s.length===3?s:s+'…',s===seq0.slice(i*3,i*3+3)?blue:red,22))})+
 text(450,378,m===0?'替换 · GAG → GTG':m===1?'插入 1 个碱基 · 下游读框改变':'缺失 1 个碱基 · 下游读框改变',navy,21)
},{modes:['替换','插入 1 个','缺失 1 个'],variants:[0,1,2].map(i=>({steps:mutSteps(i),note:mutNote(i)}))});

scene('light','10309','紫外线损伤与光复活','相邻的两个 T 被紫外线连在一起后，能直接拆开吗？','具备合适光复活酶的生物能直接逆转这种损伤。人类缺乏这种光复活途径，主要依靠核苷酸切除修复。',[
 ['形成二聚体','紫外线会让同一条链上相邻的嘧啶发生反应。观察红色横桥，它连的是同一条链上的两个 T。'],
 ['光复活酶识别','光复活酶结合环丁烷型嘧啶二聚体，将受损碱基定位到活性中心。'],
 ['吸光后解开','酶吸收蓝光等光能，借助电子转移断开异常共价连接。两个 T 恢复，各自与 A 配对。'],
 ['酶解离','恢复过程中没有切掉整段 DNA，也不用先补入新核苷酸。']
],t=>{
 const a=smooth(t,.55,.98),p=smooth(t,2.48,3.02),q=a*(1-p),s=pulse(t,.98,3.91,.63);
 return legend(['受损链',teal],['正常模板',blue],['异常共价连接',red])+
 line(61,163,839,163,teal,7)+repairBase(damage,i=>i===5||i===6?1-q:1)+
 fading(q,base(390,191,'T',red)+base(450,191,'T',red)+bridge(390,185))+
 ray(416,161,t,0,red)+fading(pulse(t,-.08,1.1),text(274,89,'紫外线',red))+
 fading(s,oval(420,128-43*(1-s),95,35,'#e9e1f5',violet,3)+text(420,136-43*(1-s),'光复活酶',violet))+
 ray(420,117,t,1.88,blue)+fading(pulse(t,1.95,2.91),text(277,73,'蓝光',blue))+
 text(450,365,t<.56?'同链相邻的两个 T':t<2.87?'环丁烷型嘧啶二聚体（CPD）':'两个 T 都保留下来',navy,22)
});

scene('ner','10309、10310','核苷酸切除修复 NER','为什么只损伤两个碱基，修复时却要整段切掉？','人类全基因组 NER 以受损区域为单位切除，实际片段常约 24～32 nt。图中缩短了片段。该途径缺陷可引起多数着色性干皮病。',[
 ['识别扭曲','以人类全基因组 NER 为例，UV-DDB、XPC 等因子识别异常，TFIIH 帮助打开局部 DNA。'],
 ['两侧切开','损伤核实后，XPF–ERCC1 在损伤 5′ 侧切开，XPG 在 3′ 侧切开。两处切口都在受损链。'],
 ['带走损伤片段','含二聚体的寡核苷酸离开。下方蓝色互补链仍完整，可以用来恢复丢失的信息。'],
 ['按模板补回','DNA 聚合酶从上游 3′-OH 向右延长。人类 NER 可由 Pol δ、ε 或 κ 等参与。'],
 ['封口','DNA 连接酶封闭末端切口，恢复糖磷酸骨架。图中为突出先后关系，分开画出部分可重叠的步骤。']
],t=>{
 const a=smooth(t,.23,.98),b=smooth(t,1.3,1.94),q=smooth(t,2,2.89),j=smooth(t,3,3.98),n=smooth(t,4.21,4.88),x=236+365*j;
 return legend(['待修复链',teal],['完好模板',blue],['二聚体',red])+
 repairBase(damage,i=>i<3||i>8?1:smooth(j,(i-3)/6,(i-2)/6))+
 line(61,163,236,163,teal,7)+line(604,163,839,163,teal,7)+
 fading(1-q,shift(-62*q,-35*a-89*q,
 line(243,163,597,163,teal,7)+
 seq(6,i=>base(pos(i+3),191,damage[i+3],i===2||i===3?red:teal))+bridge(390,185)))+
 fading(1-b,path('M236 163L243 '+(163-35*a)+'M597 '+(163-35*a)+'L604 163',teal,7))+
 bind(421,74,-45,t,-.1,1.16,172,'XPC / TFIIH')+
 bind(221,93,-48,t,.99,2.17,157,'XPF–ERCC1',red)+bind(629,93,-48,t,1.12,2.2,103,'XPG',red)+
 cut(239,pulse(t,1.3,2.37))+cut(601,pulse(t,1.61,2.56))+
 fading(j,line(236,163,x,163,teal,7))+
 bind(x,112,-43,t,2.85,4.18,132,'DNA 聚合酶',teal)+nick(602,pulse(t,3.84,4.7))+
 bind(602,107,-45,t,4.04,5.06,141,'DNA 连接酶',violet)+fading(n,line(596,163,609,163,teal,7))+
 text(450,360,t<2?'同一条链上有两个切口':t<4?'下方的正常链决定补入哪些碱基':'完整双链恢复',navy,21)
});

scene('ber','10309、10311','碱基切除修复 BER','C 脱氨成 U 后，先切碱基，还是先切断骨架？','先由糖苷酶断开碱基与糖之间的键，再由 AP 内切酶切骨架。这里展示人类短片段 BER，Pol β 在其中完成补缺。',[
 ['胞嘧啶脱氨','上方的 C 自发脱氨变成 U，下方仍是 G。U 在 DNA 中异常，尿嘧啶 DNA 糖苷酶能识别它。'],
 ['只拿走碱基','尿嘧啶 DNA 糖苷酶水解 N-糖苷键。碱基脱落，留下一处没有碱基的糖，称为 AP 位点。'],
 ['切开骨架','AP 内切酶 APE1 在 AP 位点的 5′ 一侧切断磷酸二酯键，形成可供延伸的 3′-OH。'],
 ['去残基并补 C','Pol β 能去除残留的 5′-脱氧核糖磷酸，并按对面 G 的信息补入 C。'],
 ['封口','XRCC1 等因子协助 DNA 连接酶完成封口。整段修复只需替换一个核苷酸。']
],t=>{
 const a=smooth(t,.25,.9),b=smooth(t,1.34,1.93),q=smooth(t,2.32,2.88),w=smooth(t,3.03,3.43),d=smooth(t,3.46,3.98),z=smooth(t,4.29,4.78);
 return legend(['受损链',teal],['模板',blue],['U 或 AP 位点',red])+
 repairBase('CTAGCTCGCTAGC',i=>i===6?1-a+d:1)+line(61,163,423,163,teal,7)+line(476,163,839,163,teal,7)+
 fading(1-w,line(421+q*10,163-45*w,476,163-45*w,teal,7)+fading(b,ball(450,163-45*w,11,white,red,3)))+
 fading(a*(1-b),base(450+169*b,191-122*b,'U',red))+
 fading(pulse(t,.69,1.58),path('M443 216l14 16m-14 0l14 -16',red,3))+
 bind(450,99,-45,t,.92,2.05,168,'尿嘧啶糖苷酶')+
 fading(pulse(t,1.65,2.96),text(607,118,'AP 位点',red)+arrow(558,120,470,149,red,3))+
 bind(417,93,-36,t,2.02,3.04,106,'APE1',red)+cut(424,pulse(t,2.3,3.12))+
 bind(449,99,-52,t,2.99,4.1,116,'Pol β',teal)+fading(d,line(421,163,473,163,teal,7))+
 nick(475,pulse(t,3.84,4.68))+bind(476,99,-58,t,4,5.09,142,'DNA 连接酶')+
 fading(z,line(467,163,482,163,teal,7))+
 text(450,365,t<1?'C 脱氨 → U':t<2?'糖苷酶去碱基':t<3?'AP 内切酶切骨架':t<4?'Pol β 去残基、补空缺':'恢复 C–G 配对',navy,22)
});

scene('mmr','10301、10311','复制后错配修复 MMR','逃过即时校读的错配，怎样判断应该换哪一股？','MMR 是独立于 BER 的修复途径，还能处理小插入或缺失形成的环。遗传性 MMR 缺陷与林奇综合征有关。',[
 ['识别错配','这里模拟人类复制后的 T–G 错配。MSH2 和 MSH6 组成的 MutSα 先识别错误配对。'],
 ['确定新生链','MutLα 等借助 PCNA 和新生链上的断续信号区分两股链。图中沿用一个位于错配上游的切口。'],
 ['从切口切过错配','在这条途径中，EXO1 从 5′ 切口开始，沿着新生链切除包括错误 T 在内的一段。'],
 ['合成并连接','Pol δ 等依据亲代模板补回正确片段。DNA 连接酶再封住剩下的切口。']
],t=>{
 const a=run(t,2,2.86),b=run(t,3,3.63),q=smooth(t,3.75,3.95);
 return legend(['新生链',teal],['亲代模板',blue],['错配',red])+
 repairBase('CTAGCTCGCTAGC',i=>i<3||i>8?1:1-smooth(a,(i-3)/6,(i-2)/6)+smooth(b,(i-3)/6,(i-2)/6),teal,i=>i===6&&t<3?'T':null)+
 line(61,163,234,163,teal,7)+line(245+a*360,163,839,163,teal,7)+fading(b,line(234,163,597*b+234*(1-b),163,teal,7))+
 fading(q,line(594,163,609,163,teal,7))+nick(239,pulse(t,.79,2.36))+
 bind(450,116,-64,t,0,2.29,165,'MSH2 / MSH6')+
 bind(240,91,-68,t,.92,2.21,180,'MutLα / PCNA',amber)+
 bind(249+360*a,126,-37,t,2.11,3.06,104,'EXO1',red)+
 bind(242+358*b,115,-51,t,2.99,3.68,111,'Pol δ',teal)+bind(602,115,-53,t,3.58,4.13,119,'连接酶')+
 text(450,360,t<1?'两个碱基本身都正常，但配对有误':t<2?'用新生链上的信号确定修复方向':t<3?'5′ → 3′ 切除一段新生链':'以亲代链为准恢复 C–G',navy,21)
});

scene('hr','10311','同源重组修复双链断裂','两条链一起断了，还能从哪里找回缺失的信息？','以 S/G₂ 期姐妹染色单体之间的合成依赖性链退火（SDSA）为例。用完整同源序列作模板，可恢复受损区域。',[
 ['断端切除','两条 DNA 链都发生断裂。断端加工主要从 5′ 端回切，于是留下两段 3′ 单链尾。'],
 ['搜索同源序列','RAD51 在单链尾上组装，帮助它在完整姐妹染色单体中搜索能配对的同源序列。'],
 ['链侵入','一段 3′ 尾与姐妹双链中互补的一股配对，把原来配对的一股挤开，形成 D 环。'],
 ['复制缺失信息','DNA 聚合酶从侵入链的 3′-OH 开始延长，越过原先的断裂位置。'],
 ['退出并退火','新延伸的链离开供体双链，回到断裂位置，与另一侧的单链尾互补配对。'],
 ['填补并连接','剩余空隙被补齐，连接酶封口。姐妹 DNA 保持完整，两份 DNA 的外侧部分没有交换。']
],t=>{
 const a=smooth(t,.05,.93),b=smooth(t,1,1.9),q=smooth(t,2,2.9)*(1-smooth(t,4,4.89)),j=smooth(t,3,3.99),p=smooth(t,5,5.74),n=smooth(t,5.7,5.99);
 let u=382-133*a+265*p,v=512+133*a-71*p,y=113+168*q,x=382+190*j;
 return legend(['受损 DNA',blue],['姐妹 DNA',violet],['重新合成',teal])+
 text(145,76,'受损染色单体',blue,18)+text(130,395,'完整供体',violet,18)+
 line(68,326,831,326,violet)+path('M68 292H211 Q253 292 287 '+(292-55*q)+' Q317 '+(292-73*q)+' 378 '+(292-73*q)+' H560 Q611 '+(292-71*q)+' 662 292H831',violet,7)+
 seq(32,i=>{let x=77+i*24;return fading(x<235||x>656?1:1-q,line(x,296,x,322,pale,3))})+
 path('M68 113H177 C266 113 231 '+y+' 315 '+y+' H382',blue,7)+
 line(68,161,382-133*a,161,blue,7)+line(512,161,831,161,blue,7)+line(512+133*a,113,831,113,blue,7)+
 fading(j,line(382,y,x,y,teal,7))+fading(p,line(249,161,u,161,teal,7)+line(645,113,v,113,teal,7))+
 end(41,113,'5′')+end(41,161,'3′')+end(864,113,'3′')+end(864,161,'5′')+
 fading(1-p,end(x+23,y,'3′',teal)+end(488,161,'3′',blue))+
 fading(1-a,path('M411 95L445 127L414 135L450 175',red,5))+
 fading(b*(1-smooth(t,2.38,2.98)),seq(5,i=>ball(294+i*21,y-14,15,amber,white))+chip(338,y-51,110,'RAD51',amber))+
 fading(q,seq(11,i=>fading(smooth(x,312+i*24,330+i*24),line(313+i*24,287,313+i*24,320,pale,3))))+
 bind(x,368,40,t,2.83,4.12,145,'DNA 聚合酶',teal)+bind(546,64,-20,t,5.45,6.14,115,'连接酶')+
 fading(n,line(565,113,583,113,teal,7))+fading(q,text(461,200,'D 环',violet))
});

scene('sos','10311','细菌 SOS 应答与跨损伤合成','复制叉卡住时，为什么继续复制反而可能增加突变？','SOS 也会上调准确修复途径。图中只追踪损伤持续存在时的跨损伤合成。跨过去后，模板损伤仍可能存在。',[
 ['高保真复制受阻','以大肠杆菌为例，复制型 Pol Ⅲ 在受损模板前停住，暴露的单链 DNA 增加。'],
 ['单链激活 RecA','RecA 在单链 DNA 上聚集，形成活性核蛋白丝。'],
 ['解除转录抑制','活化的 RecA 促进阻遏蛋白 LexA 自切，许多 SOS 基因的转录抑制随之解除。'],
 ['跨过受损位点','持续损伤时，可启用 Pol Ⅴ 等跨损伤聚合酶。它们容纳受损模板，插入碱基时更容易出错。'],
 ['恢复常规复制','跨过阻碍后，复制型聚合酶可以继续延长。若错误未获纠正，后续复制就可能把它固定为突变。']
],t=>{
 const p=smooth(t,.04,.81),a=smooth(t,1,1.94),b=smooth(t,2,2.84),q=smooth(t,3.18,3.94),r=smooth(t,4.16,5),x=220+138*p+213*q+233*r;
 return legend(['亲代模板',blue],['新生链',teal],['受损位点',red],['RecA',amber])+
 line(79,122,820,122)+line(79,178,x,178,teal,8)+end(47,122,'3′')+end(47,178,'5′',teal)+
 seq(30,i=>fading(smooth(x,97+24*i,115+24*i),line(98+i*24,127,98+i*24,172,pale,3)))+
 path('M409 122l17 -21 17 21 -17 21Z',red,3,'#f9b5bb')+
 seq(8,i=>{let u=smooth(t,1+i*.076,1.28+i*.076)*(1-smooth(t,2.72+i*.06,3.04+i*.06));return fading(u,ball(506+i*35,122-(1-u)*46,18,amber,white))})+
 bind(x,223,41,t,-.25,1.32,107,'Pol Ⅲ',teal)+bind(x,223,41,t,2.93,4.11,107,'Pol Ⅴ',red)+bind(x,223,41,t,3.98,5.31,107,'Pol Ⅲ',teal)+
 fading(smooth(q,.31,.45),ball(426,178,13,red,white)+text(426,184,'?',white,17))+
 helix(165,728,333,13)+rect(421,315,198,36,'#dbf2ed',teal,6)+text(520,341,'SOS 应答基因',teal,19)+
 fading(1-b,chip(349,333,106,'LexA',violet))+
 fading(b*(1-q),seq(2,i=>ball(349+(2*i-1)*62*b,333-58*b,15,violet)))+
 fading(a*(1-b),path('M622 156Q605 286 374 307',amber,3,'none','stroke-dasharray="6 8"')+arrow(392,304,376,307,amber,3))+
 fading(b,arrow(434,381,426+219*b,381,teal)+text(751,388,'转录增强',teal,19))
});

})();
