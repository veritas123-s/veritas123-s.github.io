# 医学遗传与胚胎发育 · 过程动画图谱

[进入动画图谱](https://veritas123-s.github.io/genetics/) · [下载离线版](https://veritas123-s.github.io/genetics/genetics-offline.html) · [复制叉](https://veritas123-s.github.io/genetics/#dna-fork) · [原肠胚](https://veritas123-s.github.io/genetics/#gastrulation) · [双轨翻译](https://veritas123-s.github.io/genetics/#translation) · [乳糖操纵子](https://veritas123-s.github.io/genetics/#lac)

按教学大纲整理为 15 章、201 节，对应 141 个大纲编号。一个过程可对应多个编号，同一节的不同演示条件合并计数。名词、疾病表现与其他静态条目按需在相关动画中解释。

在目录搜索编号、分子名或阶段。使用空格切换播放状态，方向键逐步查看，拖动进度条定位中间画面。切换条件可对照同一过程。普通动画可打印分步图，操纵子与翻译对照页使用各自的播放控件。进度与收藏只存于本机浏览器。

## 本地使用和构建

离线使用时，下载并用浏览器打开 `genetics-offline.html` 即可。分模块版本以 `index.html` 为入口，无需安装前端依赖。使用 Python 3.10+ 与 Node.js 18+ 执行 `python build.py` 可检查所有动画情景，重新生成离线版与下方目录。

图形比例、时间和计算例子为教学示意。内容用于课程复习，不作为诊疗依据。参考资料可在页面右上角查看。

## 章节索引

| 章节 | 动画节数 |
| --- | ---: |
| 101　[遗传与疾病](https://veritas123-s.github.io/genetics/#lineage) | 1 |
| 102　[人类基因组](https://veritas123-s.github.io/genetics/#genome-map) | 1 |
| 103　[DNA 复制与修复](https://veritas123-s.github.io/genetics/#dna-flow) | 21 |
| 104　[转录与 RNA 加工](https://veritas123-s.github.io/genetics/#rna-template) | 25 |
| 105　[蛋白质翻译](https://veritas123-s.github.io/genetics/#reading-frame) | 13 |
| 106　[基因表达调控](https://veritas123-s.github.io/genetics/#expression) | 13 |
| 107　[人类胚胎早期发育](https://veritas123-s.github.io/genetics/#spermatogenesis) | 26 |
| 108　[染色体与染色体病](https://veritas123-s.github.io/genetics/#karyotype) | 13 |
| 109　[单基因遗传](https://veritas123-s.github.io/genetics/#pedigree-drawing) | 16 |
| 110　[多基因遗传](https://veritas123-s.github.io/genetics/#polygenic-sum) | 7 |
| 111　[群体遗传](https://veritas123-s.github.io/genetics/#allele-count) | 11 |
| 113　[线粒体遗传](https://veritas123-s.github.io/genetics/#mt-replication) | 10 |
| 115　[表观遗传](https://veritas123-s.github.io/genetics/#cpg-copy) | 13 |
| 114　[肿瘤遗传](https://veritas123-s.github.io/genetics/#onc-ras) | 14 |
| 116　[临床遗传](https://veritas123-s.github.io/genetics/#test-window) | 17 |

## 101　遗传与疾病

| 大纲编号 | 点击播放 |
| --- | --- |
| 10101、10102 | [变异发生在哪一代细胞](https://veritas123-s.github.io/genetics/#lineage) |

## 102　人类基因组

| 大纲编号 | 点击播放 |
| --- | --- |
| 10201、10202 | [从序列片段到基因组坐标](https://veritas123-s.github.io/genetics/#genome-map) |

## 103　DNA 复制与修复

| 大纲编号 | 点击播放 |
| --- | --- |
| 10301 | [遗传信息如何传递](https://veritas123-s.github.io/genetics/#dna-flow) |
| 10301 | [半保留复制](https://veritas123-s.github.io/genetics/#dna-semi) |
| 10302、10304 | [大肠杆菌复制起始](https://veritas123-s.github.io/genetics/#dna-oric) |
| 10302 | [Pol Ⅲ 全酶装配](https://veritas123-s.github.io/genetics/#dna-clamp) |
| 10302 | [拓扑异构酶的三种动作](https://veritas123-s.github.io/genetics/#dna-topo) |
| 10303、10304、10305 | [真核染色体的多个复制起点](https://veritas123-s.github.io/genetics/#dna-euk) |
| 10301、10302、10303、10305 | [复制叉与冈崎片段](https://veritas123-s.github.io/genetics/#dna-fork) |
| 10301、10302、10305 | [聚合、错配与即时校读](https://veritas123-s.github.io/genetics/#dna-proofreading) |
| 10302、10303、10306 | [冈崎片段的成熟与连接](https://veritas123-s.github.io/genetics/#dna-nick) |
| 10304、10306 | [θ 型复制与终止](https://veritas123-s.github.io/genetics/#dna-circle) |
| 10307、10308 | [为什么线性 DNA 末端会缩短](https://veritas123-s.github.io/genetics/#dna-end) |
| 10307、10308 | [端粒酶转位与互补链回填](https://veritas123-s.github.io/genetics/#dna-telomerase) |
| 10307、10308 | [端粒反折能充当引物吗](https://veritas123-s.github.io/genetics/#dna-primer) |
| 10309 | [DNA 损伤怎样改变配对](https://veritas123-s.github.io/genetics/#dna-injury) |
| 10309 | [碱基替换与移码](https://veritas123-s.github.io/genetics/#dna-mutation) |
| 10309 | [紫外线损伤与光复活](https://veritas123-s.github.io/genetics/#dna-light) |
| 10309、10310 | [核苷酸切除修复 NER](https://veritas123-s.github.io/genetics/#dna-ner) |
| 10309、10311 | [碱基切除修复 BER](https://veritas123-s.github.io/genetics/#dna-ber) |
| 10301、10311 | [复制后错配修复 MMR](https://veritas123-s.github.io/genetics/#dna-mmr) |
| 10311 | [同源重组修复双链断裂](https://veritas123-s.github.io/genetics/#dna-hr) |
| 10311 | [细菌 SOS 应答与跨损伤合成](https://veritas123-s.github.io/genetics/#dna-sos) |

## 104　转录与 RNA 加工

| 大纲编号 | 点击播放 |
| --- | --- |
| 10401 | [哪一股 DNA 作模板](https://veritas123-s.github.io/genetics/#rna-template) |
| 10401、10404 | [NTP 如何逐个配对](https://veritas123-s.github.io/genetics/#rna-pairing) |
| 10402.1、10404 | [从亚基到全酶](https://veritas123-s.github.io/genetics/#rna-holo) |
| 10404、10401 | [第一个磷酸二酯键](https://veritas123-s.github.io/genetics/#rna-start) |
| 10404 | [转录泡移动与扭转应力](https://veritas123-s.github.io/genetics/#rna-torsion) |
| 10404 | [同一模板的多轮转录](https://veritas123-s.github.io/genetics/#rna-tandem) |
| 10403、10404、10410.1 | [一条 RNA 如何产生多种蛋白](https://veritas123-s.github.io/genetics/#rna-operon) |
| 10404 | [细菌的两种转录终止](https://veritas123-s.github.io/genetics/#rna-terminate) |
| 10402.2 | [核内三类 RNA 聚合酶](https://veritas123-s.github.io/genetics/#rna-pols) |
| 10405、10406 | [Pol II 如何到达起始点](https://veritas123-s.github.io/genetics/#rna-pic) |
| 10406 | [拼板理论与组合调控](https://veritas123-s.github.io/genetics/#rna-combinations) |
| 10406、10408 | [切完 RNA，转录还没停](https://veritas123-s.github.io/genetics/#rna-pol-escape) |
| 10407 | [三种转录抑制剂](https://veritas123-s.github.io/genetics/#rna-inhibit) |
| 10406、10408、10409 | [成熟 mRNA 从细胞核到胞质](https://veritas123-s.github.io/genetics/#rna-export) |
| 10408 | [5′ 加帽的三磷酸桥](https://veritas123-s.github.io/genetics/#rna-cap) |
| 10408、10406 | [3′ 端剪切与加尾](https://veritas123-s.github.io/genetics/#rna-tail) |
| 10408、10409 | [剪接体与两次转酯](https://veritas123-s.github.io/genetics/#rna-splice) |
| 10408 | [把一个 C 编辑成 U](https://veritas123-s.github.io/genetics/#rna-editing) |
| 10408 | [RNA 编辑中的插入与删除](https://veritas123-s.github.io/genetics/#rna-indel-edit) |
| 10410.1 | [细菌的 rRNA 和 tRNA 加工](https://veritas123-s.github.io/genetics/#rna-bacterial-processing) |
| 10410.2、10411 | [从前体到成熟 tRNA](https://veritas123-s.github.io/genetics/#rna-trna) |
| 10410.2、10402.2 | [核仁中的 rRNA 加工](https://veritas123-s.github.io/genetics/#rna-rrna) |
| 10411 | [RNA 自己也能催化](https://veritas123-s.github.io/genetics/#rna-ribozyme) |
| 10411 | [mRNA 的周转与质量监控](https://veritas123-s.github.io/genetics/#rna-decay) |
| 10412 | [逆转录的三种酶活性](https://veritas123-s.github.io/genetics/#rna-reverse) |

## 105　蛋白质翻译

| 大纲编号 | 点击播放 |
| --- | --- |
| 10501 | [阅读框与移码](https://veritas123-s.github.io/genetics/#reading-frame) |
| 10501 | [简并性与摆动配对](https://veritas123-s.github.io/genetics/#wobble) |
| 10502 | [氨基酸活化与 tRNA 装载](https://veritas123-s.github.io/genetics/#charging) |
| 10502 | [合成酶怎样校正错装](https://veritas123-s.github.io/genetics/#synthetase-proofreading) |
| 10501、10502、10503、10505 | [翻译全程 · 双轨对照](https://veritas123-s.github.io/genetics/#translation) |
| 10503、10505 | [多核糖体与合成方向](https://veritas123-s.github.io/genetics/#polysome) |
| 10506 | [分泌蛋白怎样进入内质网](https://veritas123-s.github.io/genetics/#secretory) |
| 10506 | [胰岛素的剪切与成熟](https://veritas123-s.github.io/genetics/#insulin) |
| 10506 | [伴侣蛋白与肽链折叠](https://veritas123-s.github.io/genetics/#chaperonin) |
| 10506 | [PDI 和 PPIase 分别改什么](https://veritas123-s.github.io/genetics/#isomerase) |
| 10506、10610 | [末端加工、修饰与亚基装配](https://veritas123-s.github.io/genetics/#protein-maturation) |
| 10508、10509 | [翻译受阻的不同位置](https://veritas123-s.github.io/genetics/#translation-block) |
| 10508、10309 | [一个碱基怎样改变红细胞](https://veritas123-s.github.io/genetics/#sickle-cell) |

## 106　基因表达调控

| 大纲编号 | 点击播放 |
| --- | --- |
| 10601、10604 | [同一基因，不同表达量](https://veritas123-s.github.io/genetics/#expression) |
| 10602 | [乳糖操纵子](https://veritas123-s.github.io/genetics/#lac) |
| 10602 | [色氨酸操纵子](https://veritas123-s.github.io/genetics/#trp) |
| 10602 | [细菌怎样控制翻译起始](https://veritas123-s.github.io/genetics/#bacterial-control) |
| 10602 | [同义密码子与翻译速度](https://veritas123-s.github.io/genetics/#codon-speed) |
| 10604、10605、10606、10607、10610 | [远处的增强子怎样接近启动子](https://veritas123-s.github.io/genetics/#enhancer-loop) |
| 10607、10608 | [四种 DNA 结合结构](https://veritas123-s.github.io/genetics/#tf-domain) |
| 10604、10605、10606、10610 | [信号怎样传到反应元件](https://veritas123-s.github.io/genetics/#hormone-response) |
| 10610、10408 | [选择性剪接](https://veritas123-s.github.io/genetics/#splice-choice) |
| 10610、11501 | [小 RNA 介导的基因沉默](https://veritas123-s.github.io/genetics/#rna-brakes) |
| 10610、10509 | [翻译起始因子与 RNA 降解](https://veritas123-s.github.io/genetics/#initiation-control) |
| 10601、10610 | [泛素标记与蛋白质降解](https://veritas123-s.github.io/genetics/#protein-turnover) |
| 10610、11501 | [RNA 结合蛋白与长链非编码 RNA](https://veritas123-s.github.io/genetics/#lncrna-translation) |

## 107　人类胚胎早期发育

| 大纲编号 | 点击播放 |
| --- | --- |
| 10701 | [精子的发生与成熟](https://veritas123-s.github.io/genetics/#spermatogenesis) |
| 10701 | [卵泡腔、卵丘与放射冠](https://veritas123-s.github.io/genetics/#follicle-growth) |
| 10701 | [卵子发生与两次减数分裂停顿](https://veritas123-s.github.io/genetics/#oogenesis) |
| 10711、10702 | [获能、顶体反应与受精](https://veritas123-s.github.io/genetics/#fertilization) |
| 10703 | [卵裂与桑椹胚](https://veritas123-s.github.io/genetics/#cleavage) |
| 10704、10705 | [胚泡形成与孵出](https://veritas123-s.github.io/genetics/#blastocyst) |
| 10705、10712.1 | [胚泡植入与滋养层分化](https://veritas123-s.github.io/genetics/#implantation) |
| 10705 | [从受精部位到植入部位](https://veritas123-s.github.io/genetics/#implantation-sites) |
| 10706、10713、10709 | [蜕膜分区与胎盘形成](https://veritas123-s.github.io/genetics/#decidua) |
| 10707.1 | [二胚层胚盘、两腔与体蒂](https://veritas123-s.github.io/genetics/#bilaminar-disc) |
| 10707.2 | [原条、原结与脊索的定位](https://veritas123-s.github.io/genetics/#primitive-streak) |
| 10707.2 | [原肠胚形成与三胚层](https://veritas123-s.github.io/genetics/#gastrulation) |
| 10708 | [神经板卷成神经管](https://veritas123-s.github.io/genetics/#neurulation) |
| 10708 | [神经孔闭合与脑泡形成](https://veritas123-s.github.io/genetics/#neuropores) |
| 10708 | [中胚层分区与胚内体腔](https://veritas123-s.github.io/genetics/#mesoderm) |
| 10708 | [体节分割与三条分化路径](https://veritas123-s.github.io/genetics/#somites) |
| 10708 | [头尾褶、侧褶与原始消化管](https://veritas123-s.github.io/genetics/#embryo-folding) |
| 10713 | [卵黄囊血岛与原始生殖细胞迁移](https://veritas123-s.github.io/genetics/#yolk-sac) |
| 10707.2、10713 | [尿囊、体蒂与脐带形成](https://veritas123-s.github.io/genetics/#umbilical-cord) |
| 10712.2、10709、10713 | [初级、次级与三级绒毛](https://veritas123-s.github.io/genetics/#chorionic-villi) |
| 10709、10713 | [胎盘里的两套血液循环](https://veritas123-s.github.io/genetics/#placenta-circulation) |
| 10709 | [胎盘膜交换与胎盘激素](https://veritas123-s.github.io/genetics/#placental-barrier) |
| 10713、10709 | [滋养层与绒毛的异常变化](https://veritas123-s.github.io/genetics/#trophoblast-changes) |
| 10713 | [羊水的来源与去路](https://veritas123-s.github.io/genetics/#amniotic-fluid) |
| 10714 | [双卵、单卵与联体双胎](https://veritas123-s.github.io/genetics/#twinning) |
| 10710 | [发育阶段与致畸敏感期](https://veritas123-s.github.io/genetics/#sensitive-period) |

## 108　染色体与染色体病

| 大纲编号 | 点击播放 |
| --- | --- |
| 10807、10808、10801、10802 | [从一个细胞到一张核型图](https://veritas123-s.github.io/genetics/#karyotype) |
| 10808、20803、20809、10815 | [从着丝粒读到 6p21.3](https://veritas123-s.github.io/genetics/#read-band) |
| 10816、10812、10806 | [FISH 定位与 CGH 剂量比较](https://veritas123-s.github.io/genetics/#cyto-probes) |
| 20804、10817、10805、10818、10806 | [减数分裂不分离](https://veritas123-s.github.io/genetics/#meiotic-segregation) |
| 20804、10817 | [整套增加和单条增减](https://veritas123-s.github.io/genetics/#whole-genomes) |
| 20804、10817、10806、10805 | [卵裂异常与染色体嵌合](https://veritas123-s.github.io/genetics/#postzygotic-lines) |
| 20804、20809、10805、10817 | [缺失、重复与倒位](https://veritas123-s.github.io/genetics/#segment-edits) |
| 20804、10816、20809 | [不等交换、姐妹互换与易位](https://veritas123-s.github.io/genetics/#segment-exchange) |
| 20804、20809、10805、10806 | [环形、等臂和罗伯逊易位](https://veritas123-s.github.io/genetics/#centromere-rearrange) |
| 10811、10806、10903 | [X 失活与显示杂合子](https://veritas123-s.github.io/genetics/#x-silencing) |
| 10813、10814、10820 | [性发育中的三种不同变化](https://veritas123-s.github.io/genetics/#endocrine-branches) |
| 10810、10805、10818、20804 | [46 条也可能有三份 21q](https://veritas123-s.github.io/genetics/#trisomy-dosage) |
| 10820、20804 | [SRY 怎样随 X 进入合子](https://veritas123-s.github.io/genetics/#sry-exchange) |

## 109　单基因遗传

| 大纲编号 | 点击播放 |
| --- | --- |
| 20901、10902 | [从先证者向上追家系](https://veritas123-s.github.io/genetics/#pedigree-drawing) |
| 10902、10905、20901 | [常染色体显性 AD](https://veritas123-s.github.io/genetics/#cross-ad) |
| 10902、10905、20901 | [常染色体隐性 AR](https://veritas123-s.github.io/genetics/#cross-ar) |
| 10902、10905、20901 | [X 连锁显性 XD](https://veritas123-s.github.io/genetics/#cross-xd) |
| 10902、10905、20901 | [X 连锁隐性 XR](https://veritas123-s.github.io/genetics/#cross-xr) |
| 10902、10905、20901 | [Y 连锁传递](https://veritas123-s.github.io/genetics/#cross-yline) |
| 10902、10903 | [为什么未受累同胞中有 2/3 携带？](https://veritas123-s.github.io/genetics/#carrier-conditioned) |
| 10907、20901 | [先证者法校正](https://veritas123-s.github.io/genetics/#weinberg-correction) |
| 10903、10907 | [外显率、表现度与延迟显性](https://veritas123-s.github.io/genetics/#penetrance) |
| 10903、10905、10907 | [重复扩增与遗传早现](https://veritas123-s.github.io/genetics/#anticipation) |
| 10903、10902 | [共同祖先与隐性变异](https://veritas123-s.github.io/genetics/#kinship-path) |
| 10903、10907、20901 | [生殖系嵌合与新发变异](https://veritas123-s.github.io/genetics/#germline-mosaic) |
| 10903、10904、10905、20901 | [多效性、异质性与拟表型](https://veritas123-s.github.io/genetics/#genotype-phenotype) |
| 10903、10907、20901 | [不完全显性与共显性](https://veritas123-s.github.io/genetics/#heterozygous-expression) |
| 10903 | [同一常染色体变异，不同的表达](https://veritas123-s.github.io/genetics/#sex-influenced) |
| 20901、10903 | [变异怎样改变蛋白功能](https://veritas123-s.github.io/genetics/#allele-function) |

## 110　多基因遗传

| 大纲编号 | 点击播放 |
| --- | --- |
| 11005、11006 | [血压为什么呈连续分布](https://veritas123-s.github.io/genetics/#polygenic-sum) |
| 11001、11003 | [从易感性到发病阈值](https://veritas123-s.github.io/genetics/#liability) |
| 21002 | [Falconer 法估计遗传度](https://veritas123-s.github.io/genetics/#falconer) |
| 21002 | [Holzinger 双生子法](https://veritas123-s.github.io/genetics/#holzinger) |
| 11003、21004 | [家族聚集与再发风险](https://veritas123-s.github.io/genetics/#edwards) |
| 11007、11008 | [家系连锁与候选区间](https://veritas123-s.github.io/genetics/#linkage-map) |
| 11007、11008 | [GWAS 与连锁不平衡](https://veritas123-s.github.io/genetics/#gwas-ld) |

## 111　群体遗传

| 大纲编号 | 点击播放 |
| --- | --- |
| 21101、11102 | [从个体计数到等位基因频率](https://veritas123-s.github.io/genetics/#allele-count) |
| 21101、11102 | [随机结合怎样得到 p²、2pq、q²](https://veritas123-s.github.io/genetics/#hwe) |
| 21101、11102 | [由患病率反推基因频率](https://veritas123-s.github.io/genetics/#hwe-disease) |
| 11102、21101 | [ABO 复等位基因的频率换算](https://veritas123-s.github.io/genetics/#abo-hwe) |
| 21101 | [从尝味假设到卡方检验](https://veritas123-s.github.io/genetics/#ptc-test) |
| 21101、11103 | [近交系数与隐性纯合](https://veritas123-s.github.io/genetics/#autozygosity) |
| 11103 | [非随机婚配如何改变杂合率](https://veritas123-s.github.io/genetics/#nonrandom-mating) |
| 11103 | [突变和迁移怎样改变 q](https://veritas123-s.github.io/genetics/#mutation-flow) |
| 11103 | [奠基者效应与遗传漂变](https://veritas123-s.github.io/genetics/#founder-drift) |
| 11103 | [适合度、选择系数与杂合子优势](https://veritas123-s.github.io/genetics/#selection) |
| 11103、11104 | [隐性等位基因为何长期留存](https://veritas123-s.github.io/genetics/#recessive-selection) |

## 113　线粒体遗传

| 大纲编号 | 点击播放 |
| --- | --- |
| 11307 | [环状 mtDNA 的异步复制](https://veritas123-s.github.io/genetics/#mt-replication) |
| 11307 | [电子传递与氧化磷酸化](https://veritas123-s.github.io/genetics/#oxidative-phosphorylation) |
| 11301、11302 | [mtDNA 的母系传递](https://veritas123-s.github.io/genetics/#maternal-inheritance) |
| 11301、11302 | [异质性与遗传瓶颈](https://veritas123-s.github.io/genetics/#mt-bottleneck) |
| 11301、11302 | [异质性、组织分配与阈值效应](https://veritas123-s.github.io/genetics/#mt-threshold) |
| 11303 | [LHON 与中央视力受损](https://veritas123-s.github.io/genetics/#lhon) |
| 11308 | [大片段缺失与 KSS](https://veritas123-s.github.io/genetics/#mt-deletion) |
| 11304、11306 | [同一变异为何关联 MELAS 和 MIDD](https://veritas123-s.github.io/genetics/#mt-trna) |
| 11305 | [核编码蛋白怎样进入线粒体](https://veritas123-s.github.io/genetics/#matrix-import) |
| 11305 | [CACT 和 ANT 的跨膜交换](https://veritas123-s.github.io/genetics/#mitochondrial-carriers) |

## 115　表观遗传

| 大纲编号 | 点击播放 |
| --- | --- |
| 11501 | [甲基化标记怎样传给新链](https://veritas123-s.github.io/genetics/#cpg-copy) |
| 11501、11508、11401 | [启动子从开放到沉默](https://veritas123-s.github.io/genetics/#cpg-off) |
| 11501、11509 | [组蛋白尾与染色质重塑](https://veritas123-s.github.io/genetics/#histone-code) |
| 11501、11408、11508 | [小 RNA 怎样找到靶标](https://veritas123-s.github.io/genetics/#silencing-rna) |
| 11502 | [同一段缺失，为什么结局不同](https://veritas123-s.github.io/genetics/#imprint-fifteen) |
| 11505 | [CTCF 如何改变增强子的选择](https://veritas123-s.github.io/genetics/#imprint-igf2) |
| 11505 | [Airn 如何干扰反向转录](https://veritas123-s.github.io/genetics/#airn-igf2r) |
| 11502 | [XIST 包裹与克隆性维持](https://veritas123-s.github.io/genetics/#xist-coating) |
| 11503、11509 | [生殖系与胚胎的两轮重编程](https://veritas123-s.github.io/genetics/#germline-reset) |
| 11504 | [FMR1 重复扩增与基因沉默](https://veritas123-s.github.io/genetics/#fmr1-expansion) |
| 11506、11509 | [同源细胞的表观遗传漂移](https://veritas123-s.github.io/genetics/#epigenetic-drift) |
| 11507 | [读取甲基化与重塑染色质](https://veritas123-s.github.io/genetics/#mecp2-atrx) |
| 11502 | [小鼠 Xist 与 Tsix 的相互调控](https://veritas123-s.github.io/genetics/#mouse-x-choice) |

## 114　肿瘤遗传

| 大纲编号 | 点击播放 |
| --- | --- |
| 11401、11405.1、11409 | [从生长因子到 RAS 信号](https://veritas123-s.github.io/genetics/#onc-ras) |
| 11401、11404 | [易位能怎样激活原癌基因](https://veritas123-s.github.io/genetics/#onc-rearrange) |
| 11401、11404、11407 | [癌基因扩增的两种形态](https://veritas123-s.github.io/genetics/#onc-copy-number) |
| 11401 | [病毒癌基因与细胞原癌基因](https://veritas123-s.github.io/genetics/#vonc-concept) |
| 11404、11407 | [染色体错分与非整倍体](https://veritas123-s.github.io/genetics/#tumor-segregation) |
| 11402.1、11402.2、11403、11406 | [RB1 的两次打击](https://veritas123-s.github.io/genetics/#rb1-hits) |
| 11403、11405.2、11407 | [从一个祖细胞到多个亚克隆](https://veritas123-s.github.io/genetics/#clonal-selection) |
| 11403、11405.2、11406、11410 | [从腺瘤到癌的多步骤演变](https://veritas123-s.github.io/genetics/#apc-adenoma) |
| 11402.1、11406、11409 | [DNA 受损时怎样暂停细胞周期](https://veritas123-s.github.io/genetics/#p53-checkpoint) |
| 11406 | [p53 的显性负效应](https://veritas123-s.github.io/genetics/#p53-tetramer) |
| 11406、11407 | [同源重组修复与基因组稳定](https://veritas123-s.github.io/genetics/#brca-repair) |
| 11406、11409 | [PTEN 怎样限制 PI3K–AKT 信号](https://veritas123-s.github.io/genetics/#pten-pi3k) |
| 11406、11409 | [p53 与 MDM2 的负反馈](https://veritas123-s.github.io/genetics/#mdm2-feedback) |
| 11408、11508 | [小 RNA 的两种肿瘤效应](https://veritas123-s.github.io/genetics/#mirna-tumor) |

## 116　临床遗传

| 大纲编号 | 点击播放 |
| --- | --- |
| 11605、11609、11614 | [遗传评估的时间窗口](https://veritas123-s.github.io/genetics/#test-window) |
| 11610、21602、21611 | [从一个位点到整个基因组](https://veritas123-s.github.io/genetics/#test-scope) |
| 21602、11610 | [ASO、印迹与芯片杂交](https://veritas123-s.github.io/genetics/#hybridization) |
| 11610、21602 | [DNA、RNA 与扩增曲线](https://veritas123-s.github.io/genetics/#molecule-count) |
| 21602 | [MLPA 怎样比较拷贝数](https://veritas123-s.github.io/genetics/#mlpa) |
| 21611、21602 | [位点变化怎样变成条带差异](https://veritas123-s.github.io/genetics/#variation-screen) |
| 21602、21611、11610 | [测序结果怎样还原碱基顺序](https://veritas123-s.github.io/genetics/#sequence-read) |
| 11601、11606、11609 | [为什么筛查阳性还需要确诊](https://veritas123-s.github.io/genetics/#screen-diagnose) |
| 11601、11606、11609 | [产前检查到底在看谁](https://veritas123-s.github.io/genetics/#prenatal-sources) |
| 11609、11613、11614 | [新生儿筛查与随访](https://veritas123-s.github.io/genetics/#newborn) |
| 11605、11609 | [植入前遗传学检测的判读](https://veritas123-s.github.io/genetics/#pgt) |
| 11607 | [代谢阻断与 3R 原则](https://veritas123-s.github.io/genetics/#three-r) |
| 11603、11612 | [体内与体外基因治疗](https://veritas123-s.github.io/genetics/#gene-therapy) |
| 11608.1、11613、11614 | [从家系调查到遗传随访](https://veritas123-s.github.io/genetics/#counsel) |
| 21604、11608.1 | [贝叶斯法更新携带概率](https://veritas123-s.github.io/genetics/#bayes) |
| 21604、11608.2 | [再发风险为什么不能套同一个比例](https://veritas123-s.github.io/genetics/#risk-context) |
| 21604、11008 | [多基因风险评分怎样相加](https://veritas123-s.github.io/genetics/#prs) |
