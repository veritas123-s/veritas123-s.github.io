(()=>{
const {txt,rect,circ,line,path,arrow,group:g,phase:p,box,ellipse,C}=Art;
const {blue:B,teal:T,red:R,ink:N,muted:M,gold:O,purple:V,light:L}=C;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
lesson({id:'lineage',ch:101,code:'10101、10102',title:'变异发生在哪一代细胞',question:'为什么有的变异遍及全身，有的只在一部分细胞里？',modes:['配子中已有','卵裂期新发','体细胞新发'],
steps:[['从受精开始','假设只追踪一个核基因位点。两个配子结合成为合子，细胞中的红点代表有变异。'],['跟踪细胞谱系','遗传信息随细胞分裂传给子细胞。改变变异出现的时间，就会改变受影响的细胞范围。'],['比较后代细胞','配子带来的变异可分布到全身。发育过程中后出现的变异只传给其后代细胞，可能形成嵌合。']],
note:'若变异仅限于体细胞，通常不会通过配子传递。遗传性、家族聚集和出生时就出现是三个不同的判断角度。',
draw(t,m){
let u=p(t,0,.85),s=txt(100,54,'配子',19,M)+txt(277,54,'合子',19,M)+txt(601,54,'分裂、分化',19,M)+txt(834,54,'细胞谱系',19,M);
const cell=(x,y,r,has)=>circ(x,y,r,has?'#fce7e7':'#e1f3f1',has?R:T,2)+circ(x-3,y,r*.46,has?R:T)+circ(x-6,y-3,r*.16,'white');
s+=many(2,i=>g(cell(95+180*u,228+(i?82:-82)*(1-u),22,m===0&&i===0),1-p(t,.7,1)));
for(let level=3;level>=0;level--)for(let i=0;i<2**level;i++){
let w=314/2**level,y=74+w*(i+.5),x=275+level*186,py=74+w*2*(Math.floor(i/2)+.5),v=p(t,.76+level*.49,1.12+level*.57),has=!m||m===1&&level>0&&i<2**(level-1)||m===2&&level===3&&i===4;
if(level)s+=line(x-186,py,x-186+186*v,py+(y-py)*v,L,4);
s+=g(cell(x-(level?186*(1-v):0),level?py+(y-py)*v:y,34-6*level,has),v)}
return s+box(166,422,628,41,['合子携带 → 各条谱系均可携带','早期分支发生 → 部分谱系携带','较晚才发生 → 只影响局部细胞'][m],N)
}});
lesson({id:'genome-map',ch:102,code:'10201、10202',title:'从序列片段到基因组坐标',question:'一串短序列，怎样对应到染色体上的一个位置？',
steps:[['获得读段','图中用只含 18 个碱基的片段演示。不同读段覆盖了部分相同区域。'],['按重叠拼接','让相同碱基上下对齐，用重叠区域推断相邻片段的位置，得到较长的连续序列。'],['找到差异','把个体的读段与参考序列比对。许多读段都支持同一处差异，才更有理由把它作为候选变异。'],['注释位置','结合基因组坐标与注释，判断它位于外显子、内含子还是调控区，之后再评估生物学意义。']],
note:'拼接强调读段之间的重叠，比对强调读段与参考序列的位置关系。发现序列不同并不能单独判定致病性。',
draw(t){let a=p(t,.1,1),b=p(t,1,2),c=p(t,2,3),d=p(t,3,4),seq='CTACGATGACTTGACTGA',s=txt(169,56,'参考序列',18,M)+txt(724,56,'个体读段与参考序列比对',18,B);
let strip=(start,n,x,y,individual)=>many(n,i=>{let k=i+start,z=individual&&k===8&&c>.25;return box(x+i*39,y,35,35,z?'G':seq[k],z?R:individual?T:B,'white',19)});
s+=strip(0,18,132,77,false);
for(let i=0;i<3;i++)s+=g(strip(i*4,10,158+((i%2)*181)*(1-b)+(i*156-26)*b,153+55*i,true),p(a,.18*i,.64+.18*i));
return s+g(rect(439,70,45,238,'none',6,R,3)+txt(462,336,'A → G',20,R),c)+g(line(129,382,830,382,M,3)+box(150,364,141,37,'外显子 1',B)+box(399,364,171,37,'外显子 2',T)+box(711,364,105,37,'外显子 3',B)+arrow(462,342,462,363,R)+txt(480,447,'图中候选变异落在第二个外显子内',21,T),d)
}});
})();
